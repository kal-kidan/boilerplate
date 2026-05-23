import {
  BadRequestException,
  Injectable,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createRequire } from 'module';
import * as path from 'path';
import { isValidObjectId } from 'mongoose';
import { UsersService } from '../users/users.service';
import { WinstonLoggerService } from '../../common/utils/logger/winston-logger.service';

/** Shown to API clients; Polar/checkout details are logged server-side only. */
const CHECKOUT_UNAVAILABLE_MESSAGE =
  'Checkout is temporarily unavailable. Please try again later.';

const nodeRequire = createRequire(__filename);
const polarWebhooksPath = path.join(
  path.dirname(nodeRequire.resolve('@polar-sh/sdk/package.json')),
  'dist',
  'commonjs',
  'webhooks.js',
);
const { validateEvent, WebhookVerificationError } = nodeRequire(
  polarWebhooksPath,
) as {
  validateEvent: (
    body: string | Buffer,
    headers: Record<string, string>,
    secret: string,
  ) => unknown;
  WebhookVerificationError: new (message: string) => Error;
};

@Injectable()
export class BillingService {
  constructor(
    private readonly configService: ConfigService,
    private readonly usersService: UsersService,
    private readonly logger: WinstonLoggerService,
  ) {}

  async chooseFree(userId: string) {
    const user = await this.usersService.findById(userId);
    if (user.billingPlan === 'premium') {
      return { billingPlan: 'premium' as const };
    }
    if (user.billingPlan === 'free') {
      return { billingPlan: 'free' as const };
    }
    await this.usersService.setBillingPlan(userId, 'free');
    return { billingPlan: 'free' as const };
  }

  async createPremiumCheckout(
    userId: string,
    userEmail: string,
    userName: string,
  ) {
    const user = await this.usersService.findById(userId);
    if (user.billingPlan === 'premium') {
      return { url: null as string | null, alreadyPremium: true as const };
    }

    const token = this.configService.get<string>('POLAR_ACCESS_TOKEN');
    const productId = this.configService.get<string>('POLAR_PRODUCT_ID');
    const base =
      this.configService.get<string>('POLAR_API_BASE') ||
      'https://api.polar.sh';
    const frontend =
      this.configService.get<string>('FRONTEND_URL') ||
      'http://localhost:5173/';

    if (!token || !productId) {
      this.logger.error(
        'Polar billing is not configured (POLAR_ACCESS_TOKEN / POLAR_PRODUCT_ID).',
        undefined,
        { service: 'BillingService', method: 'createPremiumCheckout' },
      );
      throw new ServiceUnavailableException(CHECKOUT_UNAVAILABLE_MESSAGE);
    }

    const successBase = frontend.replace(/\/?$/, '');
    const success_url = `${successBase}/plan/success?checkout_id={CHECKOUT_ID}`;

    const res = await fetch(`${base.replace(/\/$/, '')}/v1/checkouts/`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        products: [productId],
        success_url,
        external_customer_id: userId,
        customer_email: userEmail,
        customer_name: userName || undefined,
        metadata: { userId },
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      this.logger.error('Polar checkout API request failed', undefined, {
        service: 'BillingService',
        method: 'createPremiumCheckout',
        status: res.status,
        bodyPreview: text.slice(0, 2000),
      });
      throw new BadRequestException(CHECKOUT_UNAVAILABLE_MESSAGE);
    }

    const json = (await res.json()) as { url?: string; id?: string };
    if (!json.url) {
      this.logger.error('Polar checkout response missing url', undefined, {
        service: 'BillingService',
        method: 'createPremiumCheckout',
        responsePreview: JSON.stringify(json).slice(0, 2000),
      });
      throw new BadRequestException(CHECKOUT_UNAVAILABLE_MESSAGE);
    }
    return {
      url: json.url,
      checkoutId: json.id,
      alreadyPremium: false as const,
    };
  }

  async getBillingSummary(userId: string) {
    const user = await this.usersService.findById(userId);
    const polarOk = !!this.configService.get<string>('POLAR_ACCESS_TOKEN');
    const plan = user.billingPlan;
    let planLabel: 'not_selected' | 'free' | 'premium';
    if (plan === 'premium') planLabel = 'premium';
    else if (plan === 'free') planLabel = 'free';
    else planLabel = 'not_selected';

    return {
      billingPlan: plan ?? null,
      planLabel,
      polarConfigured: polarOk,
      canOpenCustomerPortal: polarOk && plan === 'premium',
    };
  }

  async createCustomerPortalSession(userId: string) {
    const user = await this.usersService.findById(userId);
    if (user.billingPlan !== 'premium') {
      throw new BadRequestException(
        'Customer portal is only available for Premium subscribers.',
      );
    }

    const token = this.configService.get<string>('POLAR_ACCESS_TOKEN');
    const base =
      this.configService.get<string>('POLAR_API_BASE') ||
      'https://api.polar.sh';
    const frontend =
      this.configService.get<string>('FRONTEND_URL') ||
      'http://localhost:5173/';
    if (!token) {
      this.logger.error(
        'Polar customer portal unavailable (missing POLAR_ACCESS_TOKEN).',
        undefined,
        { service: 'BillingService', method: 'createCustomerPortalSession' },
      );
      throw new ServiceUnavailableException(CHECKOUT_UNAVAILABLE_MESSAGE);
    }

    const returnBase = frontend.replace(/\/?$/, '');
    const return_url = `${returnBase}/settings/payment`;

    const res = await fetch(
      `${base.replace(/\/$/, '')}/v1/customer-sessions/`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          external_customer_id: userId,
          return_url,
        }),
      },
    );

    if (!res.ok) {
      const text = await res.text();
      this.logger.error('Polar customer session API failed', undefined, {
        service: 'BillingService',
        method: 'createCustomerPortalSession',
        status: res.status,
        bodyPreview: text.slice(0, 2000),
      });
      throw new BadRequestException(CHECKOUT_UNAVAILABLE_MESSAGE);
    }

    const json = (await res.json()) as {
      customer_portal_url?: string;
      customerPortalUrl?: string;
    };
    const url = json.customer_portal_url ?? json.customerPortalUrl;
    if (!url) {
      this.logger.error(
        'Polar customer session missing customer_portal_url',
        undefined,
        {
          service: 'BillingService',
          method: 'createCustomerPortalSession',
          responsePreview: JSON.stringify(json).slice(0, 2000),
        },
      );
      throw new BadRequestException(CHECKOUT_UNAVAILABLE_MESSAGE);
    }
    return { url };
  }

  private findMetadataUserId(value: unknown): string | null {
    if (value == null) return null;
    if (typeof value === 'object' && !Array.isArray(value)) {
      const rec = value as Record<string, unknown>;
      const meta = rec.metadata;
      if (meta && typeof meta === 'object' && meta !== null) {
        const m = meta as Record<string, unknown>;
        const id = m.userId ?? m.user_id;
        if (typeof id === 'string' && isValidObjectId(id)) {
          return id;
        }
      }
      const ext =
        rec.external_customer_id ??
        (typeof rec.external_id === 'string' && isValidObjectId(rec.external_id)
          ? rec.external_id
          : undefined);
      if (typeof ext === 'string' && isValidObjectId(ext)) {
        return ext;
      }
      for (const v of Object.values(rec)) {
        const hit = this.findMetadataUserId(v);
        if (hit) return hit;
      }
    }
    if (Array.isArray(value)) {
      for (const v of value) {
        const hit = this.findMetadataUserId(v);
        if (hit) return hit;
      }
    }
    return null;
  }

  private shouldGrantPremium(eventType: string, body: Record<string, unknown>) {
    if (eventType === 'order.paid') return true;
    if (eventType === 'checkout.updated') {
      const data = body.data as Record<string, unknown> | undefined;
      const status = data?.status;
      return status === 'succeeded' || status === 'confirmed';
    }
    return false;
  }

  private normalizeStandardWebhookHeaders(
    headers: Record<string, string | string[] | undefined>,
  ): Record<string, string> {
    const out: Record<string, string> = {};
    for (const [key, val] of Object.entries(headers)) {
      if (val === undefined) continue;
      const lower = key.toLowerCase();
      if (lower === 'webhook-signature' && Array.isArray(val)) {
        out[lower] = val.join(' ');
      } else {
        const s = Array.isArray(val) ? val[0] : val;
        if (typeof s === 'string' && s.length > 0) {
          out[lower] = s;
        }
      }
    }
    return out;
  }

  private normalizePolarWebhookSecretFromEnv(raw: string): string {
    let s = raw
      .replace(/^\uFEFF/, '')
      .trim()
      .replace(/\r|\n/g, '');
    if (
      (s.startsWith('"') && s.endsWith('"')) ||
      (s.startsWith("'") && s.endsWith("'"))
    ) {
      s = s.slice(1, -1).trim();
    }
    return s;
  }

  /**
   * Verifies Standard Webhooks (Polar): grants Premium on successful checkout,
   * and sets Free on `subscription.revoked` when the payload maps to a user id.
   *
   * Polar's dashboard secret is plaintext; `@polar-sh/sdk/webhooks` `validateEvent`
   * encodes it the way Polar signs — do not pass it straight into `standardwebhooks.Webhook`.
   */
  async handlePolarWebhook(
    rawBody: Buffer,
    headers: Record<string, string | string[] | undefined>,
  ): Promise<void> {
    const rawSecret = this.configService.get<string>('POLAR_WEBHOOK_SECRET');
    if (!rawSecret) {
      throw new UnauthorizedException('POLAR_WEBHOOK_SECRET is not set.');
    }

    const secret = this.normalizePolarWebhookSecretFromEnv(rawSecret);
    const flatHeaders = this.normalizeStandardWebhookHeaders(headers);

    let event: { type: string; data?: unknown };
    try {
      event = validateEvent(rawBody, flatHeaders, secret) as {
        type: string;
        data?: unknown;
      };
    } catch (e) {
      if (e instanceof WebhookVerificationError) {
        throw new UnauthorizedException(e.message);
      }
      return;
    }

    const type = event.type || '';
    const body = event as Record<string, unknown>;
    const userId = this.findMetadataUserId(event.data ?? body);

    if (this.shouldGrantPremium(type, body)) {
      if (userId) {
        await this.usersService.setBillingPlan(userId, 'premium');
      }
      return;
    }

    if (type === 'subscription.revoked') {
      if (userId) {
        await this.usersService.setBillingPlan(userId, 'free');
      }
      return;
    }
  }
}
