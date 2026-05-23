import { IsOptional, IsString, MaxLength } from 'class-validator';
import { IsInternationalPhone } from '../../../common/utils/validators/is-international-phone.validator';

export class UpdateUserDto {
  @IsOptional({ message: 'Name is optional.' })
  @IsString({ message: 'Please provide a valid name.' })
  @MaxLength(50, { message: 'Name must be less than 50 characters.' })
  name?: string;

  @IsOptional({ message: 'Phone number is optional.' })
  @IsInternationalPhone()
  phone?: string;

  @IsOptional()
  @IsString({ message: 'Please provide a valid image path.' })
  image?: string;
}
