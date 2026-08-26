# Transaction dashboard

A merchant transaction summary widget: greeting + balance, a searchable and
filterable transaction list, pagination, and loading/error/retry states.
Built with modern ES6+ React (arrow functions, destructuring, spread/rest,
template literals) as a small portfolio project.

## Features

- Greeting and balance built from mock user data
- Last transactions shown 5 at a time, with a "Load more" button
- Filter by all / credit / debit
- Search by merchant name
- Loading state while data is "fetched"
- Error state with retry, backed by a simulated network call that
  occasionally fails
- `TransactionDashboard` accepts an optional `data` prop, so it can be
  reused with real API data instead of the bundled mock

## Project structure

```
src/
├── components/
│   ├── TransactionDashboard.jsx   # main widget: state, filtering, pagination
│   ├── TransactionRow.jsx         # single transaction line item
│   └── index.js                   # barrel export
├── utils/
│   ├── formatCurrency.js          # ₦ currency formatting
│   └── sanitize.js                # input sanitizing for search + merchant names
├── data/
│   └── mockData.js                # mock user/transactions + simulated fetch
├── App.jsx
└── index.js
```

## Getting started

```bash
npm install
npm start
```

Opens the widget at `http://localhost:3000`.

## Notes on ES6+ usage

- **const/let** — all state and derived values use `const`; only counters
  that are reassigned use `let` implicitly via `useState` setters.
- **Arrow functions** — every component and handler in this project is an
  arrow function.
- **Template literals** — the greeting, transaction messages, and the
  dynamic search status line are all built with template literals.
- **Destructuring** — `TransactionRow` destructures `{ merchant, amount, type }`;
  `TransactionDashboard` destructures the API response and the user object
  (with defaults) in one line each.
- **Spread** — used to copy transaction arrays (`[...txnData]`), merge fresh
  API responses, and keep filtered results immutable.
- **Rest** — `handleFilter(...filters)` collects one or more filter values
  so the same handler can support multi-select filtering later without a
  signature change.

## Possible next steps

- Replace `fetchTransactionData` in `data/mockData.js` with a real API call
- Add an error boundary around `TransactionDashboard` for render-time errors
- Persist filter/search state to the URL for shareable views
