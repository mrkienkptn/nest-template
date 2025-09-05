import { Module } from '@nestjs/common';
import { HealthController } from './modules/health';
import { MemModule } from './config/mem';
import { CatModule } from './modules/cat/cat.module';

@Module({
  imports: [MemModule, CatModule],
  controllers: [HealthController]
})
export class AppModule {}
