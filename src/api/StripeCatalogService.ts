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
        })).id
       const startedPriceBody = createPrice(ProvisionStarterPlanPrice, this.starterProduct.id)
    this.price.createAPrice(startedPriceBody)
    }

    async provisionProfessionalPlan(): Promise<void> {
       const professionalProductBody = this.product.createProduct(ProvisionProfessionalPlanBody)
       this.professionalProduct.id =  (await this.product.createProduct(professionalProductBody)).id
       const professionalPriceBody = createPrice(ProvisionProfessionalPlanPrice, this.professionalProduct.id) 
      this.price.createAPrice(professionalPriceBody)
}

    async provisionEnterprisePlan(): Promise<void> {
        this.enterpriseProduct.id = (await this.product.createProduct({
  })).id
       const enterprisePriceBody = createPrice(ProvisionEnterprisePlanPrice, this.enterpriseProduct.id)
        this.price.createAPrice(enterprisePriceBody)
    }
    archiveProduct(productId: string): void {
        this.product.stripeClient.products.update(productId, {active: false})
    }
}

