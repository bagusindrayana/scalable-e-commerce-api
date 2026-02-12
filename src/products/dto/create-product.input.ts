import { InputType, Field, Float, Int } from '@nestjs/graphql';
import { IsString, IsNotEmpty, IsOptional, IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

@InputType()
export class CreateProductInput {
  @Field(() => String)
  @ApiProperty({
    example: 'iPhone 15 Pro',
    description: 'Product name',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @Field(() => String, { nullable: true })
  @ApiProperty({
    example: 'Latest iPhone with A17 Pro chip and titanium design',
    description: 'Product description',
    required: false,
  })
  @IsString()
  @IsOptional()
  description?: string;

  @Field(() => Float)
  @ApiProperty({
    example: 999.99,
    description: 'Product price',
    minimum: 0,
  })
  @IsNumber()
  @Min(0)
  price: number;

  @Field(() => String)
  @ApiProperty({
    example: 'Electronics',
    description: 'Product category',
  })
  @IsString()
  @IsNotEmpty()
  category: string;

  @Field(() => Int)
  @ApiProperty({
    example: 50,
    description: 'Initial stock quantity',
    minimum: 0,
  })
  @IsNumber()
  @Min(0)
  initialStock: number;
}
