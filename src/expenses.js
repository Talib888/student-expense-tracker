const CATEGORIES = ['food', 'transport', 'study', 'health', 'other'];

/** Check an expense object. Returns { valid, errors }. */
function validateExpense(expense) {
  if (expense === null || typeof expense !== 'object') {
    return { valid: false, errors: ['Expense must be an object'] };
  }
  const errors = [];
  if (typeof expense.title !== 'string' || expense.title.trim() === '') {
    errors.push('Title is required');
  }
  if (typeof expense.amount !== 'number' || !Number.isFinite(expense.amount) || expense.amount <= 0) {
    errors.push('Amount must be a positive number');
  }
  if (!CATEGORIES.includes(expense.category)) {
    errors.push('Invalid category');
  }
  return { valid: errors.length === 0, errors };
}

/** Return a NEW list with the expense added (does not change the old list). */
function addExpense(list, expense) {
  const result = validateExpense(expense);
  if (!result.valid) {
    throw new Error(result.errors.join(', '));
  }
  const id = list.length === 0 ? 1 : Math.max(...list.map((item) => item.id)) + 1;
  return [...list, { id, title: expense.title.trim(), amount: expense.amount, category: expense.category }];
}

/** Return a NEW list without the expense that has this id. */
function removeExpense(list, id) {
  return list.filter((item) => item.id !== id);
}

/** Total of all amounts, rounded to 2 decimals (refactored version, see REFACTOR.md). */
function calculateTotal(list) {
  if (!Array.isArray(list)) {
    throw new TypeError('list must be an array');
  }
  const total = list.reduce((sum, item) => sum + item.amount, 0);
  return Math.round(total * 100) / 100;
}

/** Only the expenses of one category. */
function filterByCategory(list, category) {
  if (!CATEGORIES.includes(category)) {
    throw new Error('Invalid category');
  }
  return list.filter((item) => item.category === category);
}

/** Totals per category, e.g. { food: 500, study: 1200 }. */
function getCategorySummary(list) {
  const summary = {};
  for (const item of list) {
    summary[item.category] = Math.round(((summary[item.category] || 0) + item.amount) * 100) / 100;
  }
  return summary;
}

/** 1500 -> "Rs. 1,500.00" */
function formatCurrency(amount) {
  if (typeof amount !== 'number' || !Number.isFinite(amount)) {
    throw new TypeError('amount must be a finite number');
  }
  return 'Rs. ' + amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

module.exports = {
  CATEGORIES,
  validateExpense,
  addExpense,
  removeExpense,
  calculateTotal,
  filterByCategory,
  getCategorySummary,
  formatCurrency,
};
