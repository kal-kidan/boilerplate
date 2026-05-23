import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcryptjs';
import { UserDocument } from '../users/schemas/users.schema';
import { WinstonLoggerService } from '../../common/utils/logger/winston-logger.service';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private configService: ConfigService,
    private logger: WinstonLoggerService,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    if (!(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException('Invalid password');
    }
    return user;
  }

  async login(user: UserDocument) {
    const payload = { sub: user._id, email: user.email };

    // Generate access token (short-lived)
    const accessToken = this.jwtService.sign(payload, {
      expiresIn: this.configService.get<string>(
        'JWT_ACCESS_TOKEN_EXPIRES_IN',
        '1h',
      ),
    });

    // Generate refresh token (long-lived)
    const refreshToken = this.jwtService.sign(payload, {
      expiresIn: this.configService.get<string>(
        'JWT_REFRESH_TOKEN_EXPIRES_IN',
        '7d',
      ),
    });

    this.logger.auth('login', {
      userId: user._id.toString(),
      email: user.email,
      method: 'email',
    });

    return {
      access_token: accessToken,
      refresh_token: refreshToken,
      user: {
        _id: user._id.toString(),
        email: user.email,
        name: user.name,
        image: user.image,
        phone: user.phone,
        onboarded: user.onboarded === true,
        billingPlan: user.billingPlan,
      },
    };
  }
  async refreshAccessToken(refreshToken: string) {
    try {
      // Verify the refresh token
      const payload = this.jwtService.verify(refreshToken);

      // Get user from database
      const user = await this.usersService.findById(payload.sub);
      if (!user) {
        throw new UnauthorizedException('Unauthorized refresh token');
      }

      // Generate new access token
      const newPayload = { sub: user._id, email: user.email };
      const newAccessToken = this.jwtService.sign(newPayload, {
        expiresIn: this.configService.get<string>(
          'JWT_ACCESS_TOKEN_EXPIRES_IN',
          '1h',
        ),
      });

      return {
        access_token: newAccessToken,
        user: {
          _id: user._id.toString(),
          email: user.email,
          name: user.name,
          image: user.image,
          phone: user.phone,
          onboarded: user.onboarded === true,
          billingPlan: user.billingPlan,
        },
      };
    } catch (error) {
      this.logger.error('Token refresh failed', undefined, {
        error: error.message,
      });
      throw new UnauthorizedException('Unauthorized');
    }
  }
}
