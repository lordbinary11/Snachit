import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '../common/config.service.js';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PrismaService } from '../prisma/prisma.service.js';
import type { AccessPayload, AuthenticatedUser } from './auth.types.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService, private readonly prisma: PrismaService) {
    super({ jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), ignoreExpiration: false, secretOrKey: config.getOrThrow<string>('ACCESS_TOKEN_SECRET') });
  }
  async validate(payload: AccessPayload): Promise<AuthenticatedUser> {
    const session = await this.prisma.refreshSession.findFirst({ where: { id: payload.sid, userId: payload.sub, revokedAt: null, expiresAt: { gt: new Date() }, user: { status: 'ACTIVE' } }, include: { user: true } });
    if (!session) throw new UnauthorizedException('Session is no longer active');
    const { id, email, username, displayName, avatarUrl, bio } = session.user;
    return { id, email, username, displayName, avatarUrl, bio };
  }
}
