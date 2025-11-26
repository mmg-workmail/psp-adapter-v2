import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ReportEntity } from './entities/sport.entity';
import { ReportDto } from './dto/report.dto';

@Injectable()
export class ReportsService {

    private readonly logger = new Logger(ReportsService.name, { timestamp: true });
    constructor(
        @InjectRepository(ReportEntity)
        private readonly reportRepository: Repository<ReportEntity>,
    ) { }


    test() {
        return 'Nobody is here'
    }

    async createReport(dto: ReportDto): Promise<ReportEntity> {
        const report = new ReportEntity();

        // Flatten userInfo fields into entity
        report.userID = dto.userInfo.userID;
        report.affID = dto.userInfo.affID;
        report.ip = dto.userInfo.ip;
        report.currency = dto.userInfo.currency;
        report.groupID = dto.userInfo.groupID;
        report.domain = dto.userInfo.domain;
        report.subset = dto.userInfo.subset;

        this.logger.log('The report was registered : ', dto);

        // bet is stored as raw JSON string
        // report.bet = JSON.stringify(dto.bet);
        report.bet = dto.bet;

        return await this.reportRepository.save(report);
    }

    async findAll(): Promise<ReportEntity[]> {
        return this.reportRepository.find();
    }

    async findOne(id: number): Promise<ReportEntity> {
        return this.reportRepository.findOne({ where: { id } });
    }
}