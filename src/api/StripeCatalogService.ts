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
       this.starterProduct.id = (await this.product.createProduct({
            "description": "Starter AI Product Description",
            "marketing_features": [
               {"name": "feature : Basic AI capabilities"},
               {"name": "benefits: Access to basic AI tools, Community support"}
            ],
            "name": "Starter AI Product ",
            "url": "https://example.com/starter-product"
        })).id

    this.price.createAPrice({
  "object": "price",
  "active": true,
  "billing_scheme": "flat",
  "currency": "usd",
  "custom_unit_amount": null,
  "product": this.starterProduct.id,
  "recurring": {
    "interval": "month",
    "interval_count": 1,
    "trial_period_days": null,
    "usage_type": "licensed"
  },
  "tax_behavior": "unspecified",
  "tiers_mode": "volume",
  "transform_quantity": null,
  "type": "recurring",
  "unit_amount": 1000,
  "unit_amount_decimal": "1000"
        });
    }

    async provisionProfessionalPlan(): Promise<void> {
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
      this.price.createAPrice({
  "object": "price",
  "active": true,
  "billing_scheme": "tiered",
  "currency": "usd",
  "custom_unit_amount": null,
  "product": this.professionalProduct.id,
  "recurring": {
    "interval": "month",
    "interval_count": 1,
    "trial_period_days": null,
    "usage_type": "licensed"
  },
  "tax_behavior": "unspecified",
  "tiers_mode": "volume",
  "transform_quantity": null,
  "type": "recurring",
  "unit_amount": 1000,
  "unit_amount_decimal": "1000"})
    }



    async provisionEnterprisePlan(): Promise<void> {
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
        this.price.createAPrice({
  "object": "price",
  "active": true,
  "billing_scheme": "tiered",
  "currency": "usd",
  "custom_unit_amount": null,
  "product": this.enterpriseProduct.id,
  "recurring": {
    "interval": "month",
    "interval_count": 1,
    "trial_period_days": null,
    "usage_type": "licensed"
  },
  "tax_behavior": "unspecified",
  "tiers_mode": "graduated",
  "transform_quantity": null,
  "type": "recurring",
  "unit_amount": 1000,
  "unit_amount_decimal": "1000"
        })
    }
    archiveProduct(productId: string): void {
        this.product.stripeClient.products.update(productId, {active: false})
    }
}
