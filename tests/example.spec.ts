import { test as base } from '@playwright/test';
import { StripeApiClient } from '../src/api/StripeApiClient';

type stripeFixture = {
    stripeClient: StripeApiClient
}

export const test = base.extend<stripeFixture>({
  stripeClient: async ({request}, use) => {
    const stripeInstance = StripeApiClient.getInstance(request); 
    await use(stripeInstance);
  }
})


test.describe('Subscription Catalog Management', () => {

test.describe('Product Creation', () => {

test('should create a basic subscription product', async ({ stripeClient }) => {     
    stripeClient.createProduct(productData)
});

test('should create an extended subscription product', async ({ stripeClient }) => {     
    stripeClient.createProduct({})
});
test('should create product with metadata', async ({ stripeClient }) => {});


});

test.describe('Pricing Management', () => {

test('should add monthly price to product', async () => {});

test('should add yearly price to product', async () => {});

test('should associate price with correct product', async () => {});


});

test.describe('Catalog Retrieval', () => {

test('should retrieve existing product', async () => {});

test('should retrieve prices for product', async () => {});

});

test.describe('Product Lifecycle', () => {

test('should archive a product', async () => {});

test('archived product should remain retrievable', async () => {});


});

test.describe('Pricing Evolution', () => {

test('should create new pricing version', async () => {});

test('should preserve previous prices', async () => {});

});

test.describe('Catalog Protection Rules', () => {

test('should not allow price creation for archived product', async () => {});

test('should reject invalid pricing data', async () => {});

});

});


