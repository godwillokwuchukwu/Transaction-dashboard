import React from 'react';
import { formatCurrency } from '../utils/formatCurrency';
import { sanitizeMerchantName } from '../utils/sanitize';

// Arrow function component: renders a single transaction line.
const TransactionRow = ({ transaction }) => {
  // Destructuring: pull only what this row needs
  const { merchant, amount, type } = transaction;
  const isCredit = type === 'credit';
  const safeMerchant = sanitizeMerchantName(merchant);
  const message = `${isCredit ? 'Received from' : 'Paid to'} ${safeMerchant}`;

  return (
    <div className="transaction-row">
      <div className="transaction-row__left">
        <span className={`transaction-row__icon ${isCredit ? 'is-credit' : 'is-debit'}`}>
          {isCredit ? '↓' : '↑'}
        </span>
        <div>
          <p className="transaction-row__message">{message}</p>
          <p className="transaction-row__type">{type}</p>
        </div>
      </div>
      <span className={`transaction-row__amount ${isCredit ? 'is-credit' : 'is-debit'}`}>
        {isCredit ? '+' : '-'}
        {formatCurrency(amount)}
      </span>
    </div>
  );
};

export default TransactionRow;
