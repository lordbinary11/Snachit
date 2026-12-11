import { IsOptional, IsString, Matches, MaxLength, MinLength } from 'class-validator';
export class UpdateProfileDto {
  @IsOptional() @IsString() @MinLength(1) @MaxLength(80) displayName?: string;
  @IsOptional() @IsString() @MinLength(3) @MaxLength(30) @Matches(/^[a-zA-Z0-9_]+$/) username?: string;
  @IsOptional() @IsString() @MaxLength(240) bio?: string;
  @IsOptional() @IsString() @MaxLength(2048) avatarUrl?: string | null;
}
