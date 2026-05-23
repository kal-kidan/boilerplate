import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { isValidPhoneNumber } from 'libphonenumber-js';

@ValidatorConstraint({ name: 'isInternationalPhone', async: false })
export class IsInternationalPhoneConstraint
  implements ValidatorConstraintInterface
{
  validate(phone: unknown): boolean {
    if (phone === undefined || phone === null || phone === '') return true;
    if (typeof phone !== 'string') return false;
    return isValidPhoneNumber(phone);
  }

  defaultMessage(): string {
    return 'Please provide a valid international phone number.';
  }
}

export function IsInternationalPhone(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsInternationalPhoneConstraint,
    });
  };
}
