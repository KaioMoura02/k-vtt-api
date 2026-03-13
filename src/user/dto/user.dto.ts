// src/users/dto/create-user.dto.ts
import {
  IsEmail,
  IsString,
  MinLength,
  IsOptional,
  IsUrl,
} from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  email: string = '';

  @IsString()
  name: string = '';

  @IsString()
  @MinLength(8)
  @IsOptional()
  password?: string;

  @IsUrl()
  @IsOptional()
  avatarUrl?: string;
}

export class CreateUserGoogleDto {
  @IsEmail()
  email: string = '';

  @IsString()
  name: string = '';

  @IsString()
  @MinLength(8)
  @IsOptional()
  googleId?: string;

  @IsUrl()
  @IsOptional()
  avatarUrl?: string;
}

export class UserResponseDto {
  id: string = '';
  email: string = '';
  name: string = '';
  avatarUrl: string | null = null;
  createdAt: Date = new Date();

  constructor(partial: Partial<UserResponseDto>) {
    Object.assign(this, partial);
  }
}
