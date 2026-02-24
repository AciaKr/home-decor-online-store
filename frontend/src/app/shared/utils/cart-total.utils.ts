import {CartTotalType, CartType} from "../../../types/cart.type";

export class CartTotalUtils {

  static calculateCartTotal(cart: CartType): CartTotalType {
    const cartTotal: CartTotalType = {
      totalAmount: 0,
      totalCount: 0
    };

    if (cart) {
      cart.items.forEach((item): void => {
        cartTotal.totalAmount += item.quantity * item.product.price;
        cartTotal.totalCount += item.quantity;
      })
    }

    return cartTotal;
  }
}
