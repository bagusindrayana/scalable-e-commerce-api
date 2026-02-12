import { ObjectType, Field, ID, Float, Int, registerEnumType } from '@nestjs/graphql';
import { Product } from '../../products/entities/product.entity';
import { OrderStatus, PaymentStatus } from '@prisma/client';

registerEnumType(OrderStatus, { name: 'OrderStatus' });
registerEnumType(PaymentStatus, { name: 'PaymentStatus' });

@ObjectType()
export class OrderItem {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  orderId: string;

  @Field(() => String)
  productId: string;

  @Field(() => Product)
  product: Product;

  @Field(() => Int)
  quantity: number;

  @Field(() => Float)
  price: number;
}

@ObjectType()
export class Payment {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  orderId: string;

  @Field(() => Float)
  amount: number;

  @Field(() => PaymentStatus)
  status: PaymentStatus;

  @Field(() => String)
  paymentMethod: string;

  @Field(() => Date)
  createdAt: Date;
}

@ObjectType()
export class Order {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  userId: string;

  @Field(() => [OrderItem])
  items: OrderItem[];

  @Field(() => Float)
  totalAmount: number;

  @Field(() => OrderStatus)
  status: OrderStatus;

  @Field(() => Payment, { nullable: true })
  payment?: Payment;

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;
}
