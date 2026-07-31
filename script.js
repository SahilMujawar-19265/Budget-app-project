const balance = document.getElementById('balance');
const list = document.getElementById('list');
const text = document.getElementById('text');
const amount = document.getElementById('amount');
const btn = document.getElementById('add-btn');

let transactions = [];

function addTransaction() {
    if (text.value.trim() === '' || amount.value.trim() === '') {
        alert('Please add a description and amount');
    } else {
        const transaction = {
            id: Math.floor(Math.random() * 1000000),
            text: text.value,
            amount: +amount.value
        };

        transactions.push(transaction);
        updateDOM();
        text.value = '';
        amount.value = '';
    }
}

function updateDOM() {
    list.innerHTML = '';
    let total = 0;

    transactions.forEach(transaction => {
        const sign = transaction.amount < 0 ? '-' : '+';
        const item = document.createElement('li');
        
        item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');
        item.innerHTML = `${transaction.text} <span>${sign}$${Math.abs(transaction.amount)}</span>`;
        
        list.appendChild(item);
        total += transaction.amount;
    });

    balance.innerText = `$${total.toFixed(2)}`;
}

btn.addEventListener('click', addTransaction);


// Function to remove transaction by ID
function removeTransaction(id) {
    // Filter out the transaction with the matching ID
    transactions = transactions.filter(transaction => transaction.id !== id);
    
    // Refresh the UI
    updateDOM();
}

function updateDOM() {
    list.innerHTML = '';
    let total = 0;

    transactions.forEach(transaction => {
        const sign = transaction.amount < 0 ? '-' : '+';
        const item = document.createElement('li');
        
        item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');
        
        // Added a button element with an onclick event
        item.innerHTML = `
            ${transaction.text} <span>${sign}$${Math.abs(transaction.amount)}</span>
            <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
        `;
        
        list.appendChild(item);
        total += transaction.amount;
    });

    balance.innerText = `$${total.toFixed(2)}`;
}

// Function to remove transaction by ID with confirmation
function removeTransaction(id) {
    // Show a confirmation dialog to the user
    const confirmed = confirm('Are you sure you want to delete this transaction?');

    if (confirmed) {
        // Filter out the transaction only if the user clicked "OK"
        transactions = transactions.filter(transaction => transaction.id !== id);
        
        // Refresh the UI to reflect the change
        updateDOM();
    }
}