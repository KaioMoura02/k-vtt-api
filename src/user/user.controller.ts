import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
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
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() data: CreateUserDto) {
    return this.userService.create(data);
  }

  @Post('signup/google')
  @HttpCode(HttpStatus.CREATED)
  async googleCreate(@Body() data: CreateUserGoogleDto) {
    return this.userService.googleCreate(data);
  }

  @Delete('delete/:id')
  @HttpCode(HttpStatus.OK)
  async delete(@Param('id') id: string) {
    return this.userService.delete({ id });
  }

  @Get('search/:id')
  @HttpCode(HttpStatus.OK)
  async findOne(@Param('id') id: string) {
    return this.userService.findOne({ id });
  }

  @Patch('update/:id')
  @HttpCode(HttpStatus.OK)
  async update(@Param('id') id: string, @Body() data: Prisma.UserUpdateInput) {
    return this.userService.update({ id }, data);
  }
}
