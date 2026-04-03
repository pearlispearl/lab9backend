// import { IsString, IsOptional, IsBoolean, MaxLength, IsNumber } from "class-validator";
import {CreateRoomDto} from './create-room.dto'
import { PartialType } from '@nestjs/swagger';
export class UpdateRoomDto extends PartialType(CreateRoomDto)  {
    // @IsOptional()
    // @IsString()
    // @MaxLength(100)
    // name?: string;

    // @IsOptional()
    // @IsString()
    // description?: string;

    // @IsOptional()
    // @IsNumber()
    // capacity?: number;

    // @IsOptional()
    // @IsNumber()
    // price_per_night?: number;

    // @IsOptional()
    // @IsString()
    // image_url?: string;

    // @IsOptional()
    // @IsBoolean()
    // is_active?: boolean;
}