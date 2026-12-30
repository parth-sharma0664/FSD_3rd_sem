import { Link } from 'react-router-dom';
import { TrendingUp, Shield, PieChart } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      <header className="max-w-6xl w-full mx-auto px-6 py-5 flex items-center justify-between">
        <span className="text-2xl font-bold text-emerald-400">FinTrack</span>
        <div className="flex gap-3">
          <Link to="/login" className="px-4 py-2 text-sm font-medium text-slate-300 hover:text-white">Sign In</Link>
          <Link to="/register" className="px-4 py-2 text-sm font-medium bg-emerald-600 rounded-lg hover:bg-emerald-500">Get Started</Link>
        </div>
      </header>
      <main className="flex-1 max-w-6xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">Take Control of Your <span className="text-emerald-400">Personal Finances</span></h1>
        <p className="mt-5 text-lg text-slate-400 max-w-2xl mx-auto">Track income, categorize expenses, set monthly budgets, and visualize your financial health in real time.</p>
        <div className="mt-8 flex justify-center gap-4">
          <Link to="/register" className="px-6 py-3 bg-emerald-600 rounded-lg font-semibold hover:bg-emerald-500">Start Tracking Free</Link>
          <Link to="/login" className="px-6 py-3 border border-slate-700 rounded-lg font-semibold hover:bg-slate-900">Sign In</Link>
        </div>
        <div className="mt-20 grid md:grid-cols-3 gap-6 text-left">
          <div className="p-6 bg-slate-900 rounded-xl border border-slate-800"><TrendingUp className="w-8 h-8 text-emerald-400 mb-3" /><h3 className="font-semibold text-lg">Expense Tracking</h3><p className="text-sm text-slate-400 mt-1">Log and filter every transaction effortlessly.</p></div>
          <div className="p-6 bg-slate-900 rounded-xl border border-slate-800"><PieChart className="w-8 h-8 text-emerald-400 mb-3" /><h3 className="font-semibold text-lg">Visual Analytics</h3><p className="text-sm text-slate-400 mt-1">Understand spending habits with interactive charts.</p></div>
          <div className="p-6 bg-slate-900 rounded-xl border border-slate-800"><Shield className="w-8 h-8 text-emerald-400 mb-3" /><h3 className="font-semibold text-lg">Smart Budgets</h3><p className="text-sm text-slate-400 mt-1">Set category limits and stay on target.</p></div>
        </div>
      </main>
    </div>
  );
}
