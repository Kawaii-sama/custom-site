import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { AppModule } from "./app.module";
import { HttpExceptionFilter } from "./common/filters/http-exception.filter";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Every route lives under /api — matches NEXT_PUBLIC_API_URL in the frontend.
  app.setGlobalPrefix("api");

  app.enableCors({
    origin: process.env.CORS_ORIGIN?.split(",") ?? "http://localhost:3000",
    credentials: true,
  });

  app.useGlobalFilters(new HttpExceptionFilter());

  // Strips unknown fields and rejects malformed payloads before they
  // ever reach a controller — enforced everywhere via DTOs.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    })
  );

  const port = process.env.PORT ?? 4000;
  await app.listen(port);
  // eslint-disable-next-line no-console
  console.log(`AI47Labs API running on http://localhost:${port}/api`);
}

bootstrap();
