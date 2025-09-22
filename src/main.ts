import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  try {
    console.log('Creating NestJS application...');
    const app = await NestFactory.create(AppModule);
    
    console.log('Setting up global pipes...');
    app.useGlobalPipes(new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }));
    
    console.log('Enabling CORS...');
    app.enableCors();
    
    const port = 3001;
    console.log(`Starting server on port ${port}...`);
    
    const server = await app.listen(port);
    console.log(`Server is listening on port ${port}`);
    console.log(`Application is running on: http://localhost:${port}`);
    
    // Keep the process alive
    process.on('SIGTERM', () => {
      console.log('SIGTERM signal received: closing HTTP server');
      server.close(() => {
        console.log('HTTP server closed');
      });
    });
    
    console.log('Bootstrap completed successfully');
    
  } catch (error) {
    console.error('Error starting application:', error);
    process.exit(1);
  }
}

bootstrap().catch(error => {
  console.error('Bootstrap error:', error);
  process.exit(1);
});