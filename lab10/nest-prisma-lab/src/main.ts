import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { ValidationPipe, ConsoleLogger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
 logger: new ConsoleLogger({
     prefix: 'nest-lab',
     }),
 });
 const config = new DocumentBuilder()
    .setTitle('Hotel Booking System API')
    .setDescription(
    [
      'Include information about the Room and Booking management APIs, and mention rate limiting (100 requests per minute)',
    ].join('\n'),
  )
    .setVersion('1.0.0')
    .addTag('rooms','bookings')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'JWT',
        description: 'Use: Authorization: Bearer <access_token>',
        in: 'header',
      },
      'access-token', // Security name used in decorators
    )
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  app.useGlobalPipes(new ValidationPipe());
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
