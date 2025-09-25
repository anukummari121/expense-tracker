const form = document.getElementById('expense-form');
const list = document.getElementById('expense-list');
const totalDisplay = document.getElementById('total');
const filter = document.getElementById('filter-category');

let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

function renderExpenses() {
  list.innerHTML = '';
  const filtered = filter.value === 'All' ? expenses : expenses.filter(e => e.category === filter.value);
  let total = 0;

  filtered.forEach((expense, index) => {
    total += parseFloat(expense.amount);
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${expense.name}</td>
      <td>$${expense.amount}</td>
      <td>${expense.category}</td>
      <td>${expense.date}</td>
      <td><button class="delete" onclick="deleteExpense(${index})">Delete</button></td>
    `;
    list.appendChild(row);
  });

  totalDisplay.textContent = total.toFixed(2);
}

function deleteExpense(index) {
  expenses.splice(index, 1);
  localStorage.setItem('expenses', JSON.stringify(expenses));
  renderExpenses();
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const amount = document.getElementById('amount').value;
  const category = document.getElementById('category').value;
  const date = document.getElementById('date').value;

  expenses.push({ name, amount, category, date });
  localStorage.setItem('expenses', JSON.stringify(expenses));
  form.reset();
  renderExpenses();
});

filter.addEventListener('change', renderExpenses);

renderExpenses();
