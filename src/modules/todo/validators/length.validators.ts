import { ValidationErrors, ValidatorFn } from '@angular/forms'

export const minLengthValidator =
  (minLength: number): ValidatorFn =>
  ({ value }): ValidationErrors | null => {
    return value.trim().length >= minLength
      ? null
      : { minLength: { requiredLength: minLength } }
  }

export const maxLengthValidator =
  (maxLength: number): ValidatorFn =>
  ({ value }): ValidationErrors | null => {
    return value.trim().length <= maxLength
      ? null
      : { maxLength: { requiredLength: maxLength } }
  }
