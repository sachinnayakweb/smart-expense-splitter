# Smart Expense Splitter - Core Logic
# This script is pure Python and uses only lists, dictionaries, loops, conditions, and variables.

# --- DATA STRUCTURES ---
# List to store member names
people = []

# List to store dictionaries of expenses
# e.g., [{"paid_by": "A", "amount": 300, "category": "Food"}]
expenses = []

# Dictionary to store net balances 
# e.g., {"A": 150, "B": -75, "C": -75}
balances = {}


# --- FUNCTIONS ---

def add_member(name):
    """Adds a new member to the group"""
    if name not in people:
        people.append(name)
        balances[name] = 0 # Initialize balance to 0
        print(f"+ Added member: {name}")
    else:
        print(f"! Member {name} already exists.")

def add_expense(paid_by, amount, category="General"):
    """Adds a new expense paid by a member"""
    if paid_by not in people:
        print(f"Error: {paid_by} is not a member. Add them first.")
        return
    
    if amount <= 0:
        print("Error: Amount must be greater than zero.")
        return

    # Add expense as a dictionary to our list
    expenses.append({"paid_by": paid_by, "amount": amount, "category": category})
    print(f"+ Added expense: {paid_by} paid Rs.{amount} for {category}")

def view_expenses():
    """Prints all recorded expenses"""
    print("\n--- All Expenses ---")
    if not expenses:
        print("No expenses recorded yet.")
        return
        
    for exp in expenses:
        print(f" * {exp['paid_by']} paid Rs.{exp['amount']} ({exp['category']})")

def get_category_wise_expenses():
    """Calculates total expenses grouped by category (Bonus Feature)"""
    categories = {}
    for exp in expenses:
        cat = exp['category']
        # If category exists, add to it. Otherwise, initialize it.
        if cat in categories:
            categories[cat] += exp['amount']
        else:
            categories[cat] = exp['amount']
    return categories

def calculate_split():
    """Core logic to compute total expense, equal share, and net balances"""
    if not people:
        print("No members to split with.")
        return 0, 0
        
    # Calculate total expense
    total_expense = 0
    for exp in expenses:
        total_expense += exp["amount"]
        
    # Calculate equal share per person
    per_person_share = total_expense / len(people)
    
    # Reset all balances to 0 before calculating
    for person in people:
        balances[person] = 0
        
    # Step 1: Add what each person paid
    for exp in expenses:
        balances[exp["paid_by"]] += exp["amount"]
        
    # Step 2: Subtract the equal share from each person's balance
    for person in people:
        balances[person] -= per_person_share
        
    # After this:
    # If balance > 0 -> They paid more than their share (Should receive money)
    # If balance < 0 -> They paid less than their share (Should pay money)
    
    return total_expense, per_person_share

def simplify_debts():
    """Calculates the minimum transactions needed to settle all debts"""
    debtors = []   # People who have negative balance (need to pay)
    creditors = [] # People who have positive balance (need to receive)
    
    for person, balance in balances.items():
        if balance < -0.01: # Use 0.01 to handle minor float precision issues
            debtors.append({"name": person, "amount": abs(balance)})
        elif balance > 0.01:
            creditors.append({"name": person, "amount": balance})
            
    # Sort them by amount so we can settle the biggest debts first (minimizes number of transactions)
    # Using a simple bubble sort equivalent logic via lambda
    debtors.sort(key=lambda x: x["amount"], reverse=True)
    creditors.sort(key=lambda x: x["amount"], reverse=True)
    
    transactions = []
    
    i = 0 # Iterator for debtors
    j = 0 # Iterator for creditors
    
    # Greedily match debtors with creditors
    while i < len(debtors) and j < len(creditors):
        debtor = debtors[i]
        creditor = creditors[j]
        
        # Settle the minimum of what debtor owes and what creditor wants
        amount_to_settle = min(debtor["amount"], creditor["amount"])
        
        transactions.append(f"{debtor['name']} should pay Rs.{amount_to_settle:.2f} to {creditor['name']}")
        
        # Deduct the settled amount
        debtors[i]["amount"] -= amount_to_settle
        creditors[j]["amount"] -= amount_to_settle
        
        # If debtor has paid their full debt, move to next debtor
        if debtors[i]["amount"] < 0.01:
            i += 1
            
        # If creditor has received their full money, move to next creditor
        if creditors[j]["amount"] < 0.01:
            j += 1
            
    return transactions


# --- MAIN EXECUTION BLOCK ---
# This simulates the user interactions
if __name__ == "__main__":
    print("Starting Smart Expense Splitter...\n")
    
    # 1. Add members
    add_member("Alice")
    add_member("Bob")
    add_member("Charlie")
    
    print()
    
    # 2. Add expenses
    add_expense("Alice", 300, "Food")
    add_expense("Bob", 150, "Transport")
    add_expense("Alice", 150, "Movies")
    
    # 3. View expenses
    view_expenses()
    
    # 4. Calculate Split
    total, share = calculate_split()
    print(f"\nTotal Expense: Rs.{total:.2f}")
    print(f"Equal Share: Rs.{share:.2f} per person")
    
    # 5. Show Balances
    print("\n--- Net Balances ---")
    for person, balance in balances.items():
        if balance > 0.01:
            print(f"[+] {person} should get back Rs.{balance:.2f}")
        elif balance < -0.01:
            print(f"[-] {person} owes Rs.{abs(balance):.2f}")
        else:
            print(f"[=] {person} is fully settled.")
            
    # 6. Final Settlements
    print("\n--- Final Settlements (Who owes Whom) ---")
    transactions = simplify_debts()
    if not transactions:
        print("Everyone is settled up!")
    else:
        for t in transactions:
            print(f" -> {t}")
            
    # 7. Bonus: Category-wise expenses
    print("\n--- Category-wise Expenses ---")
    cats = get_category_wise_expenses()
    for category, amount in cats.items():
        print(f" * {category}: Rs.{amount:.2f}")
