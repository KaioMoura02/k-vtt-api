import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma, User } from '@prisma/client';
import { Injectable } from '@nestjs/common';
import {
  CreateUserDto,
  CreateUserGoogleDto,
  UserResponseDto,
} from './dto/user.dto';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateUserDto): Promise<UserResponseDto | null> {
    const { password } = data;
    if (!password) return null;
    data.password = await bcrypt.hash(password, 10);
    const result = await this.prisma.user.create({ data });
    if (result) return new UserResponseDto(result);
    return null;
  }

  async googleCreate(
    data: CreateUserGoogleDto,
  ): Promise<UserResponseDto | null> {
    const { googleId } = data;
    if (!googleId) return null;
    data.googleId = await bcrypt.hash(googleId, 10);
    return this.prisma.user.create({ data });
  }

  async findOne(where: Prisma.UserWhereUniqueInput) {
    return this.prisma.user.findUnique({ where });
  }

  async update(
    where: Prisma.UserWhereUniqueInput,
    data: Prisma.UserUpdateInput,
  ) {
    return this.prisma.user.update({ where, data });
  }

  async delete(where: Prisma.UserWhereUniqueInput) {
    return this.prisma.user.delete({ where });
  }
}
