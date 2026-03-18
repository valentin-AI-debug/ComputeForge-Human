import { CreatePriceRequest } from "../shared-types/sharedTypes"

export class BasicPrice implements CreatePriceRequest {
  "billing_scheme": string
  "currency": string
  "product": any
  "recurring": {
    "interval": "day" | "week" | "month" | "year"
    "interval_count": number
    "trial_period_days": null | number,
    "usage_type": string
  }
  "unit_amount": number
  "tiers_mode": string
  "tiers": { up_to: number | string | null, unit_amount: number }[]
}
export class ProvisionStarterPlanPrice extends BasicPrice {
  constructor(productId: string) {
    super()
  this.product = productId
  this.billing_scheme =  "per_unit",
  this.currency = "usd",
  this.recurring = {
    "interval": "month",
    "interval_count": 1,
    "trial_period_days": 5,
    "usage_type": "licensed"
  },
  this.unit_amount = 1000
    }
}
export class ProvisionProfessionalPlanPrice extends BasicPrice {
  constructor(productId: string) {
    super()
    this.product = productId
  this.billing_scheme = "tiered",
  this.currency = "usd",
  this.recurring = {
    "interval": "month",
    "interval_count": 1,
    "trial_period_days": 10,
    "usage_type": "licensed"
  },
  this.tiers_mode  = "volume"
  this.tiers = [
    { up_to: 100, unit_amount: 10 },
    { up_to: 300, unit_amount: 8 },
    { up_to: "inf", unit_amount: 6 }
]
}
}
export class ProvisionEnterprisePlanPrice extends BasicPrice {
  constructor(productId: string) {      
    super()
    this.product = productId
  this.billing_scheme = "tiered",
  this.currency = "usd",
  this.recurring = {
    "interval": "month",
    "interval_count": 1,
    "trial_period_days": 15,
    "usage_type": "licensed"
  },
  this.tiers_mode = "graduated"
  this.tiers = [
    { up_to: 10000, unit_amount: 6 },
    { up_to: 50000, unit_amount: 4 },
    { up_to: "inf", unit_amount: 2 }
]
}
}
export const createPrice = (priceLiteral: typeof ProvisionStarterPlanPrice | typeof ProvisionProfessionalPlanPrice | typeof ProvisionEnterprisePlanPrice, priceId: string) => {
    return new priceLiteral(priceId)
}