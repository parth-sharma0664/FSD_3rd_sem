import { useEffect, useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import api from '../services/api';
import formatCurrency from '../utils/formatCurrency';

export default function Dashboard() {
  const [txs, setTxs] = useState([]);

  useEffect(() => {
    api.get('/transactions').then((r) => setTxs(r.data?.transactions || r.data || [])).catch(() => {});
  }, []);

  const income = txs.filter((t) => t.type === 'income').reduce((s, t) => s + Number(t.amount || 0), 0);
  const expense = txs.filter((t) => t.type === 'expense').reduce((s, t) => s + Number(t.amount || 0), 0);
  const balance = income - expense;
  const chartData = [{ name: 'Income', amount: income }, { name: 'Expense', amount: expense }, { name: 'Balance', amount: balance }];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200"><p className="text-sm text-slate-500">Total Balance</p><p className="text-2xl font-bold mt-1">{formatCurrency(balance)}</p></div>
        <div className="bg-white p-5 rounded-xl border border-slate-200"><p className="text-sm text-slate-500">Total Income</p><p className="text-2xl font-bold text-emerald-600 mt-1">{formatCurrency(income)}</p></div>
        <div className="bg-white p-5 rounded-xl border border-slate-200"><p className="text-sm text-slate-500">Total Expenses</p><p className="text-2xl font-bold text-rose-600 mt-1">{formatCurrency(expense)}</p></div>
      </div>
      <div className="bg-white p-6 rounded-xl border border-slate-200">
        <h2 className="font-semibold text-slate-800 mb-4">Overview</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}><XAxis dataKey="name" /><YAxis /><Tooltip /><Bar dataKey="amount" fill="#10b981" radius={[6, 6, 0, 0]} /></BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
