import { ObjectType, Field, ID, Float, Int } from '@nestjs/graphql';

@ObjectType()
export class Inventory {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  productId: string;

  @Field(() => Int)
  stock: number;

  @Field(() => Date)
  updatedAt: Date;
}

@ObjectType()
export class Product {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  name: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => Float)
  price: number;

  @Field(() => String)
  category: string;

  @Field(() => Inventory, { nullable: true })
  inventory?: Inventory;

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;
}

@ObjectType()
export class ProductMeta {
  @Field(() => Int)
  total: number;

  @Field(() => Int)
  page: number;

  @Field(() => Int)
  lastPage: number;
}

@ObjectType()
export class PaginatedProducts {
  @Field(() => [Product])
  data: Product[];

  @Field(() => ProductMeta)
  meta: ProductMeta;
}
