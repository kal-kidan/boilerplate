import {
  IsEmail,
  IsNotEmpty,
  IsStrongPassword,
  IsNumber,
  MaxLength,
} from 'class-validator';

export class ResetPasswordDto {
  @IsEmail({}, { message: 'Invalid email.' })
  @IsNotEmpty({ message: 'Email is required.' })
  email: string;

  @IsNumber({}, { message: 'Verification code must be a number.' })
  @IsNotEmpty({ message: 'Verification code is required.' })
  verificationCode: number;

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
