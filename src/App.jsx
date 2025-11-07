import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { useMemo, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Onboarding from './components/Onboarding.jsx';
import Dashboard from './components/Dashboard.jsx';
import AddIncome from './components/AddIncome.jsx';
import AddExpense from './components/AddExpense.jsx';
import Transactions from './components/Transactions.jsx';

export const formatINR = (n = 0) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(n);

const initialTransactions = [
  { id: 1, type: 'income', category: 'Salary', amount: 30000 },
  { id: 2, type: 'expense', category: 'Food', amount: 1500 },
];

export default function App() {
  const [user, setUser] = useState({ name: '', initialBalance: 0 });
  const [tx, setTx] = useState(initialTransactions);

  const addTransaction = (t) => setTx((p) => [...p, { ...t, id: Date.now() }]);
  const deleteTransaction = (id) => setTx((p) => p.filter((t) => t.id !== id));
  const isOnboarded = useMemo(() => !!user.name, [user]);

  return (
    <Router>
      <div style={{minHeight:'100vh',background:'#0f1115',color:'#e6edf3'}}>
        {isOnboarded && <Navbar/>}
        <Routes>
          <Route path="/" element={<Onboarding setUser={setUser} />} />
          <Route path="/dashboard" element={isOnboarded ? <Dashboard user={user} tx={tx} /> : <Navigate to="/" replace />} />
          <Route path="/add-income" element={isOnboarded ? <AddIncome addTransaction={addTransaction} /> : <Navigate to="/" replace />} />
          <Route path="/add-expense" element={isOnboarded ? <AddExpense addTransaction={addTransaction} /> : <Navigate to="/" replace />} />
          <Route path="/transactions" element={isOnboarded ? <Transactions tx={tx} deleteTransaction={deleteTransaction} /> : <Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to={isOnboarded ? "/dashboard" : "/"} replace />} />
        </Routes>
      </div>
    </Router>
  );
}
