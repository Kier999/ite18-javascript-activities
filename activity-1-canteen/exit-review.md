# Individual exit review (Activity 1)

Practice explaining these in your own words.

1. **Why check and convert quantities?** prompt returns text or null. Blank text can convert to 0 and bad text to NaN, so check Cancel and blank text first, then convert and validate the number before arithmetic.
2. **Why const and let?** menu is const because the array binding is never replaced. subtotal is let because it increases whenever another line total is added.
3. **What is the last valid loop index?** 2. There are three menu items at indices 0, 1, 2; i < menu.length is false at 3.
4. **What happens for staff?** switch assigns rate = 0.05, then break exits the switch, preventing fall-through. A subtotal of PHP 150 receives PHP 7.50 off.
5. **What happens after Cancel?** raw === null is detected, the program shows "Order cancelled." in the alert and console, then return exits runOrder before any further questions or receipt.
