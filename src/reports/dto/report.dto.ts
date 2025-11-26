import { IsString, IsNotEmpty, IsEnum, IsNumber } from "class-validator";

export class ReportDto {

    userInfo: UserInfoDto;

    bet: Record<string, unknown>

}

export class UserInfoDto {

    userID: number;

    affID: number;

    ip: string;

    currency: string;

    groupID: number;

    domain: string;

    subset: string;
}