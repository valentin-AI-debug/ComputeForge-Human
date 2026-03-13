import { CreateProductRequest } from "../shared-types/sharedTypes"

class BasicProduct implements CreateProductRequest {
    name = ""
    description? : string
    images?: string[] 
    metadata? : Record<string, string>
    default_price_data?: {
    currency : string
    unit_amount : number
    recurring?: {
      interval: "day" | "week" | "month" | "year"
      interval_count?: number
    }   
}
    marketing_features?: { name: string }[]
    package_dimensions? : {
    height: number
    length: number
    weight: number
    width: number
  }
    shippable?: boolean
    statement_descriptor?: string
    unit_label? : string
    url: string
}

class ProvisionStarterPlanBody extends BasicProduct {
    constructor() {
        super()
         this.description = "Starter AI Product Description",
         this.marketing_features = [
               {"name": "feature : Basic AI capabilities"},
               {"name": "benefits: Access to basic AI tools, Community support"}
            ],
            this.url = "https://example.com/starter-product"
    }
}

class ProvisionProfessionalPlanBody extends BasicProduct {
    constructor() {
        super()
         this.description = "Professional AI Product Description",
         this.marketing_features = [
  {"name":  "feature:Advanced AI capabilities",},
  {"name" : "benefits:Access to advanced AI tools, Priority support"}
 ],
   this.name = "Professional AI Product",
   this.url = "https://example.com/professional-product"
    }
}
class ProvisionEnterprisePlanBody extends BasicProduct {
    constructor() {
        super()
        this.description = "Enterprise AI Product Description",
        this.marketing_features = 
        [
          {name: "feature :Enterprise AI capabilities"},
          {name: "benefits :Access to enterprise AI tools, Dedicated support"}
        ],
        this.name = "Enterprise AI Product",
        this.url = "https://example.com/enterprise-product"
    }
}

class FailedRequest extends BasicProduct  {
    constructor() {
        super()
         this.description = 'This is a product without a name'
    }
}

export const provisionStarterPlanBody: CreateProductRequest= new ProvisionStarterPlanBody()
export const provisionProfessionalPlanBody: CreateProductRequest = new ProvisionProfessionalPlanBody()
export const provisionEnterprisePlanBody: CreateProductRequest = new ProvisionEnterprisePlanBody()
export const failedProduct: CreateProductRequest = new FailedRequest()