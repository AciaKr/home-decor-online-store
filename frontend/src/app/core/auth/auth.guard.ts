import { CanActivateFn } from '@angular/router';
import {AuthService} from "./auth.service";
import {inject} from "@angular/core";
import {MatSnackBar} from "@angular/material/snack-bar";


export const authGuard: CanActivateFn = (route, state) => {
  const auth: AuthService = inject(AuthService);
  const _snackBar: MatSnackBar = inject(MatSnackBar);

  const isLoggedIn: boolean = auth.getIsLoggedIn();

  if (!isLoggedIn) {
    _snackBar.open('Для доступа необходимо авторизоваться');
  }

  return isLoggedIn;
};
