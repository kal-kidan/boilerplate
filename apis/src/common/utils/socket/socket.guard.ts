import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { WsException } from '@nestjs/websockets';
import { Observable } from 'rxjs';
import type { Socket } from 'socket.io';
import { verifyAndAttachUser } from './token.util';

@Injectable()
export class SocketGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    if (context.getType() !== 'ws') return false;

    const client = context.switchToWs().getClient<Socket>();

    const userId = verifyAndAttachUser(
      client,
      this.jwtService,
      this.configService,
    );

    if (!userId) {
      throw new WsException('Unauthorized');
    }
    return true;
  }
}
