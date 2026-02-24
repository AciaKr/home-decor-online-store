import {Directive} from '@angular/core';
import {AbstractControl, NG_VALIDATORS, ValidationErrors, Validators} from "@angular/forms";

@Directive({
  selector: '[passportRepeat]',
  providers: [{provide: NG_VALIDATORS, useExisting: PassportRepeatDirective, multi: true}]
})
export class PassportRepeatDirective implements Validators {

  validate(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const passwordRepeat = control.get('passwordRepeat');

    if (password?.value !== passwordRepeat?.value) {
      passwordRepeat?.setErrors({passwordRepeat: true});
      return {passwordRepeat: true};
    }
    return null;
  }
}
