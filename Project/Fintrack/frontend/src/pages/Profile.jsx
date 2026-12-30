import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    const updated = { ...user, name };
    setUser(updated);
    localStorage.setItem('user', JSON.stringify(updated));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-lg space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Profile</h1>
      <form onSubmit={handleSave} className="bg-white p-6 rounded-xl border border-slate-200 space-y-4">
        <div><label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label><input value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" /></div>
        <div><label className="block text-sm font-medium text-slate-700 mb-1">Email</label><input disabled value={user?.email || ''} className="w-full px-3 py-2 border rounded-lg text-sm bg-slate-50 text-slate-500" /></div>
        <button type="submit" className="px-5 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700">Save Profile</button>
        {saved && <p className="text-sm text-emerald-600">Profile updated.</p>}
      </form>
    </div>
  );
}
