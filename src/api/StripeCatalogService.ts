import { Stripe } from "stripe"
import { StripeApiClient } from "./StripeApiClient"

class Product {
    stripeClient: any;
    constructor() {
        const stripeInstance = StripeApiClient.getInstance();
        this.stripeClient = stripeInstance;
    }
    createProduct(productBody: {}) : Promise<Stripe.Product> {
        return this.stripeClient.createProduct(productBody);
    }
}

class Price {
    stripeClient: any;
    constructor() {
        const stripeInstance = StripeApiClient.getInstance();
        this.stripeClient = stripeInstance;
    }
    createAPrice(priceBody: {}) : Promise<Stripe.Price> {
        return this.stripeClient.createPrice(priceBody);
    }
}


class CatalogService {
    private product : Product
    private price : Price
    private professionalProduct: {id: string}
    private starterProduct: {id: string}
    private enterpriseProduct: {id: string}
    constructor () {
        this.product = new Product()
        this.price = new Price()
        this.professionalProduct = {id: ""}
        this.enterpriseProduct = {id: ""}
        this.starterProduct = {id: ""}
    }

    async provisionStarterPlan(): Promise<void> {
       const startedPriceBody = createPrice(ProvisionStarterPlanPrice, this.starterProduct.id)
       this.starterProduct.id = (await this.product.createProduct({
            "description": "Starter AI Product Description",
            "marketing_features": [
               {"name": "feature : Basic AI capabilities"},
               {"name": "benefits: Access to basic AI tools, Community support"}
            ],
            "name": "Starter AI Product ",
            "url": "https://example.com/starter-product"
        })).id

    this.price.createAPrice(startedPriceBody)
    }

    async provisionProfessionalPlan(): Promise<void> {
       const professionalPriceBody = createPrice(ProvisionProfessionalPlanPrice, this.professionalProduct.id) 
       this.professionalProduct.id =  (await this.product.createProduct({
    "description": "Professional AI Product Description",
  "marketing_features": 
  [
  {"name":  "feature:Advanced AI capabilities",},
  {"name" : "benefits:Access to advanced AI tools, Priority support"}
 ],
   "name": "Professional AI Product",
   "url": "https://example.com/professional-product"
  })).id
      this.price.createAPrice(professionalPriceBody)
}

    async provisionEnterprisePlan(): Promise<void> {
        const enterprisePriceBody = createPrice(ProvisionEnterprisePlanPrice, this.enterpriseProduct.id)
        this.enterpriseProduct.id = (await this.product.createProduct({
    "description": "Enterprise AI Product Description",
    "marketing_features": 
    [
      {name: "feature :Enterprise AI capabilities"},
      {name: "benefits :Access to enterprise AI tools, Dedicated support"}
    ],
    "name": "Enterprise AI Product",
    "url": "https://example.com/enterprise-product"
  })).id
        this.price.createAPrice(enterprisePriceBody)
    }
    archiveProduct(productId: string): void {
        this.product.stripeClient.products.update(productId, {active: false})
    }
}
