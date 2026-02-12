import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class CreateOrderDto {
  @ApiProperty({
    example: 'credit_card',
    description: 'Payment method (e.g., credit_card, debit_card, paypal, bank_transfer)',
  })
  @IsString()
  @IsNotEmpty()
  paymentMethod: string;
}
