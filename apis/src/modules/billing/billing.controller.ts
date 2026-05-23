import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  UseGuards,
  RawBodyRequest,
  BadRequestException,
} from '@nestjs/common';
import { Request } from 'express';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { User } from '../users/decorators/user.decorator';
import { UserDocument } from '../users/schemas/users.schema';
import { BillingService } from './billing.service';

@Controller('billing')
export class BillingController {
  constructor(private readonly billingService: BillingService) {}

  @Get('summary')
  @UseGuards(JwtAuthGuard)
  async billingSummary(@User() user: UserDocument) {
    return this.billingService.getBillingSummary(user._id.toString());
  }

  @Post('customer-portal')
  @UseGuards(JwtAuthGuard)
  async customerPortal(@User() user: UserDocument) {
    return this.billingService.createCustomerPortalSession(user._id.toString());
  }

  @Post('choose-free')
  @UseGuards(JwtAuthGuard)
  async chooseFree(@User() user: UserDocument) {
    return this.billingService.chooseFree(user._id.toString());
  }

  @Post('checkout')
  @UseGuards(JwtAuthGuard)
  async checkout(@User() user: UserDocument) {
    return this.billingService.createPremiumCheckout(
      user._id.toString(),
      user.email,
      user.name,
    );
  }

  @Post('webhooks/polar')
  @HttpCode(HttpStatus.ACCEPTED)
  async polarWebhook(@Req() req: RawBodyRequest<Request>) {
    const raw = req.rawBody;
    if (!raw || !Buffer.isBuffer(raw)) {
      throw new BadRequestException('Missing raw body');
    }
    await this.billingService.handlePolarWebhook(raw, req.headers as any);
  }
}
