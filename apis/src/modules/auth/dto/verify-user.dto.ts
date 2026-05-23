import { IsNotEmpty, IsNumber, IsString, MaxLength } from 'class-validator';

export class VerifyUserDto {
  @IsNotEmpty({ message: 'Verification code is required.' })
  @IsNumber({}, { message: 'Verification code must be a number.' })
  verificationCode: number;

  @IsNotEmpty({ message: 'Email is required.' })
  @IsString({ message: 'Email must be a string.' })
  @MaxLength(255, { message: 'Email must be less than 255 characters.' })
  email: string;
}
