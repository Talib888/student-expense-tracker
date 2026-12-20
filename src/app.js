const express = require('express');
const path = require('path');
const {
  addExpense, removeExpense, calculateTotal, getCategorySummary, CATEGORIES,
} = require('./expenses');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

let expenses = []; // simple in-memory storage

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api/expenses', (req, res) => {
  res.json({ expenses, total: calculateTotal(expenses), summary: getCategorySummary(expenses), categories: CATEGORIES });
});

app.post('/api/expenses', (req, res) => {
  try {
    expenses = addExpense(expenses, req.body);
    res.status(201).json(expenses[expenses.length - 1]);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/expenses/:id', (req, res) => {
  expenses = removeExpense(expenses, Number(req.params.id));
  res.status(204).end();
});

module.exports = app;
