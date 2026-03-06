import { test as base } from '@playwright/test';
import { StripeApiClient } from '../src/api/StripeApiClient';
import { succesfullBasicProoduct} from '../src/api/StripeFactory';
import {ProductValidator} from '../src/api/StripeProductValidator';

type stripeFixture = {
    stripeClient: StripeApiClient
}

export const test = base.extend<stripeFixture>({
  stripeClient: async ({}, use) => {
    const stripeInstance = StripeApiClient.getInstance(); 
    await use(stripeInstance);
  }
})


test.describe('Subscription Catalog Management', () => {

test.describe('Product Creation', () => {

test('should create a basic subscription product', async ({ stripeClient }) => {     
    const response = await stripeClient.createProduct(succesfullBasicProoduct)
    console.log(response)
    const validator = new ProductValidator()
    validator.validateProductResponse(succesfullBasicProoduct, response)
});

// test('should create an extended subscription product', async ({ stripeClient }) => {     
//     const response = await stripeClient.createProduct(succesfullProductWithAllBasicFields)
//     console.log(response)
// });
// test('should create product with metadata', async ({ stripeClient }) => {});


// });

// test.describe('Pricing Management', () => {

// test('should add monthly price to product', async ({ stripeClient }) => {});

// test('should add yearly price to product', async ({ stripeClient }) => {});

// test('should associate price with correct product', async ({ stripeClient }) => {});


// });

// test.describe('Catalog Retrieval', () => {

// test('should retrieve existing product', async ({ stripeClient }) => {});

// test('should retrieve prices for product', async ({ stripeClient }) => {});

// });

// test.describe('Product Lifecycle', () => {

// test('should archive a product', async ({ stripeClient }) => {});

// test('archived product should remain retrievable', async ({ stripeClient }) => {});


// });

// test.describe('Pricing Evolution', () => {

// test('should create new pricing version', async ({ stripeClient }) => {});

// test('should preserve previous prices', async ({ stripeClient } ) => {});

// });

// test.describe('Catalog Protection Rules', () => {

// test('should not allow price creation for archived product', async ({ stripeClient }) => {});

// test('should reject invalid pricing data', async ({ stripeClient }) => {});

});
});


