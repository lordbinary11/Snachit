import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { describe, expect, it } from '@jest/globals';
import { RegisterDto } from './register.dto.js';

describe('RegisterDto', () => {
  it('rejects invalid email, malformed username, and passwords shorter than 10 characters', async () => {
    const dto = plainToInstance(RegisterDto, { email: 'not-an-email', username: 'bad name', displayName: 'Maya', password: 'short' });
    const errors = await validate(dto);
    expect(errors.map(error => error.property)).toEqual(expect.arrayContaining(['email', 'username', 'password']));
  });

  it('accepts a valid identity payload', async () => {
    const dto = plainToInstance(RegisterDto, { email: 'maya@example.com', username: 'maya_chen', displayName: 'Maya Chen', password: 'a-long-safe-password' });
    expect(await validate(dto)).toHaveLength(0);
  });
});
