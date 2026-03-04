import { APIRequestContext } from "@playwright/test";
import 'dotenv/config'

export class StripeApiClient {
  private static instance: StripeApiClient | null
  requestContext : APIRequestContext

  private constructor(stripeString: APIRequestContext) {
    this.requestContext  = stripeString
  }
  createProduct(productData: CreateProductRequest) {
    return this.requestContext.post(process.env.URL!, {
        headers: {
            "Authorization": `Bearer ${process.env.HEADERS}`
        },
        data: productData
    })
  }
  public static getInstance(requestContext : APIRequestContext): StripeApiClient {
    if (this.instance === null) {
      this.instance = new StripeApiClient(requestContext );
    }
    return this.instance;
  }
}




