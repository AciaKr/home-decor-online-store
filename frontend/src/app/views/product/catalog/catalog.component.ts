import {Component, HostListener, OnInit} from '@angular/core';
import {debounceTime, Subject} from "rxjs";
import {ActivatedRoute, Params, Router} from "@angular/router";

import {CategoryWithTypeType} from "../../../../types/category-with-type.type";
import {ActiveParamsType} from "../../../../types/active-params.type";
import {AppliedFilterType} from "../../../../types/applied-filter.type";
import {ProductsType, ProductType} from "../../../../types/product.type";
import {CategoryService} from "../../../shared/services/category.service";
import {ProductService} from "../../../shared/services/product.service";
import {ActiveParamsUtils} from "../../../shared/utils/active-params.utils";
import {CartService} from "../../../shared/services/cart.service";
import {CartType} from "../../../../types/cart.type";
import {AuthService} from "../../../core/auth/auth.service";
import {FavoriteType} from "../../../../types/favorite.type";
import {DefaultResponseType} from "../../../../types/default-response.type";
import {FavoriteService} from "../../../shared/services/favorite.service";


@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.scss']
})
export class CatalogComponent implements OnInit {

  products: ProductType[] = [];
  products$: Subject<ProductType[]> = new Subject<ProductType[]>();
  categoriesWithTypes: CategoryWithTypeType[] = [];
  activeParams: ActiveParamsType = {types: []};
  appliedFilters: AppliedFilterType[] = [];
  sortingOpen: boolean = false;
  sortingOptions: { name: string, value: string }[] = [
    {name: 'От А до Я', value: 'az-asc'},
    {name: 'От Я до А', value: 'az-desc'},
    {name: 'По возрастанию цены', value: 'price-asc'},
    {name: 'По убыванию цены', value: 'price-desc'},
  ];
  pages: number[] = [];
  cart: CartType | null = null;
  favoriteProducts: FavoriteType[] | null = null;

  constructor(private productService: ProductService,
              private categoryService: CategoryService,
              private activatedRoute: ActivatedRoute,
              private authService: AuthService,
              private favoriteService: FavoriteService,
              private cartService: CartService,
              private router: Router) {
  }

  ngOnInit(): void {
    this.cartService.getCart()
      .subscribe((data: CartType | DefaultResponseType): void => {
        if ((data as DefaultResponseType).error !== undefined) {
          throw new Error((data as DefaultResponseType).message);
        }

        this.cart = data as CartType;

        if (this.authService.getIsLoggedIn()) {
          this.favoriteService.getFavorites()
            .subscribe({
              next: (data: FavoriteType[] | DefaultResponseType): void => {
                if ((data as DefaultResponseType).error !== undefined) {
                  const error: string = (data as DefaultResponseType).message;
                  this.processCatalog();
                  throw new Error(error);
                }

                this.favoriteProducts = data as FavoriteType[];
                this.processCatalog();
              },
              error: (error) => {
                this.processCatalog();
              }
            });
        }

        this.processCatalog();
      })
  }

  removeAppliedFilter(appliedFilter: AppliedFilterType): void {
    if (appliedFilter.urlParam === 'heightFrom' || appliedFilter.urlParam === 'heightTo' ||
      appliedFilter.urlParam === 'diameterFrom' || appliedFilter.urlParam === 'diameterTo') {
      delete this.activeParams[appliedFilter.urlParam];
    } else {
      this.activeParams.types = this.activeParams.types.filter(type => type !== appliedFilter.urlParam);
    }

    this.activeParams.page = 1;
    this.router.navigate(['/catalog'], {
      queryParams: this.activeParams
    });
  }

  toggleSorting(): void {
    this.sortingOpen = !this.sortingOpen;
  }

  sort(value: string): void {
    this.activeParams.sort = value;

    this.router.navigate(['/catalog'], {
      queryParams: this.activeParams
    });
  }

  openPage(page: number): void {
    this.activeParams.page = page;
    this.router.navigate(['/catalog'], {
      queryParams: this.activeParams
    });
  }

  openPrevPage(): void {
    if (this.activeParams.page && this.activeParams.page > 1) {
      this.activeParams.page--;
      this.router.navigate(['/catalog'], {
        queryParams: this.activeParams
      });
    }
  }

  openNextPage(): void {
    if (!this.activeParams.page) {
      this.activeParams.page = 1;
    }
    if (this.activeParams.page && this.activeParams.page < this.pages.length) {
      this.activeParams.page++;
      this.router.navigate(['/catalog'], {
        queryParams: this.activeParams
      });
    }
  }

  processCatalog() {
    this.categoryService.getCategoriesWithTypes()
      .subscribe((data: CategoryWithTypeType[]): void => {
        this.categoriesWithTypes = data;

        this.activatedRoute.queryParams
          .pipe(
            debounceTime(500),
          )
          .subscribe((params: Params): void => {
            this.activeParams = ActiveParamsUtils.processParams(params);
            this.appliedFilters = [];
            this.activeParams.types.forEach(url => {
              for (let i: number = 0; i < this.categoriesWithTypes.length; i++) {
                const foundType = this.categoriesWithTypes[i].types.find(type => type.url === url);
                if (foundType) {
                  this.appliedFilters.push({
                    name: foundType.name,
                    urlParam: foundType.url
                  })
                }
              }
            });

            if (this.activeParams.heightFrom) {
              this.appliedFilters.push({
                name: 'Высота от ' + this.activeParams.heightFrom + ' см',
                urlParam: 'heightFrom',
              })
            }
            if (this.activeParams.heightTo) {
              this.appliedFilters.push({
                name: 'Высота до ' + this.activeParams.heightTo + ' см',
                urlParam: 'heightTo',
              })
            }
            if (this.activeParams.diameterFrom) {
              this.appliedFilters.push({
                name: 'Диаметр от ' + this.activeParams.diameterFrom + ' см',
                urlParam: 'diameterFrom',
              })
            }
            if (this.activeParams.diameterTo) {
              this.appliedFilters.push({
                name: 'Диаметр до ' + this.activeParams.diameterTo + ' см',
                urlParam: 'diameterTo',
              });
            }

            this.productService.getProducts(this.activeParams)
              .subscribe((data: ProductsType): void => {
                this.pages = [];
                for (let i: number = 1; i <= data.pages; i++) {
                  this.pages.push(i);
                }

                if (this.cart && this.cart.items.length > 0) {
                  this.products = data.items.map((product: ProductType): ProductType => {
                    const productInCart = this.cart?.items.find(item => item.product.id === product.id);
                    if (productInCart) {
                      product.countInCart = productInCart.quantity;
                    }

                    return product;
                  })
                  this.products$.next(this.products);
                } else {
                  this.products = data.items;
                  this.products$.next(data.items);
                }

                if (this.favoriteProducts) {
                  this.products = this.products.map(product => {
                    const productInFavorite = this.favoriteProducts?.find(item => item.id === product.id);
                    if (productInFavorite) {
                      product.isInFavorite = true;
                    }

                    return product;
                  })
                }
              })
          })
      })
  }

  @HostListener('document:click', ['$event'])
  click(event: Event): void {
    if (event && (event.target instanceof HTMLElement) && (event.target as HTMLElement).className.indexOf('catalog-sorting') === -1) {
      this.sortingOpen = false;
    }
  }
}
