import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

import { environment } from "../../../environments/environment";
import { ProductsType, ProductType } from "../../../types/product.type";
import {ActiveParamsType} from "../../../types/active-params.type";

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private  http: HttpClient) { }

  getBestProducts(): Observable<ProductType[]> {
    return this.http.get<ProductType[]>(environment.apiUrl + 'products/best');
  }

  getProducts(params: ActiveParamsType): Observable<ProductsType> {
    return this.http.get<ProductsType>(environment.apiUrl + 'products', {
      params: params
    });
  }

  getProduct(url: string): Observable<ProductType> {
    return this.http.get<ProductType>(environment.apiUrl + 'products/' + url);
  }

  searchProducts(query: string): Observable<ProductType[]> {
    return this.http.get<ProductType[]>(environment.apiUrl + 'products/search?query=' + query);
  }
}
