import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

const TransactionForm = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('General');

  const onSubmit = (e) => {
    e.preventDefault();

    if (!text || !amount) {
      alert('Please add a text and amount');
      return;
    }

    const newTransaction = {
      text,
      amount: +amount,
      type,
      category
    };

    onAdd(newTransaction);

    setText('');
    setAmount('');
    setType('expense');
    setCategory('General');
  };

  return (
    <div className="glass-panel" style={{ marginBottom: '24px' }}>
      <h3 style={{ marginBottom: '16px', borderBottom: '1px solid var(--panel-border)', paddingBottom: '8px' }}>Add new transaction</h3>
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label htmlFor="text">Description</label>
          <input 
            type="text" 
            className="form-control" 
            value={text} 
            onChange={(e) => setText(e.target.value)} 
            placeholder="Enter description..." 
          />
        </div>
        <div className="form-group">
          <label htmlFor="amount">Amount</label>
          <input 
            type="number" 
            className="form-control" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)} 
            placeholder="Enter amount..." 
          />
        </div>
        <div className="form-group" style={{ display: 'flex', gap: '16px' }}>
          <div style={{ flex: 1 }}>
            <label htmlFor="type">Type</label>
            <select className="form-control" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          <div style={{ flex: 1 }}>
            <label htmlFor="category">Category</label>
            <select className="form-control" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="General">General</option>
              <option value="Food">Food</option>
              <option value="Transport">Transport</option>
              <option value="Utilities">Utilities</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Salary">Salary</option>
            </select>
          </div>
        </div>
        <button className="btn">
          <PlusCircle size={18} style={{ marginRight: '8px' }} />
          Add Transaction
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
