# ComputeForge — Business Case

**Company:** ComputeForge  
**Scope:** Cloud Processing Platform  

## Overview
A subscription catalog for a cloud processing platform using Stripe APIs. 
The catalog manages three subscription tiers with distinct pricing models, 
marketing features, and lifecycle rules.

## Products

| Plan | Target |
|------|--------|
| Starter Plan | Small workloads, individual users |
| Professional Plan | Team workloads, volume based usage |
| Enterprise Plan | Large scale workloads, graduated pricing |

## Pricing

| Plan | Billing Model |
|------|--------------|
| Starter | Flat rate, monthly, per unit |
| Professional | Volume tiered, monthly |
| Enterprise | Graduated tiered, monthly |

## Lifecycle Rules

- Products are never deleted, only archived
- Prices are never modified after creation
- New pricing requires creating a new price object
- Archived products cannot receive new prices
- Old prices remain retrievable

## Implementation Status

- Product provisioning — implemented and tested
- Price creation and attachment — implemented and tested
- Lifecycle rules — defined, implementation pending