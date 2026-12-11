import { Body, Controller, Get, Patch, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import type { Request } from 'express';
import type { AuthenticatedUser } from '../auth/auth.types.js';
import { UpdateProfileDto } from './dto/update-profile.dto.js';
import { UsersService } from './users.service.js';

@ApiTags('users') @ApiBearerAuth() @UseGuards(AuthGuard('jwt')) @Controller('users')
export class UsersController {
  constructor(private readonly users: UsersService) {}
  @Get('me') me(@Req() request: Request & { user: AuthenticatedUser }) { return this.users.getMe(request.user.id); }
  @Patch('me') updateMe(@Req() request: Request & { user: AuthenticatedUser }, @Body() dto: UpdateProfileDto) { return this.users.updateMe(request.user.id, dto); }
}
