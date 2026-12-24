import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { VeiculosController } from './veiculos/veiculos.controller.js';
import { VeiculosService } from './veiculos/veiculos.service.js';
import { Veiculo } from './veiculos/entity/veiculo.js';
import { Carro } from './veiculos/entity/carro.js';
import { Moto } from './veiculos/entity/moto.js';
import { Caminhao } from './veiculos/entity/caminhao.js';
import { ConfigModule } from '@nestjs/config';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: '../.env' }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      autoLoadEntities: true, // encontra sozinho as classes que registrarmos como tabelas.
      synchronize: true, // cria e ajusta as tabelas a partir das suas classes. 
      // Não se usa em site publicado, porque pode apagar dados ao mudar uma coluna.
    }),
    TypeOrmModule.forFeature([Veiculo, Carro, Moto, Caminhao]), //importa as classes que representam tabelas para que possamos usar o TypeORM com elas
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'lasanhamotors',
    }),
  ],
  controllers: [AppController, VeiculosController],
  providers: [AppService, VeiculosService],
})
export class AppModule {}
