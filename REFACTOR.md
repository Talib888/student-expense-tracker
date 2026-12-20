# AI Refactoring – `calculateTotal`

**Goal:** improve error handling, readability and accuracy of one existing function.

## Before (original version)
```js
function calculateTotal(list) {
  let total = 0;
  for (let i = 0; i < list.length; i++) {
    total = total + list[i].amount;
  }
  return total;
}
```
Problems: crashes with an unclear error if `list` is not an array, and `0.1 + 0.2` gives `0.30000000000000004`.

## After (refactored by AI)
```js
function calculateTotal(list) {
  if (!Array.isArray(list)) {
    throw new TypeError('list must be an array');
  }
  const total = list.reduce((sum, item) => sum + item.amount, 0);
  return Math.round(total * 100) / 100;
}
```
Improvements: input check (error handling), `reduce` (readability), rounding to 2 decimals (accuracy).
Tests for this are in `tests/expenses.test.js` (`calculateTotal` block).
