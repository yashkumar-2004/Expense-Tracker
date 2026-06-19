document.addEventListener('DOMContentLoaded', () => {
    const expenseForm = document.getElementById('expense-form');
    const expenseList = document.getElementById('expense-list');
    const totalAmountDisplay = document.getElementById('total-amount');

    let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

    function updateUI() {
        // Render List
        expenseList.innerHTML = expenses.map(exp => `
            <li class="expense-item">
                <div class="exp-info">
                    <strong>${exp.name}</strong>
                    <small style="display:block; opacity:0.6">${exp.category}</small>
                </div>
                <div class="exp-action">
                    <span style="margin-right:15px; font-weight:600">$${exp.amount.toFixed(2)}</span>
                    <button class="delete-btn" onclick="deleteExpense(${exp.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </li>
        `).join('');

        // Update Total
        const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
        totalAmountDisplay.textContent = `$${total.toFixed(2)}`;
        
        // Save to LocalStorage
        localStorage.setItem('expenses', JSON.stringify(expenses));
    }

    expenseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('expense-name').value;
        const amount = parseFloat(document.getElementById('expense-amount').value);
        const category = document.getElementById('expense-category').value;

        const newExpense = {
            id: Date.now(),
            name,
            amount,
            category
        };

        expenses.push(newExpense);
        updateUI();
        expenseForm.reset();
    });

    // Added to global window so the onclick in HTML works
    window.deleteExpense = (id) => {
        expenses = expenses.filter(exp => exp.id !== id);
        updateUI();
    };

    updateUI(); // Initial Load
});