# Guest Product Cart and Checkout Test Plan

## Application Overview

Test the storefront as an unauthenticated visitor using a clean browser state. Visitors can browse products and add items to a session cart. The cart exposes item quantity, prices, totals, and checkout entry points. Attempting checkout through either the mini-cart or the full cart currently redirects the visitor to the Login page, which contains Email and Password fields. No order should be created before authentication and completion of checkout.

## Test Scenarios

### 1. Guest cart and checkout @smoke

**Seed:** `tests/seed.spec.ts`

#### 1.1. Add one product to the cart as a guest

**File:** `tests/cart/guest-cart.spec.ts`

**Steps:**
  1. Start from the seed state with no authenticated user and an empty cart. Open Products and select the Dell Inspiron 3000 product priced at $800.
    - expect: The product detail page displays the selected product and its price.
    - expect: The quantity control starts at 1 and available stock is displayed.
  2. Leave quantity at 1 and select Add To Cart.
    - expect: The cart count changes from 0 to 1.
    - expect: The visitor remains on the product page and is not required to log in to add the product.
  3. Open the mini-cart.
    - expect: The mini-cart contains the selected product with quantity 1 and total $800.00.
    - expect: The mini-cart offers view cart and checkout actions.
  4. Open view cart.
    - expect: The cart page shows the same product, unit price $800.00, quantity 1, subtotal $800.00, and grand total $800.00.

#### 1.3. Update quantity from the cart

**File:** `tests/cart/guest-cart.spec.ts`

**Steps:**
  1. Start fresh as a logged-out visitor, add one Dell Inspiron 3000 to the cart, and open the cart page.
    - expect: The cart shows one unit and matching subtotal and grand total.
  2. Increase the cart quantity by one using the cart quantity control.
    - expect: The quantity updates to 2.
    - expect: The line subtotal and grand total update to twice the unit price without adding an unintended second product row.
  3. Decrease the quantity by one.
    - expect: The quantity returns to 1 and the subtotal and grand total return to the unit price.

#### 1.5. Start checkout from the full cart as a guest

**File:** `tests/cart/guest-cart.spec.ts`

**Steps:**
  1. Start fresh as a logged-out visitor, add one product, open the cart page, and select Proceed to Checkout.
    - expect: The visitor is redirected to /login and sees the Login form.
    - expect: Checkout does not proceed to order submission while the visitor is unauthenticated.
  2. Return to the cart after the redirect.
    - expect: The cart still contains the selected product and its original quantity and totals.
    - expect: No order has been created.
