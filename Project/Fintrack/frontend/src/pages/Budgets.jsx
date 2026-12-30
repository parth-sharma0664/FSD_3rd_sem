import { useEffect, useState } from 'react';
import api from '../services/api';
import formatCurrency from '../utils/formatCurrency';

export default function Budgets() {
  const [budgets, setBudgets] = useState([]);
  const [form, setForm] = useState({ category: '', limit: '' });

  const load = () => api.get('/budgets').then((r) => setBudgets(r.data?.budgets || r.data || [])).catch(() => {});
  useEffect(() => { load(); }, []);

  const addBudget = async (e) => {
    e.preventDefault();
    await api.post('/budgets', { category: form.category, limit: Number(form.limit) }).catch(() => {});
    setForm({ category: '', limit: '' });
    load();
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Budgets</h1>
      <form onSubmit={addBudget} className="bg-white p-4 rounded-xl border border-slate-200 flex flex-wrap gap-3">
        <input required placeholder="Category (e.g. Groceries)" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="flex-1 px-3 py-2 border rounded-lg text-sm" />
        <input required type="number" placeholder="Monthly Limit" value={form.limit} onChange={(e) => setForm({ ...form, limit: e.target.value })} className="w-44 px-3 py-2 border rounded-lg text-sm" />
        <button type="submit" className="px-5 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700">Set Budget</button>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {budgets.length === 0 ? <p className="text-sm text-slate-500">No budgets configured yet.</p> : budgets.map((b) => {
          const pct = Math.min(100, Math.round(((b.spent || 0) / (b.limit || 1)) * 100));
          return (
            <div key={b._id || b.id || b.category} className="bg-white p-5 rounded-xl border border-slate-200">
              <div className="flex justify-between text-sm font-medium"><span>{b.category}</span><span>{formatCurrency(b.spent || 0)} / {formatCurrency(b.limit)}</span></div>
              <div className="mt-3 h-2.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-emerald-500" style={{ width: `${pct}%` }} /></div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
