import { Body, Controller, Get, Headers, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { AuthGuard } from '@nestjs/passport';
import type { Request } from 'express';
import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
import { RegisterDto } from './dto/register.dto.js';
import type { AuthenticatedUser } from './auth.types.js';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}
  @Post('register') @Throttle({ default: { limit: 5, ttl: 60_000 } }) @ApiOperation({ summary: 'Create account and session' }) register(@Body() dto: RegisterDto) { return this.auth.register(dto); }
  @Post('login') @Throttle({ default: { limit: 5, ttl: 60_000 } }) @ApiOperation({ summary: 'Sign in with username and create session' }) login(@Body() dto: LoginDto) { return this.auth.login(dto.username, dto.password); }
  @Post('refresh') @Throttle({ default: { limit: 20, ttl: 60_000 } }) @ApiOperation({ summary: 'Rotate refresh token' }) refresh(@Body('refreshToken') token: string) { return this.auth.refresh(token); }
  @Post('logout') @ApiOperation({ summary: 'Revoke refresh session' }) logout(@Body('refreshToken') token: string | undefined) { return this.auth.logout(token); }
  @Get('check-username') @ApiOperation({ summary: 'Check username availability' }) checkUsername(@Query('username') username: string) { return this.auth.hasUsername(username ?? ''); }
  @Get('me') @UseGuards(AuthGuard('jwt')) @ApiBearerAuth() me(@Req() request: Request & { user: AuthenticatedUser }) { return request.user; }
}
