import { IsObject, IsEnum, IsNumber, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import {
    RiskLevel,
    OperationalStatus,
    ConnectionStatus,
} from '@delta-suite/shared';
import { GeoCoordinatesDto } from './geo-coordinates.dto';
import { TransmissionMetadataDto } from './transmission-metadata.dto';
import { TerminalTelemetryDto } from './terminal-telemetry.dto';

export class PositionReportDto {


    @IsString()
    unitId: string;

    @ValidateNested()
    @Type(() => GeoCoordinatesDto)
    coordinates: GeoCoordinatesDto;

    @IsEnum(RiskLevel)
    riskLevel: RiskLevel;

    @IsEnum(OperationalStatus)
    operationalStatus: OperationalStatus;

    @IsEnum(ConnectionStatus)
    connectionStatus: ConnectionStatus;

    @IsNumber()
    timestamp: number;

    @IsObject()
    metadata: Record<string, unknown>;

    @ValidateNested()
    @Type(() => TransmissionMetadataDto)
    transmissionMetadata: TransmissionMetadataDto;

    @ValidateNested()
    @Type(() => TerminalTelemetryDto)
    terminalTelemetry: TerminalTelemetryDto;
}