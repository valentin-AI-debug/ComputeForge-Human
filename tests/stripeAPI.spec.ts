import { test as base } from '@playwright/test';
import {ProductValidator} from '../src/api/StripeProductValidator';
import { CatalogService } from '../src/api/StripeCatalogService';

type stripeFixture = {
    catalogService: CatalogService
}

export const test = base.extend<stripeFixture>({
  catalogService: async ({}, use) => {
    await use(new CatalogService());
  }
})


test.describe('Subscription Catalog Management', () => {

test.describe('Product Creation', () => {

test('should create a basic subscription product', async ({ catalogService  }) => {     
    const response = await catalogService.provisionStarterPlan()
    console.log(response)
    const validator = new ProductValidator()
    validator.validateProductResponse(response.productBody, response.createdProduct)
});
test('should create a professional subscription product', async ({ catalogService  }) => {     
    const response = await catalogService.provisionProfessionalPlan()
    console.log(response)
    const validator = new ProductValidator()
    validator.validateProductResponse(response.productBody, response.createdProduct)
});
test('should create a enterprise subscription product', async ({ catalogService  }) => {     
    const response = await catalogService.provisionEnterprisePlan()
    console.log(response)
    const validator = new ProductValidator()
    validator.validateProductResponse(response.productBody, response.createdProduct)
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


