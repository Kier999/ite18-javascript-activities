# Test record — Campus Canteen Order Calculator

Executed script.js using Node.js v24.24.0 with simulated prompt, alert, and console methods. Each row is the actual observed output, checked against the required behavior. Browser screenshots must be captured separately; this is not a browser screenshot test.

| Case ID | Actual result | Pass/fail | Correction made |
|---|---|---|---|
| T1 | Customer: MIKA; Category: student; Subtotal: PHP 240.00; Discount (10%): PHP 24.00; Total: PHP 216.00 | PASS | None |
| T2 | Customer: MIKA; Category: staff; Subtotal: PHP 150.00; Discount (5%): PHP 7.50; Total: PHP 142.50 | PASS | None |
| T3 | Customer: MIKA; Category: guest; Subtotal: PHP 90.00; Discount (0%): PHP 0.00; Total: PHP 90.00 | PASS | None |
| T4 | Customer: MIKA; Category: guest; Subtotal: PHP 50.00; Discount (0%): PHP 0.00; Total: PHP 50.00 | PASS | None |
| T5 | Customer: MIKA; Category: student; Subtotal: PHP 50.00; Discount (10%): PHP 5.00; Total: PHP 45.00 | PASS | None |
| T6 | No items ordered. (5 prompt(s); no receipt) | PASS | None |
| T7 | Customer: MIKA; Category: guest; Subtotal: PHP 1500.00; Discount (0%): PHP 0.00; Total: PHP 1500.00 | PASS | None |
| T8 | Error: Quantity must be a whole number from 0 to 10. (3 prompt(s); no receipt) | PASS | None |
| T9 | Error: Quantity cannot be blank. (3 prompt(s); no receipt) | PASS | None |
| T10a (-1) | Error: Quantity must be a whole number from 0 to 10. (3 prompt(s); no receipt) | PASS | None |
| T10b (1.5) | Error: Quantity must be a whole number from 0 to 10. (3 prompt(s); no receipt) | PASS | None |
| T10c (11) | Error: Quantity must be a whole number from 0 to 10. (3 prompt(s); no receipt) | PASS | None |
| T11a (name) | Order cancelled. (1 prompt(s); no receipt) | PASS | None |
| T11b (category) | Order cancelled. (2 prompt(s); no receipt) | PASS | None |
| T11c (quantity) | Order cancelled. (3 prompt(s); no receipt) | PASS | None |
| T12 | Error: Customer name cannot be blank. (1 prompt(s); no receipt) | PASS | None |
| T13 | Customer: MIKA; Category: guest; Subtotal: PHP 50.00; Discount (0%): PHP 0.00; Total: PHP 50.00 | PASS | None |
| T14 | Error: Quantity must be a whole number from 0 to 10. (3 prompt(s); no receipt) | PASS | None |
| Extra 1 | Customer: MIKA; Category: staff; Subtotal: PHP 70.00; Discount (5%): PHP 3.50; Total: PHP 66.50 | PASS | None |
| Extra 2 | Order cancelled. (4 prompt(s); no receipt) | PASS | None |
| Extra 3 | Order cancelled. (5 prompt(s); no receipt) | PASS | None |

Result: 21/21 passed. T10 and T11 include three subcases each; the extra cases check spaces and later cancellation.
