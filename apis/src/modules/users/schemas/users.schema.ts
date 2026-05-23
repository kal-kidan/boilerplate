import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({
  collection: 'users',
  timestamps: true,
  toJSON: {
    transform: (doc, ret: any) => {
      delete ret.isDeleted;
      delete ret.password;
      delete ret.__v;
      return ret;
    },
  },
  toObject: {
    transform: (doc, ret: any) => {
      delete ret.isDeleted;
      delete ret.password;
      delete ret.__v;
      return ret;
    },
  },
})
export class User {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ default: false })
  isVerified: boolean;

  @Prop()
  verificationCode?: number;

  @Prop()
  verificationCodeExpiresAt?: Date;

  @Prop()
  resetCode?: number;

  @Prop()
  resetCodeExpiresAt?: Date;

  @Prop({ required: false, hide: true })
  phone?: string;

  @Prop({ required: false })
  image?: string;

  @Prop({
    required: false,
    view: false,
    edit: false,
    create: false,
    hide: true,
  })
  password?: string; // optional if using OAuth

  @Prop()
  googleId?: string; // Google OAuth ID

  @Prop()
  linkedinId?: string; // LinkedIn OAuth ID

  @Prop()
  twitterId?: string;

  @Prop()
  facebookId?: string; // Facebook OAuth ID

  @Prop({ enum: ['admin', 'user', 'super-admin'], default: 'user' })
  role?: string;

  @Prop({ default: false, hide: true })
  isDeleted: boolean;

  @Prop({ default: false })
  onboarded?: boolean;

  /** `free` or `premium` (Polar). Omitted until the user picks a plan. */
  @Prop({ enum: ['free', 'premium'], required: false })
  billingPlan?: 'free' | 'premium';

  @Prop({ required: false, view: true, edit: false, create: false })
  createdAt?: Date;

  @Prop({ required: false, view: true, edit: false, create: false })
  updatedAt?: Date;
}

export type UserDocument = User & Document;
export const UserSchema = SchemaFactory.createForClass(User);
UserSchema.index({
  email: 1,
  isDeleted: 1,
});
