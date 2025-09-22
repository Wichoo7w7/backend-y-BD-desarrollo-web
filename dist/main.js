"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
async function bootstrap() {
    try {
        console.log('Creating NestJS application...');
        const app = await core_1.NestFactory.create(app_module_1.AppModule);
        console.log('Setting up global pipes...');
        app.useGlobalPipes(new common_1.ValidationPipe({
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
        process.on('SIGTERM', () => {
            console.log('SIGTERM signal received: closing HTTP server');
            server.close(() => {
                console.log('HTTP server closed');
            });
        });
        console.log('Bootstrap completed successfully');
    }
    catch (error) {
        console.error('Error starting application:', error);
        process.exit(1);
    }
}
bootstrap().catch(error => {
    console.error('Bootstrap error:', error);
    process.exit(1);
});
//# sourceMappingURL=main.js.map