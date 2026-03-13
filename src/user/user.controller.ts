import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { UserService } from './user.service';
import { Prisma } from '@prisma/client';
import { CreateUserDto, CreateUserGoogleDto } from './dto/user.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('signup')
  async create(@Body() data: CreateUserDto) {
    return this.userService.create(data);
  }

  @Post('signup/google')
  async googleCreate(@Body() data: CreateUserGoogleDto) {
    return this.userService.googleCreate(data);
  }

  @Delete('delete/:id')
  async delete(@Param('id') id: string) {
    return this.userService.delete({ id });
  }

  @Get('search/:id')
  async findOne(@Param('id') id: string) {
    return this.userService.findOne({ id });
  }

  @Patch('update/:id')
  async update(@Param('id') id: string, @Body() data: Prisma.UserUpdateInput) {
    return this.userService.update({ id }, data);
  }
}
