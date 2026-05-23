import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, VerifyCallback } from 'passport-google-oauth20';
import { ConfigService } from '@nestjs/config';
import { UsersService } from '../../users/users.service';
import { WinstonLoggerService } from '../../../common/utils/logger/winston-logger.service';

@Injectable()
export class GoogleStrategy extends PassportStrategy(Strategy, 'google') {
  constructor(
    private configService: ConfigService,
    private usersService: UsersService,
    private logger: WinstonLoggerService,
  ) {
    const clientID = GoogleStrategy.readEnv(
      configService,
      'GOOGLE_CLIENT_ID',
    );
    const clientSecret = GoogleStrategy.readEnv(
      configService,
      'GOOGLE_CLIENT_SECRET',
    );
    const callbackURL = GoogleStrategy.readEnv(
      configService,
      'GOOGLE_CALLBACK_URL',
    );

    if (!clientID || !clientSecret) {
      throw new Error(
        'Google OAuth is not configured. Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in src/env/env.development',
      );
    }

    super({
      clientID,
      clientSecret,
      callbackURL:
        callbackURL || 'http://localhost:3000/auth/google/callback',
      scope: ['email', 'profile'],
    });
  }

  /** Strip optional quotes from env file values. */
  private static readEnv(
    configService: ConfigService,
    key: string,
  ): string | undefined {
    const raw = configService.get<string>(key) || process.env[key];
    if (!raw) return undefined;
    const trimmed = raw.trim();
    return trimmed.replace(/^["']|["']$/g, '');
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: any,
    done: VerifyCallback,
  ): Promise<any> {
    const { name, emails, photos } = profile;
    const user = {
      email: emails[0].value,
      name: name.givenName + ' ' + (name.familyName ? name.familyName : ''),
      image: photos[0].value,
      googleId: profile.id,
    };

    try {
      // Check if user exists
      let existingUser = await this.usersService.findByEmail(user.email);

      if (!existingUser) {
        // Create new user if doesn't exist
        existingUser = await this.usersService.create({
          name: user.name,
          email: user.email,
          image: user.image,
          googleId: user.googleId,
        });
      }

      done(null, existingUser);
    } catch (error) {
      this.logger.error('Google strategy validate error', undefined, {
        error: error?.message,
      });
      done(error, null);
    }
  }
}
