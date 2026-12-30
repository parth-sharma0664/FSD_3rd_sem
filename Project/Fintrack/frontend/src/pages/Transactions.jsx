import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import api from '../services/api';
import formatCurrency from '../utils/formatCurrency';

export default function Transactions() {
  const [txs, setTxs] = useState([]);
  const [form, setForm] = useState({ title: '', amount: '', type: 'expense', category: 'Food' });

  const load = () => api.get('/transactions').then((r) => setTxs(r.data?.transactions || r.data || [])).catch(() => {});
  useEffect(() => { load(); }, []);

  const addTx = async (e) => {
    e.preventDefault();
    await api.post('/transactions', { ...form, amount: Number(form.amount) }).catch(() => {});
    setForm({ title: '', amount: '', type: 'expense', category: 'Food' });
    load();
  };

  const delTx = async (id) => { await api.delete(`/transactions/${id}`).catch(() => {}); load(); };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Transactions</h1>
      <form onSubmit={addTx} className="bg-white p-4 rounded-xl border border-slate-200 grid grid-cols-1 md:grid-cols-5 gap-3">
        <input required placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="px-3 py-2 border rounded-lg text-sm" />
        <input required type="number" placeholder="Amount" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className="px-3 py-2 border rounded-lg text-sm" />
        <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="px-3 py-2 border rounded-lg text-sm"><option value="expense">Expense</option><option value="income">Income</option></select>
        <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="px-3 py-2 border rounded-lg text-sm" />
        <button type="submit" className="bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700">Add</button>
      </form>
      <div className="bg-white rounded-xl border border-slate-200 divide-y">
        {txs.length === 0 ? <p className="p-6 text-sm text-slate-500">No transactions yet.</p> : txs.map((t) => (
          <div key={t._id || t.id} className="p-4 flex items-center justify-between text-sm">
            <div><p className="font-medium text-slate-900">{t.title}</p><p className="text-xs text-slate-500">{t.category}</p></div>
            <div className="flex items-center gap-4">
              <span className={t.type === 'income' ? 'text-emerald-600 font-semibold' : 'text-rose-600 font-semibold'}>{t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}</span>
              <button onClick={() => delTx(t._id || t.id)} className="text-slate-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
