import {Component, OnInit, ViewChild} from '@angular/core';
import {CarouselComponent, OwlOptions} from "ngx-owl-carousel-o";

import {environment} from "../../../../environments/environment";
import {ProductType} from "../../../../types/product.type";
import {ProductService} from "../../../shared/services/product.service";
import {CartService} from "../../../shared/services/cart.service";
import {CartTotalType, CartType} from "../../../../types/cart.type";
import {DefaultResponseType} from "../../../../types/default-response.type";
import {CartTotalUtils} from "../../../shared/utils/cart-total.utils";


@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {

  count: number = 1;
  cart: CartType | null = null;
  extraProducts: ProductType[] = [];
  serverStaticPath: string = environment.serverStaticPath;
  cartTotal: CartTotalType = {
    totalAmount: 0,
    totalCount: 0
  }

  @ViewChild("owlCarousel") owlCarousel!: CarouselComponent;
  customOptionsProd: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    margin: 24,
    navSpeed: 700,
    navText: ['', ''],
    nav: false,
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 4
      }
    },
  }

  constructor(private productService: ProductService,
              private cartService: CartService) {
  }

  ngOnInit(): void {
    this.cartService.getCart()
      .subscribe((data: CartType | DefaultResponseType): void => {
        if ((data as DefaultResponseType).error !== undefined) {
          throw new Error((data as DefaultResponseType).message);
        }
        this.cart = data as CartType;
        this.cartTotal = CartTotalUtils.calculateCartTotal(this.cart);
      })


    this.productService.getBestProducts()
      .subscribe((data: ProductType[]): void => {
        this.extraProducts = data;
      })
  }

  updateCount(id: string, count: number): void {
    if (this.cart) {
      this.cartService.updateCart(id, count)
        .subscribe((data: CartType | DefaultResponseType): void => {
          if ((data as DefaultResponseType).error !== undefined) {
            throw new Error((data as DefaultResponseType).message);
          }
          this.cart = data as CartType;
          this.cartTotal = CartTotalUtils.calculateCartTotal(this.cart);
        });
    }
  }
}
