
export type CreatePriceRequest = {
  name?: string
  billing_scheme: string
  currency: string
  product: string
  recurring?: {
    interval: "day" | "week" | "month" | "year"
    interval_count?: number
    trial_period_days?: number | null
    usage_type?: string
  }
  tax_behavior?: string
  tiers_mode?: string
  unit_amount?: number
}

type  extendenRequestFields = {
  marketing_features? : { name: string }[]
  package_dimensions? : {
    height: number,
    length: number,
    weight: number,
    width: number
  }
  shippable? : boolean
  statement_descriptor?: string
  unit_label?: string
  url: string
}
export type CreateBasicProductRequest = {
  name: string
  active?: boolean
  description?: string
  images?: string[]
  metadata?: Record<string, string>
  default_price_data?: {
    currency: string
    unit_amount: number
    recurring?: {
      interval:"day" | "week" | "month" | "year"
      interval_count?: number
    }   
  }
}
export type CreateProductRequest = CreateBasicProductRequest & Partial<extendenRequestFields>