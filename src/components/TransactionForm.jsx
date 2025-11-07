import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { parseTransaction } from '../lib/schemas.js';

export default function TransactionForm({ type = 'expense', addTransaction }) {
  const navigate = useNavigate();
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [errors, setErrors] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors([]);

    const raw = {
      type,                         // lock the type coming from parent
      category: category.trim(),
      amount: amount === '' ? amount : Number(amount),
    };

    try {
      const tx = parseTransaction(raw); // ✅ Zod validation
      addTransaction(tx);
      // reset & go back to dashboard (or transactions)
      setCategory('');
      setAmount('');
      navigate('/dashboard');
    } catch (err) {
      if (err?.issues) {
        // collect all error messages from Zod
        setErrors(err.issues.map((i) => i.message));
      } else {
        setErrors(['Something went wrong.']);
      }
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">
        {type === 'income' ? 'Add Income' : 'Add Expense'}
      </h1>

      {errors.length > 0 && (
        <div className="mb-4 rounded-xl border border-red-500 bg-red-500/10 text-red-300 p-3 text-sm">
          <ul className="list-disc list-inside">
            {errors.map((e, idx) => <li key={idx}>{e}</li>)}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 bg-gray-900/40 border border-gray-800 rounded-2xl p-4">
        <div>
          <label className="block text-sm mb-1">Category</label>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="e.g., Salary, Food, Transport"
            className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Amount (₹)</label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="e.g., 1500"
            className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3"
          />
          <p className="text-xs text-gray-400 mt-1">Enter a positive number. Decimals allowed.</p>
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
