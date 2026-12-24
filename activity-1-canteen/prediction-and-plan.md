# Activity 1 — Campus Canteen Order Calculator

Name: Kier D. Villacura  
Section: FNHX1  
Work arrangement: Individual

## Predictions

| Item | Result | Reason |
|---|---|---|
| A | `"23"`, then `5` | Adding a string joins the values. Number("2") converts the text to a number, so the second line adds 2 and 3. |
| B | `1` | push(2) adds one item. const prevents replacing the array binding, but does not prevent changing its contents. |
| C | `A` | 100 is equal to 100, so the >= condition is true. |
| D | `3` | The loop adds 0, then 1, then 2. At i = 3 the condition is false, so the loop stops. |
| E | `undefined` is logged last. | The valid indices are 0, 1, and 2. Change the condition to `i < prices.length` so index 3 is never accessed. |

## Short plan

- const: menu, quantities, customer, raw inputs, individual line totals, discount, total and receipt. Their variable bindings do not need to be reassigned. Array and object contents may change.
- let: rate, subtotal and the loop index i. They are reassigned during category selection or calculation.
- Input: ask for name, category, and rice, chicken and juice quantities.
- Validation: stop on Cancel; reject blank names and invalid quantities. Trim strings before accepting them and convert valid quantity text to a number.
- Calculation: use switch to choose a discount, then multiply each price by its quantity and add the results.
- Output: if nothing is ordered, show the no-items message; otherwise display the formatted receipt in the console and alert.

### Predicted receipt for a student ordering 2, 1, 3

| Item | Calculation | Amount (PHP) |
|---|---|---:|
| Rice meal | 50 × 2 | 100.00 |
| Chicken meal | 80 × 1 | 80.00 |
| Juice | 20 × 3 | 60.00 |
| Subtotal | 100 + 80 + 60 | 240.00 |
| Student discount | 240 × 0.10 | 24.00 |
| Total | 240 − 24 | 216.00 |
