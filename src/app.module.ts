import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SharedModule } from './shared/shared.module';

import { PspModule } from './psp/psp.module';
import { ReportsModule } from './reports/reports.module';

@Module({
  imports: [SharedModule, PspModule, ReportsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
