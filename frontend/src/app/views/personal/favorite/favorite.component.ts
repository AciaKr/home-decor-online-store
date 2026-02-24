import {Component, OnInit} from '@angular/core';

import {environment} from "../../../../environments/environment";
import {FavoriteType} from "../../../../types/favorite.type";
import {DefaultResponseType} from "../../../../types/default-response.type";
import {FavoriteService} from "../../../shared/services/favorite.service";
import {CartType} from "../../../../types/cart.type";
import {CartService} from "../../../shared/services/cart.service";
import {CartTotalUtils} from "../../../shared/utils/cart-total.utils";


@Component({
  selector: 'app-favorite',
  templateUrl: './favorite.component.html',
  styleUrls: ['./favorite.component.scss']
})
export class FavoriteComponent implements OnInit {

  products: FavoriteType[] = [];
  cart: CartType | null = null;
  serverStaticPath: string = environment.serverStaticPath;

  constructor(private favoriteService: FavoriteService,
              private cartService: CartService) {
  }

  ngOnInit(): void {
    this.favoriteService.getFavorites()
      .subscribe((data: FavoriteType[] | DefaultResponseType): void => {
        if ((data as DefaultResponseType).error !== undefined) {
          const error: string = (data as DefaultResponseType).message;
          throw new Error(error);
        }

        this.cartService.getCart()
          .subscribe((cart: CartType | DefaultResponseType): void => {
            if ((cart as DefaultResponseType).error !== undefined) {
              throw new Error((cart as DefaultResponseType).message);
            }

            this.cart = cart as CartType;

            if (this.cart && this.cart.items.length > 0) {
              this.products = (data as FavoriteType[]).map((product: FavoriteType): FavoriteType => {
                const productInCart = this.cart?.items.find(item => item.product.id === product.id);
                if (productInCart) {
                  product.countInCart = productInCart.quantity;
                } else {
                  product.countInCart = 0;
                }

                return product;
              })
            } else {
              this.products = data as FavoriteType[];
            }
          });
      });
  }

  removeFromFavorites(id: string): void {
    this.favoriteService.removeFavorite(id)
      .subscribe((data: DefaultResponseType): void => {
        if (data.error) {
          //
          throw new Error(data.message);
        }

        this.products = this.products.filter((item: FavoriteType) => item.id !== id)
      })
  }

  updateCount(id: string, count: number): void {
    this.cartService.updateCart(id, count)
      .subscribe((data: CartType | DefaultResponseType): void => {
        if ((data as DefaultResponseType).error !== undefined) {
          throw new Error((data as DefaultResponseType).message);
        }
        this.cart = data as CartType;

        this.products = this.products.map((product: FavoriteType): FavoriteType => {
          const productInCart = this.cart?.items.find(item => item.product.id === product.id);
          if (productInCart) {
            product.countInCart = productInCart.quantity;
          } else {
            product.countInCart = 0;
          }

          return product;
        })
      });
  }
}
