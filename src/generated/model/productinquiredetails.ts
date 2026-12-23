/* Generated operation-scoped models for productinquiredetails. */
import type { Amount, RecurringSettings, Tier } from '../share.js';

/** Wire-format ProductDefaultPrice; property names match the API JSON. */
export interface ProductDefaultPrice {
    "active"?: boolean;
    "createdAt"?: string;
    "deactivatedAt"?: string;
    "defaultPrice"?: boolean;
    "includedQuantity"?: number;
    "metadata"?: {
        [key: string]: any | null;
    };
    "meterId"?: string;
    "name"?: string;
    "priceId"?: string;
    "pricingModel"?: string;
    "productId"?: string;
    "recurring"?: RecurringSettings;
    "tiers"?: Array<Tier>;
    "tiersMode"?: string;
    "unitAmount"?: Amount;
    "unitLabel"?: string;
    "updatedAt"?: string;
    "usageType"?: string;
}
