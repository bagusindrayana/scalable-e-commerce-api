import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { CartService } from './cart.service';
import { Cart, CartItem } from './entities/cart.entity';
import { AddToCartInput } from './dto/add-to-cart.input';
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from '../auth/gql-auth.guard';
import { CurrentUser } from '../auth/current-user.decorator';

@Resolver(() => Cart)
@UseGuards(GqlAuthGuard)
export class CartResolver {
  constructor(private readonly cartService: CartService) {}

  @Query(() => Cart, { name: 'cart' })
  getCart(@CurrentUser() user: any) {
    return this.cartService.getCart(user.userId);
  }

  @Mutation(() => CartItem)
  addToCart(
    @CurrentUser() user: any,
    @Args('input') input: AddToCartInput,
  ) {
    return this.cartService.addToCart(user.userId, input);
  }

  @Mutation(() => CartItem)
  removeFromCart(
    @CurrentUser() user: any,
    @Args('productId') productId: string,
  ) {
    return this.cartService.removeFromCart(user.userId, productId);
  }

  @Mutation(() => Boolean)
  async clearCart(@CurrentUser() user: any) {
    await this.cartService.clearCart(user.userId);
    return true;
  }
}
