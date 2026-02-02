import { IoAdapter } from '@nestjs/platform-socket.io';
import { ServerOptions } from 'socket.io';
import { createAdapter } from '@socket.io/redis-adapter';
import { Redis } from 'ioredis';

export class RedisIoAdapter extends IoAdapter {
    private adapterConstructor: ReturnType<typeof createAdapter>;
    private REDIS_URL = process.env.REDIS_URL as string

    connectToRedis() {
        const pubClient = new Redis(this.REDIS_URL);
        const subClient = pubClient.duplicate();
        this.adapterConstructor = createAdapter(pubClient, subClient);
    }

    createIOServer(port: number, options?: ServerOptions) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
        const server = super.createIOServer(port, options);
        // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
        server.adapter(this.adapterConstructor);
        // eslint-disable-next-line @typescript-eslint/no-unsafe-return
        return server;
    }
}