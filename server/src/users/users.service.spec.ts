import { ConflictException } from '@nestjs/common';
import { describe, expect, it, jest } from '@jest/globals';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
  it('normalizes and persists own username and display name before returning the profile', async () => {
    const prisma: any = { user: { update: jest.fn().mockResolvedValue({}), findUnique: jest.fn().mockResolvedValue({ id: 'u1', email: 'a@example.com', username: 'maya_chen', displayName: 'Maya', avatarUrl: null, bio: 'hello' }) } };
    const service = new UsersService(prisma);
    const profile = await service.updateMe('u1', { username: 'Maya_Chen', displayName: 'Maya', bio: 'hello' });
    expect(prisma.user.update.mock.calls[0][0]).toMatchObject({ where: { id: 'u1' }, data: { username: 'maya_chen', displayName: 'Maya' } });
    expect(profile.username).toBe('maya_chen');
  });

  it('rejects duplicate usernames', async () => {
    const prisma: any = { user: { update: jest.fn().mockRejectedValue({ code: 'P2002' }) } };
    await expect(new UsersService(prisma).updateMe('u1', { username: 'taken' })).rejects.toBeInstanceOf(ConflictException);
  });
});
