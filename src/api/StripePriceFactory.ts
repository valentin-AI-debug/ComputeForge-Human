import { CreatePriceRequest } from "../shared-types/sharedTypes"

export class BasicPrice implements CreatePriceRequest {
  "name": string
  "object": Record<string, string>
  "active": boolean
  "billing_scheme": string
  "currency": string
  "custom_unit_amount": null
  "product": any
  "recurring": {
    "interval": "day" | "week" | "month" | "year"
    "interval_count": number
    "trial_period_days": null,
    "usage_type": string
  }
  "tax_behavior": string
  "tiers_mode": string
  "transform_quantity": null
  "type": string
  "unit_amount": number
  "unit_amount_decimal": number
}
export class ProvisionStarterPlanPrice extends BasicPrice {
  constructor(productId: string) {
    super()
  this.product = productId
  this.name = "Starter Plan Price",
  this.billing_scheme =  "tiered",
  this.currency = "usd",
  this.recurring = {
    "interval": "month",
    "interval_count": 1,
    "trial_period_days": null,
    "usage_type": "licensed"
  },
  this.tiers_mode = "volume"
    }
}
export class ProvisionProfessionalPlanPrice extends BasicPrice {
  constructor(productId: string) {
    super()
    this.product = productId
  this.name = "Professional Plan Price",
  this.billing_scheme = "tiered",
  this.currency = "usd",
  this.recurring = {
    "interval": "month",
    "interval_count": 1,
    "trial_period_days": null,
    "usage_type": "licensed"
  },
  this.tiers_mode = "volume"
}
}
export class ProvisionEnterprisePlanPrice extends BasicPrice {
  constructor(productId: string) {      
    super()
    this.product = productId
  this.name = "Enterprise Plan Price",
  this.billing_scheme = "tiered",
  this.currency = "usd",
  this.recurring = {
    "interval": "month",
    "interval_count": 1,
    "trial_period_days": null,
    "usage_type": "licensed"
  },
  this.tiers_mode = "graduated"
}
}
export const createPrice = (priceLiteral: typeof ProvisionStarterPlanPrice | typeof ProvisionProfessionalPlanPrice | typeof ProvisionEnterprisePlanPrice, priceId: string) => {
    return new priceLiteral(priceId)
}