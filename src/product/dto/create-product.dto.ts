import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty()
  @IsNotEmpty({ message: 'Product name is required' })
  name!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty()
  // Note: IsOptional allows us to test "Fragile" logic in the service later
  @IsOptional()
  @IsNumber()
  @Min(0)
  price?: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  stock!: number;
}
