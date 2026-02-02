import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Emitter } from '@socket.io/redis-emitter';
import { Redis } from 'ioredis';
import { Config } from 'src/config/app.config';

@Injectable()
export class SocketEmitterService implements OnModuleInit {
  constructor(private configService: ConfigService<Config>) { }
  private emitter: Emitter;

  onModuleInit() {
    const REDIS_URL = this.configService.getOrThrow<string>('REDIS_URL')
    const pubClient = new Redis(REDIS_URL);
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call
    this.emitter = new Emitter(pubClient)
  }

  // Use this method anywhere in your app!
  publishToUser(userId: string, event: string, data: any) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    this.emitter.to(`user:${userId}`).emit(event, data);
  }
}