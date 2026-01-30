import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { cleanupOpenApiDoc } from 'nestjs-zod';
import cookieParser from 'cookie-parser';
import { Config } from './config/app.config';
import { TransformInterceptor } from './interceptors/transform.interceptor';
import { AllExceptionsFilter } from './filters/exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const globalPrefix = 'api/v1';
  app.setGlobalPrefix(globalPrefix);
  app.enableCors();
  app.use(cookieParser())
  app.useGlobalInterceptors(new TransformInterceptor());
  app.useGlobalFilters(new AllExceptionsFilter());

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
    .build()

  const document = SwaggerModule.createDocument(app, config)

  SwaggerModule.setup("docs", app, cleanupOpenApiDoc(document, {
    version: "auto"
  }));

  console.log("Server running on http://localhost:" + PORT)

  await app.listen(PORT);
}

void bootstrap();
