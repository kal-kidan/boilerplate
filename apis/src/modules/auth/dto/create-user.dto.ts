import {
  IsEmail,
  IsNotEmpty,
  IsStrongPassword,
  MaxLength,
} from 'class-validator';

export class CreateUserDto {
  @MaxLength(50, { message: 'Name must be less than 50 characters.' })
  @IsNotEmpty({ message: 'Name is required.' })
  name: string;

  @IsEmail({}, { message: 'Invalid email.' })
  email: string;

  @MaxLength(50, { message: 'Password must be less than 50 characters.' })
  @IsNotEmpty({ message: 'Password is required.' })
  @IsStrongPassword({
    minLength: 8,
    minLowercase: 1,
    minUppercase: 1,
    minNumbers: 1,
    minSymbols: 1,
  })
  password: string;
}
