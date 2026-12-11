import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { UpdateProfileDto } from './dto/update-profile.dto.js';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}
  async getMe(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id }, select: { id: true, email: true, username: true, displayName: true, avatarUrl: true, bio: true, createdAt: true, updatedAt: true } });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }
  async updateMe(id: string, input: UpdateProfileDto) {
    const data = { ...input, ...(input.username ? { username: input.username.trim().toLowerCase() } : {}), ...(input.displayName ? { displayName: input.displayName.trim() } : {}) };
    try { await this.prisma.user.update({ where: { id }, data }); }
    catch (error) {
      if ((error as { code?: string }).code === 'P2002') throw new ConflictException('Username is already taken');
      if ((error as { code?: string }).code === 'P2025') throw new NotFoundException('User not found');
      throw error;
    }
    return this.getMe(id);
  }
}
