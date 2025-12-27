import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { envs } from './config/envs';

async function bootstrap() {
    
    const logger = new Logger('Orders Microservice');

    const app = await NestFactory.createMicroservice<MicroserviceOptions>(
        AppModule,
        {
            transport: Transport.NATS,
            options: {
                servers: envs.natsServer,
                name: 'ORDERS_MICROSERVICE',
            }
        }
    );

    await app.listen();

    logger.log('Orders Microservice is running on Nats Server')

}
bootstrap();
