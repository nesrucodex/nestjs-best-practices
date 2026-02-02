import { WebSocketGateway, SubscribeMessage, OnGatewayConnection, OnGatewayDisconnect, WebSocketServer } from '@nestjs/websockets';
import { ChatService } from './chat.service';
import { Server, Socket } from 'socket.io';
import { Logger, OnModuleInit } from '@nestjs/common';
import { AsyncApiPub } from 'nestjs-asyncapi';
import { instrument } from "@socket.io/admin-ui";

@WebSocketGateway({
  cors: {
    origin: ["https://admin.socket.io"],
    credentials: true
  }
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect, OnModuleInit {
  @WebSocketServer() server: Server
  private logger = new Logger('ChatGateway')
  private connectedDevices: string[] = []
  constructor(private readonly chatService: ChatService) { }
  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`)
    this.connectedDevices.push(client.id)
  }

  onModuleInit() {
    instrument(this.server, {
      auth: false,
      mode: "development",
    });
  }


  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`)
    this.connectedDevices = this.connectedDevices.filter(id => id !== client.id)
  }



  @AsyncApiPub({
    channel: 'ping',
    summary: 'Ping pong',
    description: 'Ping pong',
    message: {
      payload: class Abc { }
    }
  })
  @SubscribeMessage('ping')
  ping() {
    return 'pong'
  }
}
