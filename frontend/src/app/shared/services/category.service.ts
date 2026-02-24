import {Injectable} from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {map, Observable} from "rxjs";

import {environment} from "../../../environments/environment";
import {CategoryType} from "../../../types/category.type";
import {TypeType} from "../../../types/type.type";
import {CategoryWithTypeType} from "../../../types/category-with-type.type";

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  constructor(private http: HttpClient) {
  }

  getCategories(): Observable<CategoryType[]> {
    return this.http.get<CategoryType[]>(environment.apiUrl + 'categories');
  }

  getCategoriesWithTypes(): Observable<CategoryWithTypeType[]> {
    return this.http.get<TypeType[]>(environment.apiUrl + 'types')
      .pipe(
        map((types: TypeType[]): CategoryWithTypeType[] => {
          const array: CategoryWithTypeType[] = [];
          types.forEach((type: TypeType): void => {

            const foundItem: CategoryWithTypeType | undefined = array.find(arrayItem => arrayItem.url === type.category.url);

            if (foundItem) {
              foundItem.types.push({
                id: type.id,
                name: type.name,
                url: type.url,
              })
            } else {
              array.push({
                id: type.category.id,
                name: type.category.name,
                url: type.category.url,
                types: [{
                  id: type.id,
                  name: type.name,
                  url: type.url,
                }]
              })
            }
          });

          return array;
        })
      )
  }
}
