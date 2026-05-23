import type { Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as cookie from 'cookie';

type AuthUser = {
  _id: string;
  email?: string;
};

function parseCookies(cookieHeader?: string): Record<string, string> {
  const parsedCookie = cookieHeader ? cookie.parse(cookieHeader) : {};
  return parsedCookie;
}

export function extractSocketToken(socket: Socket): string | null {
  // Cookie
  const cookies = parseCookies(socket.handshake.headers.cookie);
  const cookieToken = cookies['access_token'];

  // Authorization: Bearer <token>
  const authz = socket.handshake.headers['authorization'];
  const bearerToken =
    typeof authz === 'string' && authz.startsWith('Bearer ')
      ? authz.split(' ')[1]
      : undefined;

  // handshake.auth.token
  const authToken = (socket.handshake.auth as any)?.token as string | undefined;

  return cookieToken || bearerToken || authToken || null;
}

export function verifyAndAttachUser(
  socket: Socket,
  jwtService: JwtService,
  configService: ConfigService,
): string | null {
  try {
    const token = extractSocketToken(socket);
    if (!token) return null;

    const secret = configService.get<string>('JWT_SECRET');
    const payload = jwtService.verify(token, { secret }) as {
      sub: string;
      email?: string;
    };

    (socket.data as any).user = {
      _id: payload.sub,
      email: payload.email,
    } as AuthUser;

    return payload.sub;
  } catch {
    return null;
  }
}
