import * as bcrypt from 'bcrypt';

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import { User } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  private returnSignInUnifyed(user: User) {
    const { password: pass, updatedAt, googleId, ...res } = user;

    const payload = { sub: user.id, email: user.email };

    const result = {
      ...res,
      token: this.jwtService.sign(payload),
    };

    return result;
  }

  async signIn(params: { email: string; password: string }): Promise<any> {
    const { email, password } = params;

    const user = await this.userService.findOne({ email });

    const isMatch = await bcrypt.compare(password, user?.password ?? '');

    if (!user || !isMatch) throw new UnauthorizedException();

    return this.returnSignInUnifyed(user);
  }

  async googleSignIn(params: { email: string; googleId: string }) {
    const { email, googleId: gID } = params;

    const user = await this.userService.findOne({ email });

    const isMatch = await bcrypt.compare(gID, user?.googleId ?? '');

    if (!user || !isMatch) throw new UnauthorizedException();

    return this.returnSignInUnifyed(user);
  }
}
