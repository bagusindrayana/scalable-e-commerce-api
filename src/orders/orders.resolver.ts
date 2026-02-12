import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { OrdersService } from './orders.service';
import { Order } from './entities/order.entity';
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from '../auth/gql-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { CurrentUser } from '../auth/current-user.decorator';
import { Role, OrderStatus } from '@prisma/client';

@Resolver(() => Order)
@UseGuards(GqlAuthGuard)
export class OrdersResolver {
  constructor(private readonly ordersService: OrdersService) {}

  @Mutation(() => Order)
  createOrder(
    @CurrentUser() user: any,
    @Args('paymentMethod') paymentMethod: string,
  ) {
    return this.ordersService.createOrder(user.userId, paymentMethod);
  }

  @Query(() => [Order], { name: 'orders' })
  findAll(@CurrentUser() user: any) {
    return this.ordersService.findAll(user.userId);
  }

  @Query(() => Order, { name: 'order' })
  findOne(
    @CurrentUser() user: any,
    @Args('id', { type: () => ID }) id: string,
  ) {
    return this.ordersService.findOne(id, user.userId);
  }

  @Mutation(() => Order)
  @UseGuards(RolesGuard)
  @Roles(Role.ADMIN)
  updateOrderStatus(
    @Args('id', { type: () => ID }) id: string,
    @Args('status', { type: () => OrderStatus }) status: OrderStatus,
  ) {
    return this.ordersService.updateStatus(id, status);
  }
}
