import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { v2 as cloudinary } from 'cloudinary';
import { WinstonLoggerService } from 'src/common/utils/logger/winston-logger.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserDocument } from './schemas/users.schema';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel('users') private userModel: Model<UserDocument>,
    private logger: WinstonLoggerService,
  ) {}

  async update(id: string, updateUserDto: UpdateUserDto) {
    const oldUser = await this.findById(id);
    if (!oldUser) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    Object.keys(updateUserDto).forEach((key) => {
      if (updateUserDto[key] === '') {
        delete updateUserDto[key];
      }
    });

    const replacingProfileImage =
      !!updateUserDto.image && updateUserDto.image !== oldUser.image;
    if (replacingProfileImage && oldUser.image) {
      await this.deleteCloudinaryAsset(oldUser.image);
    }

    const user = await this.userModel.findByIdAndUpdate(id, updateUserDto, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    return user;
  }

  async create(data: Partial<UserDocument>): Promise<UserDocument> {
    const user = new this.userModel(data);
    return user.save();
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email });
  }

  async findById(id: string): Promise<UserDocument | null> {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('Invalid user ID format');
    }
    const user = await this.userModel.findById({ _id: id }).select('-password');
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }

  async setBillingPlan(
    userId: string,
    plan: 'free' | 'premium',
  ): Promise<UserDocument> {
    await this.userModel.updateOne(
      { _id: userId },
      { $set: { billingPlan: plan } },
    );
    return this.findById(userId);
  }

  async assertHasBillingPlan(userId: string): Promise<void> {
    const user = await this.userModel
      .findById(userId)
      .select('billingPlan')
      .lean()
      .exec();
    if (!user?.billingPlan) {
      throw new ForbiddenException('Choose a plan to continue.');
    }
  }

  async isPremiumUser(userId: string): Promise<boolean> {
    const user = await this.userModel
      .findById(userId)
      .select('billingPlan')
      .lean()
      .exec();
    return user?.billingPlan === 'premium';
  }

  private isCloudinaryConfigured(): boolean {
    const { CLOUDINARY_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } =
      process.env;
    return Boolean(
      CLOUDINARY_NAME && CLOUDINARY_API_KEY && CLOUDINARY_API_SECRET,
    );
  }

  private async deleteCloudinaryAsset(imageUrl: string): Promise<void> {
    if (!this.isCloudinaryConfigured()) return;

    const publicId = imageUrl
      .split('/')
      .slice(-3)
      .join('/')
      .replace(/\.[^/.]+$/, '');

    try {
      await cloudinary.uploader.destroy(publicId);
    } catch (err) {
      this.logger.warn('Failed to delete previous profile image', {
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }
}
