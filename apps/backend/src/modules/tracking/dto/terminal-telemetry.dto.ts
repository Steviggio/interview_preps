import { IsEnum, IsNumber, IsOptional, Min, Max } from 'class-validator';
import { BatteryStatus } from '@delta-suite/shared';

export class TerminalTelemetryDto {

    @IsNumber()
    @Min(0)
    @Max(100)
    batteryPercentage: number;

    @IsEnum(BatteryStatus)
    batteryStatus: BatteryStatus;

    @IsOptional()
    @IsNumber()
    estimatedAutonomyMinutes?: number;
}