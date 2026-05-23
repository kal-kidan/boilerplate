import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import { UsersService } from 'src/modules/users/users.service';
import { WinstonLoggerService } from 'src/common/utils/logger/winston-logger.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    configService: ConfigService,
    private usersService: UsersService,
    private logger: WinstonLoggerService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (request: Request) => {
          this.logger.warn(
            'request?.cookies?.access_token',
            request?.cookies?.access_token,
          );
          this.logger.warn('request?.cookies', request?.cookies);
          // this.logger.warn('request?.cookies', request)
          return request?.cookies?.access_token;
        },
        ExtractJwt.fromAuthHeaderAsBearerToken(), // Fallback for API calls
      ]),
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET'),
    });
  }

  async validate(payload: any) {
    try {
      // Return the full user document from the database
      const user = await this.usersService.findById(payload.sub);
      if (!user) {
        this.logger.warn('JWT Strategy - User not found for payload', {
          payloadSub: payload.sub,
        });
        throw new UnauthorizedException('User not found');
      }
      return user;
    } catch (error) {
      this.logger.error('JWT Strategy - Validation error', undefined, {
        error: error?.message,
        payloadSub: payload?.sub || 'unknown',
      });
      throw new UnauthorizedException('Invalid token');
    }
  }
}
