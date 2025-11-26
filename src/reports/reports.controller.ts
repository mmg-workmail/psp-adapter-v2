import { Body, Controller, Get, Post } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { ReportDto } from './dto/report.dto';

@Controller('api/sport')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) { }

  @Get('history')
  test() {
    return this.reportsService.test();
  }

  @Post('history')
  async set(@Body() reportDto: ReportDto) {
    await this.reportsService.createReport(reportDto);
    return { status: "ok" }
  }

}
