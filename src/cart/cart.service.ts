import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AddToCartInput } from './dto/add-to-cart.input';

@Injectable()
export class CartService {
  constructor(private prisma: PrismaService) {}

  async getCart(userId: string) {
    let cart = await this.prisma.cart.findUnique({
      where: { userId },
      include: {
        items: {
          include: {
            product: {
              include: { inventory: true }
            }
          }
        }
      }
    });

    if (!cart) {
      cart = await this.prisma.cart.create({
        data: { userId },
        include: {
          items: {
            include: {
              product: {
                include: { inventory: true }
              }
            }
          }
        }
      });
    }

    return cart;
  }

  async addToCart(userId: string, input: AddToCartInput) {
    const cart = await this.getCart(userId);
    const product = await this.prisma.product.findUnique({
      where: { id: input.productId },
      include: { inventory: true }
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    if (!product.inventory || product.inventory.stock < input.quantity) {
      throw new Error('Insufficient stock or inventory not initialized');
    }

    const existingItem = cart.items.find(item => item.productId === input.productId);

    if (existingItem) {
      return this.prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + input.quantity }
      });
    }

    return this.prisma.cartItem.create({
      data: {
        cartId: cart.id,
        productId: input.productId,
        quantity: input.quantity
      }
    });
  }

  async removeFromCart(userId: string, productId: string) {
    const cart = await this.getCart(userId);
    const item = cart.items.find(i => i.productId === productId);

    if (!item) {
      throw new NotFoundException('Item not found in cart');
    }

    return this.prisma.cartItem.delete({
      where: { id: item.id }
    });
  }

  async clearCart(userId: string) {
    const cart = await this.getCart(userId);
    return this.prisma.cartItem.deleteMany({
      where: { cartId: cart.id }
    });
  }
}
