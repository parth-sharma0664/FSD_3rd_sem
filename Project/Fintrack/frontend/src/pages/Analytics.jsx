import { useEffect, useState } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import api from '../services/api';

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

export default function Analytics() {
  const [txs, setTxs] = useState([]);
  useEffect(() => {
    api.get('/transactions').then((r) => setTxs(r.data?.transactions || r.data || [])).catch(() => {});
  }, []);

  const byCat = Object.values(
    txs.filter((t) => t.type === 'expense').reduce((acc, t) => {
      const k = t.category || 'Other';
      acc[k] = acc[k] || { name: k, value: 0 };
      acc[k].value += Number(t.amount || 0);
      return acc;
    }, {})
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
      <div className="bg-white p-6 rounded-xl border border-slate-200">
        <h2 className="font-semibold text-slate-800 mb-4">Expenses by Category</h2>
        {byCat.length === 0 ? <p className="text-sm text-slate-500">No expense data yet.</p> : (
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart><Pie data={byCat} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>{byCat.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie><Tooltip /></PieChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
