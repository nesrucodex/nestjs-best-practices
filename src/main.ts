import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { cleanupOpenApiDoc } from 'nestjs-zod';
import cookieParser from 'cookie-parser';
import { Config } from './config/app.config';
import { TransformInterceptor } from './interceptors/transform.interceptor';
import { AllExceptionsFilter } from './filters/exception.filter';
import { ScriptRunner } from './scripts/index.script';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { Logger } from '@nestjs/common';
import { AsyncApiDocumentBuilder, AsyncApiModule } from 'nestjs-asyncapi';
// import { RedisIoAdapter } from './adapters/redis.adapter';

const logger = new Logger('Bootstrap')

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  new ScriptRunner().run();

  const globalPrefix = 'api/v1';
  app.setGlobalPrefix(globalPrefix);
  app.enableCors();
  app.use(cookieParser())
  app.useGlobalInterceptors(new TransformInterceptor());
  app.useGlobalFilters(new AllExceptionsFilter());

  const uploadDir = join(__dirname, '..', '..', 'uploads')
  logger.log(`Upload directory: ${uploadDir}`)

  // Serve static files from the 'uploads' directory & it's express specific
  app.useStaticAssets(uploadDir, {
    prefix: '/uploads/',
  });

  const configService = app.get(ConfigService<Config>)
  const PORT = configService.get<number>("PORT")

  if (!PORT) {
    console.error("PORT not provided to start the app")
    process.exit(1)
  }


  const config = new DocumentBuilder()
    .setTitle("Todo Api")
    .setVersion("1.0.0")
    .addServer(`http://localhost:${PORT}`)
    .addServer(`https://api.prod.com/${globalPrefix}`)
    .addCookieAuth('access_token')
    .build()

  const document = SwaggerModule.createDocument(app, config)

  SwaggerModule.setup("docs",
    app,
    cleanupOpenApiDoc(document, {
      version: "auto"
    }),
    {
      swaggerOptions: {
        persistAuthorization: true
      }
    }
  );


  // 1. Build the AsyncAPI configuration
  const asyncapiConfig = new AsyncApiDocumentBuilder()
    .setTitle('Chat Service API')
    .setDescription('Real-time Chat WebSocket Documentation')
    .setVersion('1.0')
    .setDefaultContentType('application/json')
    .addServer('chat-server', {
      url: 'ws://localhost:3003',
      protocol: 'socket.io',
    })
    .build();

  // 2. Create the document
  const asyncapiDocument = AsyncApiModule.createDocument(app, asyncapiConfig);

  // 3. Setup the UI route
  await AsyncApiModule.setup('/asyncapi', app, asyncapiDocument);

  console.log("Server running on http://localhost:" + PORT)

  await app.listen(PORT);
}

void bootstrap();
