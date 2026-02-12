import { ObjectType, Field, ID, Int } from '@nestjs/graphql';
import { Product } from '../../products/entities/product.entity';

@ObjectType()
export class CartItem {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  cartId: string;

  @Field(() => String)
  productId: string;

  @Field(() => Product)
  product: Product;

  @Field(() => Int)
  quantity: number;
}

@ObjectType()
export class Cart {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  userId: string;

  @Field(() => [CartItem])
  items: CartItem[];

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;
}
