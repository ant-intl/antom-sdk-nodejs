/* Generated operation-scoped models for priceinquirelist. */
import type { Amount, RecurringSettings, Tier } from '../share.js';

/** Wire-format Price; property names match the API JSON. */
export interface Price {
    "active": boolean;
    "createdAt": string;
    "deactivatedAt"?: string;
    "defaultPrice"?: boolean;
    "includedQuantity"?: number;
    "metadata"?: string;
    "meterId"?: string;
    "name"?: string;
    "priceId": string;
    "pricingModel": string;
    "productId": string;
    "recurring"?: RecurringSettings;
    "tiers"?: Array<Tier>;
    "tiersMode"?: string;
    "unitAmount"?: Amount;
    "unitLabel"?: string;
    "updatedAt"?: string;
    "usageType"?: string;
}
