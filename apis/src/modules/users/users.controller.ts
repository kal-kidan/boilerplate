import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Patch,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { profilePicConfig } from 'src/common/utils/multer.util';
import { isValidImage } from 'src/common/utils/validators/file.validation';
import { User } from './decorators/user.decorator';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserDocument } from './schemas/users.schema';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async me(@User() user: UserDocument) {
    return this.usersService.findById(user._id.toString());
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async getUser(@Param('id') id: string) {
    return this.usersService.findById(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('profilePic', profilePicConfig))
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
    @User() user: UserDocument,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    if (id !== user._id.toString()) {
      throw new BadRequestException(
        'You are not authorized to update this user',
      );
    }
    if (file) {
      await isValidImage(file);
      updateUserDto.image = file.path;
    }

    return this.usersService.update(id, updateUserDto);
  }
}
