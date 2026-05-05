import { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import BudgetAlert from './components/BudgetAlert';
import { getTransactions, addTransaction, deleteTransaction } from './services/api';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  // Budget threshold
  const BUDGET_LIMIT = 2000;

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const res = await getTransactions();
      setTransactions(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching transactions", error);
      setLoading(false);
    }
  };

  const handleAddTransaction = async (newTransaction) => {
    try {
      const res = await addTransaction(newTransaction);
      setTransactions([res.data, ...transactions]);
    } catch (error) {
      console.error("Error adding transaction", error);
    }
  };

  const handleDeleteTransaction = async (id) => {
    try {
      await deleteTransaction(id);
      setTransactions(transactions.filter(t => t._id !== id));
    } catch (error) {
      console.error("Error deleting transaction", error);
    }
  };

  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="container">
      <header>
        <h1>Expense Tracker</h1>
        <p>Manage your wealth with style</p>
      </header>

      {expenses > BUDGET_LIMIT && (
        <BudgetAlert limit={BUDGET_LIMIT} current={expenses} />
      )}

      <div className="dashboard-grid">
        <div className="left-panel">
          <TransactionForm onAdd={handleAddTransaction} />
          <TransactionList 
            transactions={transactions} 
            onDelete={handleDeleteTransaction} 
            loading={loading}
          />
        </div>
        <div className="right-panel">
          <Dashboard transactions={transactions} />
        </div>
      </div>
    </div>
  );
}

export default App;
