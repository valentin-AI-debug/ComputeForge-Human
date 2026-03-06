import Stripe from "stripe";
import { CreateProductRequest } from "../shared-types/sharedTypes"
export class ProductValidator {
    constructor () {}
    validateProductResponse(productData: CreateProductRequest, response: Stripe.Product) {
       for (const [key, value] of Object.entries(productData)) {
            if (value === undefined) continue
                if (response.hasOwnProperty(key) && response[key as keyof Stripe.Product] === value) {
                    console.log(`Field ${key} is present in the response.`)
                }
                else {
              throw new Error(`Response is missing expected property: ${key} with value: ${value}`);
            }
        }
    }
}