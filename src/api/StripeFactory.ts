import { CreateProductRequest } from "../shared-types/sharedTypes"

class BasicProduct implements CreateProductRequest {
    name = ""
    active? : boolean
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
    marketing_features?: []
    package_dimensions? : {
    height: number
    length: number
    weight: number
    width: number
  }
    shippable?: boolean
    statement_descriptor?: string
    unit_label? : string
}

class SuccesfullBasicRequestWithMandatoryFields extends BasicProduct {
    constructor() {
        super()
        this.name = 'ProductB'
        this.description = 'This is a product with a basic field'
    }
}

class SuccesfullRequestWithAllBasicFields extends BasicProduct {
    constructor() {
        super()
        this.name = 'ProductC'
        this.description = 'This is a product with all basic fields'
        this.images = ['https://example.com/image1.jpg', 'https://example.com/image2.jpg']
        this.metadata = { key1: 'value1', key2: 'value2' }
        this.default_price_data = {
            currency: 'usd',
            unit_amount: 200,
            recurring: {
                interval: 'month',
                interval_count: 1
            }
        }
        this.package_dimensions = {
            height: 10,
            length: 20,
            weight: 5,
            width: 15
        }
        this.shippable = true
        this.statement_descriptor = 'Example Product'
        this.unit_label = 'unit'
    }
}

class FailedRequest extends BasicProduct  {
    constructor() {
        super()
         this.description = 'This is a product without a name'
    }
}

export const succesfullBasicProoduct: CreateProductRequest= new SuccesfullBasicRequestWithMandatoryFields()
export const succesfullProductWithAllBasicFields: CreateProductRequest = new SuccesfullRequestWithAllBasicFields()
export const failedProduct: CreateProductRequest = new FailedRequest()