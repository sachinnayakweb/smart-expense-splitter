// State variables (Simulating our Python backend in memory for the UI)
let people = [];
let expenses = [];
let balances = {};

// 1. Logic to Add a Member
function addMember() {
    const nameInput = document.getElementById('member-name');
    const name = nameInput.value.trim();
    
    // Condition checks inside a function
    if (name && !people.includes(name)) {
        people.push(name);      // Adding to list
        balances[name] = 0;     // Initializing base balance in dictionary
        
        // Update the UI
        updateMembersList();
        updatePayerDropdown();
        nameInput.value = '';   // Clear input
    } else {
        alert("Please enter a valid, unique name.");
    }
}

// Helper loop to render members
function updateMembersList() {
    const list = document.getElementById('members-list');
    list.innerHTML = ''; // Clear existing
    
    people.forEach(person => {
        const li = document.createElement('li');
        li.textContent = person;
        list.appendChild(li);
    });
}

// Updating dropdown for expense form
function updatePayerDropdown() {
    const select = document.getElementById('expense-payer');
    select.innerHTML = '<option value="">Select Payer</option>';
    
    people.forEach(person => {
        const option = document.createElement('option');
        option.value = person;
        option.textContent = person;
        select.appendChild(option);
    });
}

// 2. Logic to Add an Expense
function addExpense() {
    const payer = document.getElementById('expense-payer').value;
    const amount = parseFloat(document.getElementById('expense-amount').value);
    const category = document.getElementById('expense-category').value.trim() || 'General';
    
    // Validate inputs using conditions
    if (!payer || isNaN(amount) || amount <= 0) {
        alert("Please select a payer and enter a valid positive amount.");
        return;
    }
    
    // Store as dictionary inside expenses list
    expenses.push({ paid_by: payer, amount: amount, category: category });
    
    // Reset inputs
    document.getElementById('expense-amount').value = '';
    document.getElementById('expense-category').value = '';
    
    updateExpensesList();
}

function updateExpensesList() {
    const list = document.getElementById('expenses-list');
    list.innerHTML = '';
    
    expenses.forEach(exp => {
        const li = document.createElement('li');
        // Setting inner HTML dynamically with template literals
        li.innerHTML = `
            <div>
                <strong>${exp.paid_by}</strong> paid 
                <span class="category-badge">${exp.category}</span>
            </div>
            <span>₹${exp.amount.toFixed(2)}</span>
        `;
        list.appendChild(li);
    });
}


// 3. Core Calculate Split Logic (Replica of Python backend calculation)
function calculateSplit() {
    if (expenses.length === 0 || people.length === 0) {
        alert("Add some members and expenses first to calculate.");
        return;
    }
    
    // Calculate total using a loop
    let totalExpense = 0;
    for (let i = 0; i < expenses.length; i++) {
        totalExpense += expenses[i].amount;
    }
    
    const perPersonShare = totalExpense / people.length;
    
    // Update top UI summaries
    document.getElementById('total-expense').textContent = `₹${totalExpense.toFixed(2)}`;
    document.getElementById('per-person-share').textContent = `₹${perPersonShare.toFixed(2)}`;
    
    // Reset all balances (Dictionaries)
    for (let i = 0; i < people.length; i++) {
        balances[people[i]] = 0;
    }
    
    // Add amounts each paid
    for (let i = 0; i < expenses.length; i++) {
        balances[expenses[i].paid_by] += expenses[i].amount;
    }
    
    // Subtract the equal share everyone has to pay
    for (let i = 0; i < people.length; i++) {
        balances[people[i]] -= perPersonShare;
    }
    
    // Proceed to display
    displayBalances();
    simplifyDebts();
    
    // Make results section visible
    document.getElementById('results-section').style.display = 'grid';
}

function displayBalances() {
    const list = document.getElementById('balances-list');
    list.innerHTML = '';
    
    // Loop through keys in balances
    people.forEach(person => {
        const balance = balances[person];
        const li = document.createElement('li');
        
        // If else conditions matching our backend logic
        if (balance > 0.01) {
            li.innerHTML = `<span>${person} gets back</span> <span class="text-success">₹${balance.toFixed(2)}</span>`;
        } else if (balance < -0.01) {
            li.innerHTML = `<span>${person} owes</span> <span class="text-danger">₹${Math.abs(balance).toFixed(2)}</span>`;
        } else {
            li.innerHTML = `<span>${person} is settled.</span> <span>₹0.00</span>`;
        }
        
        list.appendChild(li);
    });
}

// 4. Simplify debts algorithm (Matching the pure python logic)
function simplifyDebts() {
    let debtors = [];
    let creditors = [];
    
    // Separate into debtors (< 0) and creditors (> 0)
    for (let person in balances) {
        if (balances[person] < -0.01) {
            // Store absolute value of what they owe
            debtors.push({ name: person, amount: Math.abs(balances[person]) });
        } else if (balances[person] > 0.01) {
            // Store what they need to receive
            creditors.push({ name: person, amount: balances[person] });
        }
    }
    
    // Sort descending to optimize transactions (match biggest debtors with biggest creditors)
    debtors.sort((a, b) => b.amount - a.amount);
    creditors.sort((a, b) => b.amount - a.amount);
    
    let transactions = [];
    let i = 0; // index for debtors
    let j = 0; // index for creditors
    
    while (i < debtors.length && j < creditors.length) {
        let debtor = debtors[i];
        let creditor = creditors[j];
        
        // Match minimum of the two
        let amount = Math.min(debtor.amount, creditor.amount);
        
        transactions.push(`${debtor.name} should pay <strong class="text-success">₹${amount.toFixed(2)}</strong> to ${creditor.name}`);
        
        // Subtract settled amount
        debtors[i].amount -= amount;
        creditors[j].amount -= amount;
        
        // Move iterators if fully settled
        if (debtors[i].amount < 0.01) i++;
        if (creditors[j].amount < 0.01) j++;
    }
    
    // Render to UI
    const list = document.getElementById('settlements-list');
    list.innerHTML = '';
    
    if (transactions.length === 0) {
        const li = document.createElement('li');
        li.textContent = "Everyone is completely settled up!";
        list.appendChild(li);
    } else {
        transactions.forEach(t => {
            const li = document.createElement('li');
            li.innerHTML = t;
            list.appendChild(li);
        });
    }
}
