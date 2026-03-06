import 'dotenv/config'
import Stripe from 'stripe'
const stripe = new Stripe(process.env.HEADERS || "")

export class StripeApiClient {
  private static instance: StripeApiClient | null = null
  stripe : typeof stripe
  private constructor(stripeString: typeof stripe) {
  this.stripe  = stripeString
  }

  async createProduct(productData: Stripe.ProductCreateParams) {
    const response = await this.stripe.products.create(productData)
    return response
  }

  public static getInstance(): StripeApiClient {
    if (this.instance === null) {
      this.instance = new StripeApiClient(stripe );
    }
    return this.instance;
  }
}




