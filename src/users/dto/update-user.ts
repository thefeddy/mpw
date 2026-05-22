import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsOptional, Length, IsNotEmpty } from 'class-validator';

export class UpdateUserDTO {
    @ApiProperty({ required: false, description: 'User Discord ID' })
    @IsOptional()
    @IsString()
    readonly discord_id?: string;

    @ApiProperty({ required: false, description: 'Display name for the profile' })
    @IsOptional()
    @IsString()
    @Length(3, 30)
    readonly display_name?: string;
}