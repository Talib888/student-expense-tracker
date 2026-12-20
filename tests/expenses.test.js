const {
  validateExpense, addExpense, removeExpense, calculateTotal,
  filterByCategory, getCategorySummary, formatCurrency,
} = require('../src/expenses');

const sample = [
  { id: 1, title: 'Lunch', amount: 250, category: 'food' },
  { id: 2, title: 'Bus', amount: 100.5, category: 'transport' },
  { id: 3, title: 'Dinner', amount: 400, category: 'food' },
];

describe('validateExpense', () => {
  test('accepts a valid expense (normal)', () => {
    expect(validateExpense({ title: 'Tea', amount: 50, category: 'food' })).toEqual({ valid: true, errors: [] });
  });
  test('rejects empty title (edge)', () => {
    expect(validateExpense({ title: '   ', amount: 50, category: 'food' }).valid).toBe(false);
  });
  test('rejects negative, zero, NaN and string amounts (invalid)', () => {
    [-5, 0, NaN, '100'].forEach((amount) => {
      expect(validateExpense({ title: 'X', amount, category: 'food' }).valid).toBe(false);
    });
  });
  test('rejects unknown category and non-objects (invalid)', () => {
    expect(validateExpense({ title: 'X', amount: 5, category: 'games' }).valid).toBe(false);
    expect(validateExpense(null).valid).toBe(false);
    expect(validateExpense('hello').valid).toBe(false);
  });
});

describe('addExpense', () => {
  test('adds to an empty list with id 1 (edge)', () => {
    const result = addExpense([], { title: ' Tea ', amount: 30, category: 'food' });
    expect(result).toEqual([{ id: 1, title: 'Tea', amount: 30, category: 'food' }]);
  });
  test('gives next id and does not change the old list (normal)', () => {
    const result = addExpense(sample, { title: 'Book', amount: 900, category: 'study' });
    expect(result).toHaveLength(4);
    expect(result[3].id).toBe(4);
    expect(sample).toHaveLength(3);
  });
  test('throws on invalid expense (invalid)', () => {
    expect(() => addExpense(sample, { title: '', amount: -1, category: 'x' })).toThrow('Title is required');
  });
});

describe('removeExpense', () => {
  test('removes the matching id (normal)', () => {
    expect(removeExpense(sample, 2).map((e) => e.id)).toEqual([1, 3]);
  });
  test('unknown id changes nothing (edge)', () => {
    expect(removeExpense(sample, 99)).toHaveLength(3);
  });
});

describe('calculateTotal', () => {
  test('sums amounts (normal)', () => {
    expect(calculateTotal(sample)).toBe(750.5);
  });
  test('empty list gives 0 (edge)', () => {
    expect(calculateTotal([])).toBe(0);
  });
  test('avoids floating point error (edge)', () => {
    expect(calculateTotal([{ amount: 0.1 }, { amount: 0.2 }])).toBe(0.3);
  });
  test('throws if input is not an array (invalid)', () => {
    expect(() => calculateTotal(null)).toThrow(TypeError);
  });
});

describe('filterByCategory', () => {
  test('returns only that category (normal)', () => {
    expect(filterByCategory(sample, 'food')).toHaveLength(2);
  });
  test('returns empty array when none match (edge)', () => {
    expect(filterByCategory(sample, 'health')).toEqual([]);
  });
  test('throws on unknown category (invalid)', () => {
    expect(() => filterByCategory(sample, 'games')).toThrow('Invalid category');
  });
});

describe('getCategorySummary', () => {
  test('totals per category (normal)', () => {
    expect(getCategorySummary(sample)).toEqual({ food: 650, transport: 100.5 });
  });
  test('empty list gives empty object (edge)', () => {
    expect(getCategorySummary([])).toEqual({});
  });
});

describe('formatCurrency', () => {
  test('formats with commas and 2 decimals (normal)', () => {
    expect(formatCurrency(1500)).toBe('Rs. 1,500.00');
  });
  test('formats zero (edge)', () => {
    expect(formatCurrency(0)).toBe('Rs. 0.00');
  });
  test('throws on non-number (invalid)', () => {
    expect(() => formatCurrency('abc')).toThrow(TypeError);
    expect(() => formatCurrency(Infinity)).toThrow(TypeError);
  });
});
