# Retail Data Management & Customer Analytics
Author: Srishti Bhardwaj

## Objective
Model a fashion retailer using MongoDB. Synthetic November 2026 data: 20 customers, 9 products, 60 orders. No real customer information.

## Data model
Customers (1) → (many) Orders (many) ← (1) Products. References avoid repeated master data.

## Data dictionary
| Collection | Fields and types |
|---|---|
| Customers | customer_id integer unique; city string |
| Products | product_id integer unique; category string; price positive integer INR |
| Orders | order_id integer unique; customer_id and product_id integer references; quantity positive integer; date ISO string; status Delivered or Cancelled |

## Cleaning
64 raw records to 60: normalize quantity string and status spelling; remove duplicate, invalid customer reference, negative quantity and missing date. All cleaned IDs unique and references valid.

## Execution
Run `mongosh "$MONGODB_URI" --file queries.js` in this directory. Uses a dedicated database and replaces its collections. Queries filter/project/sort delivered orders, count cancellations, and join products to calculate category revenue.

## Results
12 cancelled orders. Delivered revenue by category (INR): {
  "Tops": 38700,
  "Jeans": 31400,
  "Shoes": 24000
}. See expected_results.json for top five orders. Results independently calculated in JavaScript; MongoDB execution not yet verified.

## Limitations
Synthetic data, one product per order, no discounts or returns.

AI disclosure: ChatGPT assisted with dataset generation, code and documentation.