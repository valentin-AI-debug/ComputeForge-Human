import { Stripe } from "stripe"
import { StripeApiClient } from "./StripeApiClient"
import { ProvisionEnterprisePlanPrice, ProvisionStarterPlanPrice, ProvisionProfessionalPlanPrice, createPrice } from "./StripePriceFactory";
import { ProvisionEnterprisePlanBody, ProvisionProfessionalPlanBody, ProvisionStarterPlanBody, createProduct } from "./StripeProductFactory";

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


export class CatalogService {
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

    async provisionStarterPlan(): Promise<Stripe.Product> {
       const starterProductBody = createProduct(ProvisionStarterPlanBody)
       const createdProduct = await this.product.createProduct(starterProductBody)
       this.starterProduct.id = createdProduct.id
       const startedPriceBody = createPrice(ProvisionStarterPlanPrice, this.starterProduct.id)
       await this.price.createAPrice(startedPriceBody)
       return createdProduct
    }

    async provisionProfessionalPlan(): Promise<{createdProduct: Stripe.Product, productBody: any}> {
       const professionalProductBody = createProduct(ProvisionProfessionalPlanBody)
       const createdProduct = await this.product.createProduct(professionalProductBody)
       this.professionalProduct.id = createdProduct.id
       const professionalPriceBody = createPrice(ProvisionProfessionalPlanPrice, this.professionalProduct.id) 
       await this.price.createAPrice(professionalPriceBody)
       return {createdProduct: createdProduct, productBody: professionalProductBody}
}

    async provisionEnterprisePlan(): Promise<{createdProduct: Stripe.Product, productBody: any}> {
        const enterpriseProductBody = createProduct(ProvisionEnterprisePlanBody)
        const createdProduct = await this.product.createProduct(enterpriseProductBody)
        this.enterpriseProduct.id = createdProduct.id
        const enterprisePriceBody = createPrice(ProvisionEnterprisePlanPrice, this.enterpriseProduct.id)
        await this.price.createAPrice(enterprisePriceBody)
        return {createdProduct: createdProduct, productBody: enterpriseProductBody}
    }
    archiveProduct(productId: string): void {
        this.product.stripeClient.products.update(productId, {active: false})
    }
}

