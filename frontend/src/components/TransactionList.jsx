import React from 'react';
import { Trash2 } from 'lucide-react';

const TransactionList = ({ transactions, onDelete, loading }) => {
  if (loading) {
    return <div className="glass-panel"><p>Loading transactions...</p></div>;
  }

  return (
    <div className="glass-panel">
      <h3 style={{ marginBottom: '16px', borderBottom: '1px solid var(--panel-border)', paddingBottom: '8px' }}>History</h3>
      
      {transactions.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>No transactions found.</p>
      ) : (
        <ul className="transaction-list">
          {transactions.map(transaction => (
            <li key={transaction._id} className={`transaction-item ${transaction.type}`}>
              <div className="transaction-info">
                <h4>{transaction.text}</h4>
                <p>{transaction.category} • {new Date(transaction.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="transaction-amount">
                <span className={transaction.type === 'income' ? 'income-text' : 'expense-text'}>
                  {transaction.type === 'income' ? '+' : '-'}${Math.abs(transaction.amount).toFixed(2)}
                </span>
                <button onClick={() => onDelete(transaction._id)} className="delete-btn">
                  <Trash2 size={18} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TransactionList;
