# ComputeForge — Use Cases

## System Context

Our fictional company manages subscription plans for a cloud platform.

- Product = subscription plan
- Price = billing option
- Products evolve over time
- Prices are immutable once created
- Products are archived, not deleted

## Use Cases

### UC1 — Create Subscription Plan ✅ Implemented
Platform creates a new sellable plan with marketing features and pricing.
Plans: Starter Plan, Professional Plan, Enterprise Plan

### UC2 — Add Billing Option To Plan ✅ Implemented
Attach pricing model to existing plan.
Current implementation: monthly billing only
Future scope: yearly, custom intervals

### UC3 — Retrieve Catalog Information 🔲 Pending
System retrieves available plans and prices.
Used by frontend or catalog services.

### UC4 — Update Plan Metadata 🔲 Pending
Business updates description or metadata without affecting pricing.

### UC5 — Archive Subscription Plan 🔲 Pending
Plan becomes unavailable for new customers.
Historical data remains retrievable.

### UC6 — Introduce New Pricing Version 🔲 Pending
Business changes cost without breaking existing subscriptions.
Old price remains active and retrievable.

### UC7 — Prevent Invalid Catalog State 🔲 Pending
System rejects logically unsafe operations.
Example: creating a price for an archived product.