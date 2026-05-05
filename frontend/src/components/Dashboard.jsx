import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

const Dashboard = ({ transactions }) => {
  const income = transactions
    .filter(item => item.type === 'income')
    .reduce((acc, item) => (acc += item.amount), 0);

  const expense = transactions
    .filter(item => item.type === 'expense')
    .reduce((acc, item) => (acc += item.amount), 0);

  const balance = income - expense;

  // Process data for Category Pie Chart
  const categoryDataMap = {};
  transactions.filter(t => t.type === 'expense').forEach(t => {
    if (categoryDataMap[t.category]) {
      categoryDataMap[t.category] += t.amount;
    } else {
      categoryDataMap[t.category] = t.amount;
    }
  });

  const categoryData = Object.keys(categoryDataMap).map(key => ({
    name: key,
    value: categoryDataMap[key]
  }));

  const COLORS = ['#ef4444', '#f97316', '#f59e0b', '#84cc16', '#06b6d4', '#8b5cf6'];

  // Process data for Monthly Bar Chart
  const monthlyDataMap = {};
  transactions.forEach(t => {
    const month = new Date(t.createdAt).toLocaleString('default', { month: 'short' });
    if (!monthlyDataMap[month]) {
      monthlyDataMap[month] = { name: month, income: 0, expense: 0 };
    }
    if (t.type === 'income') {
      monthlyDataMap[month].income += t.amount;
    } else {
      monthlyDataMap[month].expense += t.amount;
    }
  });
  
  // Sort properly, here we just use what we have
  const monthlyData = Object.values(monthlyDataMap);

  return (
    <div className="glass-panel" style={{ height: '100%' }}>
      <h2 style={{ marginBottom: '24px' }}>Overview</h2>
      
      <div className="balance-container">
        <div className="balance-card">
          <h3>Your Balance</h3>
          <p>${balance.toFixed(2)}</p>
        </div>
        <div className="balance-card">
          <h3>Income</h3>
          <p className="income-text">+${income.toFixed(2)}</p>
        </div>
        <div className="balance-card">
          <h3>Expense</h3>
          <p className="expense-text">-${expense.toFixed(2)}</p>
        </div>
      </div>

      <div style={{ marginTop: '32px' }}>
        <h3>Expenses by Category</h3>
        <div className="chart-container">
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }} 
                  itemStyle={{ color: '#fff' }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>
              No expenses to show
            </div>
          )}
        </div>
      </div>

      <div style={{ marginTop: '32px' }}>
        <h3>Monthly Report</h3>
        <div className="chart-container">
          {monthlyData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                />
                <Legend />
                <Bar dataKey="income" fill="var(--income-color)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expense" fill="var(--expense-color)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>
              No data to show
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
