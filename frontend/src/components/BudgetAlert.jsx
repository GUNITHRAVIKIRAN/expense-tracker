import React from 'react';
import { AlertCircle } from 'lucide-react';

const BudgetAlert = ({ limit, current }) => {
  return (
    <div className="alert">
      <AlertCircle size={24} />
      <div>
        <strong>Budget Alert!</strong> You have exceeded your monthly budget limit of ${limit.toFixed(2)}. Current expenses: ${current.toFixed(2)}.
      </div>
    </div>
  );
};

export default BudgetAlert;
