import { IsNumber, IsObject, Min, Max, IsOptional, ValidateNested } from "class-validator";
import { Type } from "class-transformer";
import { GeoCoordinates } from "../interfaces/tracking.interfaces";
import { KinematicsDto } from "./kinematics.dto";

export class GeoCoordinatesDto implements GeoCoordinates {

    @IsNumber()
    @Min(-90)
    @Max(90)
    lat: number;

    @IsNumber()
    @Min(-180)
    @Max(180)
    lng: number;

    @IsOptional()
    @IsNumber()
    alt?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    hdop?: number;

    @IsOptional()
    @IsNumber()
    @Min(0)
    vdop?: number;

    @ValidateNested()
    @Type(() => KinematicsDto)
    kinematics: KinematicsDto;
}
