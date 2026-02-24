import {Component, HostListener, Input, OnInit} from '@angular/core';
import {MatSnackBar} from "@angular/material/snack-bar";
import {Router} from "@angular/router";
import {FormControl} from "@angular/forms";
import {debounceTime} from "rxjs";

import {AuthService} from "../../../core/auth/auth.service";
import {CategoryWithTypeType} from "../../../../types/category-with-type.type";
import {CartService} from "../../services/cart.service";
import {DefaultResponseType} from "../../../../types/default-response.type";
import {ProductService} from "../../services/product.service";
import {ProductType} from "../../../../types/product.type";
import {environment} from "../../../../environments/environment";


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {

  showedSearch: boolean = false;
  searchField = new FormControl('');
  products: ProductType[] = [];
  isLogged: boolean = false;
  count: number = 0;
  @Input() categories: CategoryWithTypeType[] = [];
  serverStaticPath: string = environment.serverStaticPath;

  constructor(private authService: AuthService,
              private _snackBar: MatSnackBar,
              private router: Router,
              private cartService: CartService,
              private productService: ProductService) { }

  ngOnInit(): void {
    this.isLogged = this.authService.getIsLoggedIn();
    this.cartService.count$.subscribe((count: number): number => this.count = count);
    this.cartService.getCartCount().subscribe();

    this.searchField.valueChanges
      .pipe(
        debounceTime(500),
      )
      .subscribe((value: string | null) => {
        if (value && value.length > 2) {
          this.productService.searchProducts(value)
            .subscribe((data: ProductType[]): void => {
              this.products = data;
              this.showedSearch = true;
            })
        } else {
          this.products = [];
        }
      });

    this.authService.isLogged$.subscribe((isLoggedIn: boolean): void => {
      this.isLogged = isLoggedIn;

      this.cartService.getCartCount().subscribe();
    });
  }

  logout(): void {
    this.authService.logout()
      .subscribe({
        next: (): void => {
          this.doLogout();
        },
        error: (): void => {
          this.doLogout();
        },
      })
  }

  doLogout(): void {
    this.authService.removeTokens();
    this.authService.userId = null;
    this._snackBar.open('Вы вышли из системы');
    this.router.navigate(['/']);
  }

  selectProduct(url: string): void {
    this.router.navigate(['/product/' + url]);
    this.searchField.setValue('');
    this.products = [];
  }

  @HostListener('document:click', ['$event'])
  click(event: Event): void {
    if (event && (event.target instanceof HTMLElement) && (event.target as HTMLElement).className.indexOf('search-product') === -1) {
      this.showedSearch = false;
    }
  }
}
