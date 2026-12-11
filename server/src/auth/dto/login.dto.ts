import { IsString, Matches, MaxLength, MinLength } from 'class-validator';
export class LoginDto { @IsString() @MinLength(3) @MaxLength(30) @Matches(/^[a-zA-Z0-9_]+$/) username!: string; @IsString() @MinLength(1) @MaxLength(128) password!: string; }
