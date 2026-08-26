// Mock data standing in for a real API response.
export const mockData = {
  user: { name: 'Adaora Enterprises', balance: 2500000 },
  transactions: [
    { id: 1, merchant: 'Moniepoint', amount: 50000, type: 'credit' },
    { id: 2, merchant: 'Airtime', amount: 10000, type: 'debit' },
    { id: 3, merchant: 'Electricity (IKEDC)', amount: 30000, type: 'debit' },
    { id: 4, merchant: 'Jumia', amount: 22500, type: 'debit' },
    { id: 5, merchant: 'Opay Transfer', amount: 120000, type: 'credit' },
    { id: 6, merchant: 'DSTV Subscription', amount: 18400, type: 'debit' },
    { id: 7, merchant: 'Flutterwave Payout', amount: 340000, type: 'credit' },
    { id: 8, merchant: 'Uber', amount: 4200, type: 'debit' },
    { id: 9, merchant: 'Moniepoint', amount: 75000, type: 'credit' },
    { id: 10, merchant: 'Water Corp', amount: 6000, type: 'debit' },
    { id: 11, merchant: 'Bolt', amount: 3100, type: 'debit' },
    { id: 12, merchant: 'Paystack Settlement', amount: 210000, type: 'credit' },
    { id: 13, merchant: 'Airtime', amount: 5000, type: 'debit' },
    { id: 14, merchant: 'Konga', amount: 14750, type: 'debit' },
    { id: 15, merchant: 'Moniepoint', amount: 60000, type: 'credit' },
    { id: 16, merchant: 'Internet (Spectranet)', amount: 15000, type: 'debit' },
    { id: 17, merchant: 'GTBank Transfer', amount: 95000, type: 'credit' },
    { id: 18, merchant: 'Netflix', amount: 4400, type: 'debit' },
    { id: 19, merchant: 'Opay Transfer', amount: 48000, type: 'credit' },
    { id: 20, merchant: 'Electricity (IKEDC)', amount: 27000, type: 'debit' },
  ],
};

// Simulates a network call that occasionally fails, so loading / error /
// retry states in the dashboard have something real to respond to.
export const fetchTransactionData = () =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      const shouldFail = Math.random() < 0.15;
      if (shouldFail) {
        reject(new Error('Could not reach the transaction service.'));
      } else {
        // Spread: hand back a fresh copy, never the original mock reference
        resolve({ ...mockData, transactions: [...mockData.transactions] });
      }
    }, 700);
  });
