import { IsNumber, Min, Max } from "class-validator";

export class KinematicsDto {

    @IsNumber()
    @Min(0)
    @Max(360)
    headingDegrees: number;
    @IsNumber()
    @Min(0)
    speedMetersPerSecond: number;
}
