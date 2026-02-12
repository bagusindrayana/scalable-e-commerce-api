import { InputType, Field, Int } from '@nestjs/graphql';
import { IsString, IsNotEmpty, IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

@InputType()
export class AddToCartInput {
  @Field(() => String)
  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'Product ID to add to cart',
  })
  @IsString()
  @IsNotEmpty()
  productId: string;

  @Field(() => Int)
  @ApiProperty({
    example: 2,
    description: 'Quantity of product',
    minimum: 1,
  })
  @IsNumber()
  @Min(1)
  quantity: number;
}
