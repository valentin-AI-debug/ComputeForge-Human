import { Stripe } from "stripe"
import { StripeApiClient } from "./StripeApiClient"
import { ProvisionEnterprisePlanPrice, ProvisionStarterPlanPrice, ProvisionProfessionalPlanPrice, createPrice } from "./StripePriceFactory";
import { ProvisionEnterprisePlanBody, ProvisionProfessionalPlanBody, ProvisionStarterPlanBody } from "./StripeProductFactory";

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
       this.starterProduct.id = (await this.product.createProduct(ProvisionStarterPlanBody)).id
       const startedPriceBody = createPrice(ProvisionStarterPlanPrice, this.starterProduct.id)
    this.price.createAPrice(startedPriceBody)
    }

    async provisionProfessionalPlan(): Promise<void> {
       this.professionalProduct.id =  (await this.product.createProduct(ProvisionProfessionalPlanBody)).id
       const professionalPriceBody = createPrice(ProvisionProfessionalPlanPrice, this.professionalProduct.id) 
      this.price.createAPrice(professionalPriceBody)
}

    async provisionEnterprisePlan(): Promise<void> {
        this.enterpriseProduct.id = (await this.product.createProduct(ProvisionEnterprisePlanBody)).id
       const enterprisePriceBody = createPrice(ProvisionEnterprisePlanPrice, this.enterpriseProduct.id)
        this.price.createAPrice(enterprisePriceBody)
    }
    archiveProduct(productId: string): void {
        this.product.stripeClient.products.update(productId, {active: false})
    }
}

