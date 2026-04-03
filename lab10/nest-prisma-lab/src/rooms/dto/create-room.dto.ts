import { IsString, IsNotEmpty, IsOptional, IsBoolean, MaxLength } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
export class CreateRoomDto {
    
    @ApiPropertyOptional({example:'1', description: 'number for ID'})
    @IsOptional()
    id?: number;

    @ApiProperty({example:'Standard Room 101', description: 'Full name of the room'})
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    name: string;

    @ApiPropertyOptional({example:'Standard room with garden view', description: 'Description of the room'})
    @IsOptional()
    description: string;

    @ApiProperty({example:'2', description: 'Capacity of the room'})
    @IsNotEmpty()
    capacity: number;

    @ApiProperty({example:'1800.00', description: 'Price per night of the room'})
    @IsNotEmpty()
    price_per_night: number;

    @ApiPropertyOptional({example:'/images/room101.jpg', description: 'Image of the room'})
    @IsOptional()
    @IsString()
    image_url: string

    @ApiProperty({ description: 'Status of the room'})
    @IsOptional()
    @IsBoolean()
    is_active: boolean;

    
    // @IsOptional()
    // created_at: Date;

    // @IsOptional()
    // updated_at: Date;

}
