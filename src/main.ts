import { NestFactory } from '@nestjs/core';
import {
  DocumentBuilder,
  SwaggerModule,
} from '@nestjs/swagger';
import { AppModule } from './app.module';
import './infrastructure/config/env.validation';
import { APP_CONFIG } from './infrastructure/config/env';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');
  app.enableCors({
    origin: true,
  });
  app.useGlobalFilters(
    new HttpExceptionFilter(),
  );
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
    }),
  );

  const swaggerConfig = new DocumentBuilder()
    .setTitle('SIEM Dashboard API')
    .setDescription(
      'API documentation for SIEM Dashboard',
    )
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(
    app,
    swaggerConfig,
  );

  SwaggerModule.setup(
    'docs',
    app,
    document,
  );

  await app.listen(APP_CONFIG.port);

  console.log(
    `Application running at ${await app.getUrl()}`,
  );

  console.log(
    `Swagger docs available at ${await app.getUrl()}/docs`,
  );
}

bootstrap();
