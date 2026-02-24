import { CanActivateFn } from '@angular/router';
import {inject} from "@angular/core";
import { Location } from '@angular/common';
import {AuthService} from "./auth.service";


export const authForwardGuard: CanActivateFn = (route, state) => {
  const auth: AuthService = inject(AuthService);
  const location: Location = inject(Location);

  if (auth.getIsLoggedIn()) {
    location.back();
    return false;
  }

  return true;
};
