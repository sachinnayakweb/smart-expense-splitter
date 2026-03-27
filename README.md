# Smart Expense Splitter

This is an end-to-end expense sharing application built to calculate who owes whom mathematically and accurately, just like Splitwise.

## Project Structure
`smart-expense-splitter/`
- `backend.py` : Complete pure Python logic for splitting logic.
- `index.html` : Clean and minimal UI structure.
- `style.css`  : Beautiful vanilla CSS styling.
- `script.js`  : Frontend logic for inputs and triggering computations visually.

## How to Run the Project

### 1. Run the Python Backend Logic (Command Line)
The backend does NOT use any frameworks, only pure Python Data Structures.
To test and view the python implementation:
1. Open your terminal in the target folder (`C:\Users\Peace\Dev\KodNest\Antigravity\smart-expense-splitter`)
2. Run the script: 
   ```bash
   python backend.py
   ```
   You will see the mathematical logic process variables, apply conditions, loops, and calculate settlements.

### 2. View the Frontend Integration (Browser window)
Since the Python backend cannot be integrated directly into a frontend without a framework like Flask/Django (per rules), the vanilla JavaScript handles DOM manipulations while mirroring the exact Python logical arrays and calculations in-memory.
1. Simply double click on `index.html` to open it in Google Chrome or any browser.
2. Add your friends, put the amount, click **Calculate Split & Settlement**.

## Explanation of Logic Workflow:
1. **Adding Members:** Initializing an element to a `List` structure. Creating an associative entry in a `Dictionary/Object` with a starting balance of ₹0.
2. **Adding Expenses:** Taking two parameters and storing them as dictionaries inside a `List` of expenses.
3. **Calculation:** First loop -> calculate Total. Divide by member count to find the share.
4. **Determine Balances:** Second Loop -> Map who Paid. Subtract the Equal Share. If mathematically Negative, the person owes money. If positive, they get money back.
5. **Optimize Debts:** Greedily sorting `lists` of creditors and debtors inside loops, comparing the closest match using `min()`, deducting amount to output minimal transactions.

## Concepts used in the Code:
* **Variables:** `total_expense`, `per_person_share`, `amount`, `i`, `j`.
* **Data Types:** Int and Float for amount logic. String for names, categories.
* **Control Structures (if-else & loops):** Used to differentiate debtors/creditors based on ` balance < 0 ` vs `> 0`. `for` and `while` loops are used extensively to iterate through lists/arrays.
* **Data Structures:** Lists/Arrays (`people`, `expenses`) and Dictionaries/Objects (`balances`) used to associate data logic in memory without using outside databases.
