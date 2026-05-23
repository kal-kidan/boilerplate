import {
  Controller,
  Get,
  HttpStatus,
  Post,
  Request,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AuthGuard } from '@nestjs/passport';
import { Response } from 'express';
import { AuthService } from './auth.service';
import { WinstonLoggerService } from '../../common/utils/logger/winston-logger.service';
import { parseTimeToMs } from 'src/common';

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private configService: ConfigService,
    private logger: WinstonLoggerService,
  ) {}

  @Get('google')
  @UseGuards(AuthGuard('google'))
  async googleAuth() {}

  @Get('google/callback')
  @UseGuards(AuthGuard('google'))
  async googleAuthCallback(@Request() req, @Res() res: Response) {
    this.logger.auth('oauth_success', {
      userId: req.user?._id?.toString(),
      email: req.user?.email,
      method: 'google',
    });

    const result = await this.authService.login(req.user);

    const isProduction = process.env.NODE_ENV === 'production';
    const accessTokenMaxAge = this.configService.get<string>(
      'JWT_ACCESS_TOKEN_EXPIRES_IN',
      '1h',
    );
    const refreshTokenMaxAge = this.configService.get<string>(
      'JWT_REFRESH_TOKEN_EXPIRES_IN',
      '7d',
    );
    const accessTokenMaxAgeMs = parseTimeToMs(accessTokenMaxAge);
    const refreshTokenMaxAgeMs = parseTimeToMs(refreshTokenMaxAge);

    res.cookie('access_token', result.access_token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
      maxAge: accessTokenMaxAgeMs,
    });

    res.cookie('refresh_token', result.refresh_token, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
      maxAge: refreshTokenMaxAgeMs,
    });

    const frontendUrl = this.configService.get<string>('FRONTEND_URL');
    const redirectUrl = `${frontendUrl}`;
    return res.redirect(redirectUrl);
  }

  @Post('refresh')
  async refresh(@Request() req, @Res() res: Response) {
    this.logger.apiRequest('POST', '/auth/refresh');

    const cookies = req.cookies || {};
    const hasRefreshToken = !!cookies.refresh_token;

    if (!hasRefreshToken) {
      this.logger.warn('Refresh token missing');
      return res.status(HttpStatus.UNAUTHORIZED).json({
        message: 'No refresh token provided',
      });
    }

    try {
      const result = await this.authService.refreshAccessToken(
        cookies.refresh_token,
      );

      const isProduction = process.env.NODE_ENV === 'production';
      const accessTokenMaxAge = this.configService.get<string>(
        'JWT_ACCESS_TOKEN_EXPIRES_IN',
        '1h',
      );
      const accessTokenMaxAgeMs = parseTimeToMs(accessTokenMaxAge);

      res.cookie('access_token', result.access_token, {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? 'none' : 'lax',
        maxAge: accessTokenMaxAgeMs,
      });

      return res.json({ user: result.user });
    } catch (error: any) {
      this.logger.error('Refresh token validation failed', undefined, {
        error: error.message,
        stack: process.env.NODE_ENV !== 'production' ? error.stack : undefined,
      });

      return res.status(HttpStatus.UNAUTHORIZED).json({
        message: 'Invalid refresh token',
      });
    }
  }

  @Post('logout')
  async logout(@Res() res: Response) {
    this.logger.auth('logout');
    const isProduction = process.env.NODE_ENV === 'production';
    res.clearCookie('access_token', {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
    });

    res.clearCookie('refresh_token', {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? 'none' : 'lax',
    });

    return res.status(HttpStatus.OK).json({
      message: 'Logged out successfully',
    });
  }
}
