import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '../common/config.service.js';
import { JwtService } from '@nestjs/jwt';
import * as argon2 from 'argon2';
import { createHash, randomBytes } from 'node:crypto';
import { PrismaService } from '../prisma/prisma.service.js';
import type { AuthenticatedUser, AccessPayload } from './auth.types.js';
import type { RegisterDto } from './dto/register.dto.js';

const safeUser = (user: AuthenticatedUser) => user;
const hash = (value: string) => createHash('sha256').update(value).digest('hex');

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService, private readonly jwt: JwtService, private readonly config: ConfigService) {}

  async register(input: RegisterDto) {
    const email = input.email.trim().toLowerCase();
    const username = input.username.trim().toLowerCase();
    const conflict = await this.prisma.user.findFirst({ where: { OR: [{ email }, { username }] }, select: { email: true, username: true } });
    if (conflict) throw new ConflictException(conflict.email === email ? 'Email is already registered' : 'Username is already taken');
    try {
      const user = await this.prisma.user.create({ data: { email, username, displayName: input.displayName.trim(), passwordHash: await argon2.hash(input.password, { type: argon2.argon2id }) }, select: { id: true, email: true, username: true, displayName: true, avatarUrl: true, bio: true } });
      return this.createSession(safeUser(user));
    } catch (error) {
      if ((error as { code?: string }).code === 'P2002') throw new ConflictException('Email or username is already in use');
      throw error;
    }
  }

  async login(usernameInput: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { username: usernameInput.trim().toLowerCase() } });
    if (!user || user.status !== 'ACTIVE' || !(await argon2.verify(user.passwordHash, password))) throw new UnauthorizedException('Username or password is incorrect');
    return this.createSession(safeUser({ id: user.id, email: user.email, username: user.username, displayName: user.displayName, avatarUrl: user.avatarUrl, bio: user.bio }));
  }

  async refresh(token: string) {
    const [sessionId, secret] = token.split('.', 2);
    if (!sessionId || !secret) throw new UnauthorizedException('Refresh session is invalid');
    const currentHash = hash(secret);
    const session = await this.prisma.refreshSession.findUnique({ where: { id: sessionId }, include: { user: true } });
    if (!session || session.revokedAt || session.expiresAt <= new Date() || session.tokenHash !== currentHash || session.user.status !== 'ACTIVE') throw new UnauthorizedException('Refresh session is invalid or expired');
    const nextSecret = randomBytes(48).toString('base64url');
    const nextHash = hash(nextSecret);
    const updated = await this.prisma.refreshSession.updateMany({ where: { id: session.id, tokenHash: currentHash, revokedAt: null, expiresAt: { gt: new Date() } }, data: { tokenHash: nextHash } });
    if (!updated.count) throw new UnauthorizedException('Refresh session has already been used');
    const user = safeUser({ id: session.user.id, email: session.user.email, username: session.user.username, displayName: session.user.displayName, avatarUrl: session.user.avatarUrl, bio: session.user.bio });
    return { user, accessToken: await this.accessToken(user.id, session.id), refreshToken: `${session.id}.${nextSecret}` };
  }

  async logout(token: string | undefined) {
    if (!token) return { success: true };
    const [sessionId, secret] = token.split('.', 2);
    if (sessionId && secret) await this.prisma.refreshSession.updateMany({ where: { id: sessionId, tokenHash: hash(secret), revokedAt: null }, data: { revokedAt: new Date() } });
    return { success: true };
  }

  async me(userId: string): Promise<AuthenticatedUser> {
    const user = await this.prisma.user.findUnique({ where: { id: userId }, select: { id: true, email: true, username: true, displayName: true, avatarUrl: true, bio: true, status: true } });
    if (!user || user.status !== 'ACTIVE') throw new UnauthorizedException();
    return safeUser(user);
  }

  async hasUsername(username: string) {
    const normalized = username.trim().toLowerCase();
    return { available: /^[a-z0-9_]{3,30}$/.test(normalized) && !(await this.prisma.user.findUnique({ where: { username: normalized }, select: { id: true } })) };
  }

  private async createSession(user: AuthenticatedUser) {
    const secret = randomBytes(48).toString('base64url');
    const days = this.config.get<number>('REFRESH_TOKEN_DAYS', 30);
    const session = await this.prisma.refreshSession.create({ data: { userId: user.id, tokenHash: hash(secret), expiresAt: new Date(Date.now() + days * 86_400_000) } });
    return { user, accessToken: await this.accessToken(user.id, session.id), refreshToken: `${session.id}.${secret}` };
  }

  private accessToken(userId: string, sessionId: string) {
    return this.jwt.signAsync({ sub: userId, sid: sessionId } satisfies AccessPayload);
  }
}
