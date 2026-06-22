import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { BrandModule } from './modules/brand/brand.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import configuration from './config/configuration'
import { MongooseModule } from '@nestjs/mongoose';
@Module({
  imports: [ConfigModule.forRoot({isGlobal:true,load:[configuration]}),
  MongooseModule.forRootAsync({
    inject: [ConfigService],
  useFactory: async (configService: ConfigService) => ({
    uri: configService.get('database').url,
  }),
  
})

    ,AuthModule
    , UserModule
    , BrandModule, ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
