import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { createHash } from 'node:crypto';
import * as argon2 from 'argon2';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { AuthService } from './auth.service.js';

const digest = (value: string) => createHash('sha256').update(value).digest('hex');
const user = { id: 'user-1', email: 'maya@example.com', username: 'maya', displayName: 'Maya Chen', avatarUrl: null, bio: null, passwordHash: '', status: 'ACTIVE' };

describe('AuthService', () => {
  let prisma: any;
  let jwt: any;
  let config: any;
  let service: AuthService;
  beforeEach(() => {
    prisma = { user: { findFirst: jest.fn(), findUnique: jest.fn(), create: jest.fn() }, refreshSession: { create: jest.fn(), findUnique: jest.fn(), updateMany: jest.fn() } };
    jwt = { signAsync: jest.fn().mockResolvedValue('access-token') };
    config = { get: jest.fn().mockReturnValue(30) };
    service = new AuthService(prisma, jwt, config);
  });

  it('normalizes identity and creates an independently revocable session at registration', async () => {
    prisma.user.findFirst.mockResolvedValue(null);
    prisma.user.create.mockImplementation(async ({ data }: any) => ({ id: 'user-1', email: data.email, username: data.username, displayName: data.displayName, avatarUrl: null, bio: null }));
    prisma.refreshSession.create.mockResolvedValue({ id: 'session-1' });
    const response = await service.register({ email: ' MAYA@Example.com ', username: 'Maya_1', displayName: ' Maya Chen ', password: 'long-enough-password' });
    expect(prisma.user.create.mock.calls[0][0].data).toMatchObject({ email: 'maya@example.com', username: 'maya_1', displayName: 'Maya Chen' });
    expect(response.user.id).toBe('user-1');
    expect(response.refreshToken).toMatch(/^session-1\./);
    expect(prisma.refreshSession.create.mock.calls[0][0].data.tokenHash).not.toBe(response.refreshToken.split('.')[1]);
  });

  it('rejects an already registered email', async () => {
    prisma.user.findFirst.mockResolvedValue({ email: 'maya@example.com', username: 'maya' });
    await expect(service.register({ email: 'MAYA@example.com', username: 'maya2', displayName: 'Maya', password: 'long-enough-password' })).rejects.toBeInstanceOf(ConflictException);
    expect(prisma.user.create).not.toHaveBeenCalled();
  });

  it('rejects an already registered username', async () => {
    prisma.user.findFirst.mockResolvedValue({ email: 'leo@example.com', username: 'maya' });
    await expect(service.register({ email: 'new@example.com', username: 'Maya', displayName: 'New user', password: 'long-enough-password' })).rejects.toMatchObject({ message: 'Username is already taken' });
    expect(prisma.user.create).not.toHaveBeenCalled();
  });

  it('returns the same generic error for unknown users and wrong passwords', async () => {
    prisma.user.findUnique.mockResolvedValue(null);
    await expect(service.login('unknown_user', 'password')).rejects.toMatchObject({ message: 'Username or password is incorrect' });
    prisma.user.findUnique.mockResolvedValue({ ...user, passwordHash: await argon2.hash('different-password') });
    await expect(service.login(user.username, 'wrong-password')).rejects.toBeInstanceOf(UnauthorizedException);
    expect(prisma.refreshSession.create).not.toHaveBeenCalled();
  });

  it('creates a session after a valid login', async () => {
    prisma.user.findUnique.mockResolvedValue({ ...user, passwordHash: await argon2.hash('long-enough-password') });
    prisma.refreshSession.create.mockResolvedValue({ id: 'session-login' });
    const response = await service.login('MAYA', 'long-enough-password');
    expect(prisma.user.findUnique.mock.calls[0][0].where).toEqual({ username: user.username });
    expect(response.user.email).toBe(user.email);
    expect(response.accessToken).toBe('access-token');
    expect(prisma.refreshSession.create.mock.calls[0][0].data.userId).toBe(user.id);
  });

  it('rotates a refresh token and rejects reuse of the previous token', async () => {
    const oldSecret = 'known-refresh-secret';
    prisma.refreshSession.findUnique.mockResolvedValue({ id: 'session-1', tokenHash: digest(oldSecret), revokedAt: null, expiresAt: new Date(Date.now() + 60_000), user });
    prisma.refreshSession.updateMany.mockResolvedValue({ count: 1 });
    const response = await service.refresh(`session-1.${oldSecret}`);
    expect(response.refreshToken).not.toBe(`session-1.${oldSecret}`);
    expect(prisma.refreshSession.updateMany.mock.calls[0][0].where.tokenHash).toBe(digest(oldSecret));
    prisma.refreshSession.updateMany.mockResolvedValue({ count: 0 });
    await expect(service.refresh(`session-1.${oldSecret}`)).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('rejects an expired refresh session', async () => {
    prisma.refreshSession.findUnique.mockResolvedValue({ id: 'session-1', tokenHash: digest('expired-secret'), revokedAt: null, expiresAt: new Date(Date.now() - 1000), user });
    await expect(service.refresh('session-1.expired-secret')).rejects.toBeInstanceOf(UnauthorizedException);
    expect(prisma.refreshSession.updateMany).not.toHaveBeenCalled();
  });

  it('revokes only the session matching the supplied refresh token on logout', async () => {
    await service.logout('session-1.logout-secret');
    expect(prisma.refreshSession.updateMany.mock.calls[0][0].where).toMatchObject({ id: 'session-1', tokenHash: digest('logout-secret'), revokedAt: null });
    await service.logout(undefined);
    expect(prisma.refreshSession.updateMany).toHaveBeenCalledTimes(1);
  });
});
