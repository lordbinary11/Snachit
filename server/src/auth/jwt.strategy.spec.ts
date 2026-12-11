import { UnauthorizedException } from '@nestjs/common';
import { describe, expect, it, jest } from '@jest/globals';
import { JwtStrategy } from './jwt.strategy.js';

describe('JwtStrategy', () => {
  it('rejects an invalidated or missing server session', async () => {
    const prisma: any = { refreshSession: { findFirst: jest.fn().mockResolvedValue(null) } };
    const strategy = new JwtStrategy({ getOrThrow: () => 'test-secret-which-is-at-least-32-characters' } as any, prisma);
    await expect(strategy.validate({ sub: 'user-1', sid: 'session-1' })).rejects.toBeInstanceOf(UnauthorizedException);
    expect(prisma.refreshSession.findFirst.mock.calls[0][0].where).toMatchObject({ id: 'session-1', userId: 'user-1', revokedAt: null });
  });

  it('returns the account profile only for the active session user', async () => {
    const account = { id: 'user-2', email: 'leo@example.com', username: 'leo', displayName: 'Leo', avatarUrl: null, bio: null };
    const prisma: any = { refreshSession: { findFirst: jest.fn().mockResolvedValue({ user: account }) } };
    const strategy = new JwtStrategy({ getOrThrow: () => 'test-secret-which-is-at-least-32-characters' } as any, prisma);
    await expect(strategy.validate({ sub: 'user-2', sid: 'session-2' })).resolves.toEqual(account);
    expect(prisma.refreshSession.findFirst.mock.calls[0][0].where).toMatchObject({ id: 'session-2', userId: 'user-2', user: { status: 'ACTIVE' } });
  });
});
