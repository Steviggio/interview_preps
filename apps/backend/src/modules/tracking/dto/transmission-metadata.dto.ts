import { IsEnum, IsNumber, IsString } from 'class-validator';
import { TransmissionMode } from '@delta-suite/shared';

export class TransmissionMetadataDto {

    @IsEnum(TransmissionMode)
    mode: TransmissionMode;

    @IsString()
    capturedAtIso: string;

    @IsString()
    transmittedAtIso: string;

    @IsNumber()
    sequenceNumber: number;
}