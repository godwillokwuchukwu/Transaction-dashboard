import React, { useState, useMemo, useCallback, useEffect } from 'react';
import TransactionRow from './TransactionRow';
import { formatCurrency } from '../utils/formatCurrency';
import { sanitizeQuery } from '../utils/sanitize';
import { fetchTransactionData } from '../data/mockData';

const PAGE_SIZE = 5;

// Arrow function component: filter/search control bar
const FilterBar = ({ activeFilter, onFilter, query, onQueryChange }) => {
  const filters = ['all', 'credit', 'debit'];

  return (
    <div className="filter-bar">
      <div className="filter-bar__buttons">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => onFilter(f)}
            className={`filter-bar__button ${activeFilter === f ? 'is-active' : ''}`}
          >
            {f}
          </button>
        ))}
      </div>
      <input
        type="text"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
        placeholder="Search merchant..."
        className="filter-bar__search"
      />
    </div>
  );
};

// Arrow function component: loading state
const LoadingState = () => (
  <div className="state-box">
    <div className="spinner" />
    <p>Loading dashboard...</p>
  </div>
);

// Arrow function component: error state with retry
const ErrorState = ({ message, onRetry, attempt }) => (
  <div className="state-box">
    <p className="state-box__error">{message}</p>
    <p className="state-box__hint">{`Attempt ${attempt} failed. You can try again.`}</p>
    <button onClick={onRetry} className="retry-button">
      Retry
    </button>
  </div>
);

// Main dashboard component. Accepts an optional `data` prop so it can be
// reused with real data; falls back to the simulated fetch when no data
// prop is supplied.
const TransactionDashboard = ({ data }) => {
  // const/let: state that changes over the widget's lifetime
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempts, setAttempts] = useState(0);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [activeFilter, setActiveFilter] = useState('all');
  const [query, setQuery] = useState('');

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const source = data ? { ...data } : await fetchTransactionData();
      // Destructuring: nested user + transactions in one line
      const { user: userData, transactions: txnData } = source;
      setUser(userData);
      // Spread: store a fresh, independent copy of the array
      setTransactions([...txnData]);
      setVisibleCount(PAGE_SIZE);
    } catch (err) {
      setAttempts((prev) => prev + 1);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [data]);

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Rest operator: handleFilter can accept one or many filter values,
  // e.g. handleFilter('credit') today, handleFilter('credit', 'debit') later.
  const handleFilter = useCallback((...filters) => {
    const [primary] = filters;
    setActiveFilter(primary ?? 'all');
    setVisibleCount(PAGE_SIZE);
  }, []);

  const handleQueryChange = useCallback((value) => {
    setQuery(sanitizeQuery(value));
    setVisibleCount(PAGE_SIZE);
  }, []);

  const handleLoadMore = useCallback(() => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  }, []);

  const handleRetry = useCallback(() => {
    loadData();
  }, [loadData]);

  // Derived, filtered + searched list. Spread keeps this a new array
  // each time rather than mutating `transactions`.
  const filteredTransactions = useMemo(() => {
    const byType =
      activeFilter === 'all'
        ? [...transactions]
        : transactions.filter((t) => t.type === activeFilter);

    if (!query) return byType;

    return byType.filter((t) => t.merchant.toLowerCase().includes(query));
  }, [transactions, activeFilter, query]);

  const visibleTransactions = filteredTransactions.slice(0, visibleCount);
  const hasMore = visibleCount < filteredTransactions.length;

  // Destructuring with defaults: safe even if user hasn't loaded yet
  const { name = 'Valued Merchant', balance = 0 } = user || {};
  const greeting = `Hello, ${name}. Your balance is ${formatCurrency(balance)}.`;
  const searchMessage = query
    ? `Showing results for "${query}" in ${activeFilter === 'all' ? 'all transactions' : `${activeFilter}s`}.`
    : `Showing ${activeFilter === 'all' ? 'all transactions' : `${activeFilter}s`}.`;

  if (loading) {
    return (
      <div className="dashboard-card">
        <LoadingState />
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-card">
        <ErrorState message={error} onRetry={handleRetry} attempt={attempts} />
      </div>
    );
  }

  return (
    <div className="dashboard-card">
      <h1 className="dashboard-card__greeting">{greeting}</h1>
      <p className="dashboard-card__submessage">{searchMessage}</p>

      <FilterBar
        activeFilter={activeFilter}
        onFilter={handleFilter}
        query={query}
        onQueryChange={handleQueryChange}
      />

      <div className="transaction-list">
        {visibleTransactions.length === 0 ? (
          <p className="transaction-list__empty">No transactions match this search.</p>
        ) : (
          visibleTransactions.map((txn) => <TransactionRow key={txn.id} transaction={txn} />)
        )}
      </div>

      {hasMore && (
        <button onClick={handleLoadMore} className="load-more-button">
          Load more
        </button>
      )}
    </div>
  );
};

export default TransactionDashboard;
