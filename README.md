# ComputeForge — Stripe API Automation Framework

[![Playwright Tests](https://github.com/vmihalache/your-repo/actions/workflows/playwright.yml/badge.svg)](https://github.com/vmihalache/your-repo/actions/workflows/playwright.yml)
[![Node.js version](https://img.shields.io/badge/node-%3E%3D24.0.7-brightgreen)](https://nodejs.org/)
[![Playwright](https://img.shields.io/badge/playwright-latest-blue?logo=playwright)](https://playwright.dev/)
[![Stripe](https://img.shields.io/badge/stripe-SDK-purple?logo=stripe)](https://stripe.com/)

API automation framework for a fictional cloud processing platform — ComputeForge — built on top of the Stripe billing API.

This project validates subscription catalog management flows including plan provisioning, pricing attachment, and response validation using a custom facade architecture, factory pattern, singleton client, and response validator.

## Business Context

ComputeForge manages three subscription tiers for cloud workloads:

| Plan | Target | Billing Model |
|------|--------|--------------|
| Starter Plan | Individual users, small workloads | Flat rate, monthly |
| Professional Plan | Teams, volume based usage | Volume tiered, monthly |
| Enterprise Plan | Large scale workloads | Graduated tiered, monthly |

## Architecture
```
┌─────────────────┐
│   Spec Layer    │──► Test orchestration and assertions
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  CatalogService │──► Facade — orchestrates business operations
│    (Facade)     │    provisionStarterPlan()
└────────┬────────┘    provisionProfessionalPlan()
         │             provisionEnterprisePlan()
         ▼
┌────────────────────────────────┐
│  Product Factory  Price Factory │──► Build request payloads
│  (per plan body)  (per plan     │    No shared state
│                    price body)  │    Fresh instance per call
└────────────────┬───────────────┘
                 │
                 ▼
┌─────────────────┐
│ StripeApiClient │──► Singleton — one instance per run
│   (Singleton)   │    Wraps Stripe SDK
└────────┬────────┘    Initialized with API key from .env
         │
         ▼
┌─────────────────┐
│   Stripe API    │──► Products, Prices endpoints
└─────────────────┘
         │
         ▼
┌─────────────────┐
│ProductValidator │──► Compares factory payload against
│                 │    Stripe response
└─────────────────┘
```

## Project Structure
```
/ComputeForge/
├── src/
│   └── api/
│       ├── StripeApiClient.ts        # Singleton client wrapping Stripe SDK
│       ├── StripeCatalogService.ts   # Facade — business operation orchestrator
│       ├── StripeProductFactory.ts   # Product request payload factory
│       ├── StripePriceFactory.ts     # Price request payload factory
│       └── StripeProductValidator.ts # Response validator
├── src/
│   └── shared-types/
│       └── sharedTypes.ts            # Shared TypeScript types
├── tests/
│   └── stripeAPI.spec.ts             # Test specs
├── Cases/
│   ├── businessCase.md               # Business context and lifecycle rules
│   ├── useCases.md                   # Use case definitions
│   └── testCases.md                  # Test case inventory
├── .env                              # API keys (not committed)
├── .gitignore
├── playwright.config.ts
└── package.json
```

## Design Patterns

**Singleton** — `StripeApiClient` is instantiated once per test run. The Stripe SDK instance is initialized with the API key from environment variables and reused across all tests.

**Facade** — `CatalogService` exposes high level business operations. The spec never calls the Stripe SDK directly — it only calls the facade.

**Factory** — `StripeProductFactory` and `StripePriceFactory` produce fresh request payload instances per call. Price factory accepts the product ID at construction time to avoid shared state and race conditions across parallel workers.

**Composition** — `CatalogService` composes `Product` and `Price` collaborators via constructor injection rather than inheritance.

## Prerequisites

- Node.js v20.0.0 or higher
- Stripe test API key
- Install dependencies:
```bash
npm install
npx playwright install
```

## Configuration

Create a `.env` file in the root:
```
URL=https://api.stripe.com/v1/products
HEADERS=your_stripe_test_key_here
```

## Running Tests

Run all tests:
```bash
npx playwright test
```

Run a specific file:
```bash
npx playwright test tests/stripeAPI.spec.ts
```

## Test Coverage

| Use Case | Status |
|----------|--------|
| Provision Starter Plan | ✅ Implemented |
| Provision Professional Plan | ✅ Implemented |
| Provision Enterprise Plan | ✅ Implemented |
| Archive product | 🔲 Pending |
| Retrieve catalog | 🔲 Pending |
| Pricing evolution | 🔲 Pending |
| Catalog protection rules | 🔲 Pending |

## Lifecycle Rules

- Products are never deleted, only archived
- Prices are never modified after creation
- New pricing requires a new price object
- Archived products cannot receive new prices
- Old prices remain retrievable

## Notes on AI Assistance

This project was built with AI assistance for architectural guidance, debugging, and design pattern decisions. All implementations, architectural choices, and final decisions remain with the project author.

## About

ComputeForge is a fictional cloud processing platform used as a realistic business domain for demonstrating API automation framework design. Built with TypeScript, Playwright, and the Stripe SDK.