import { useState } from 'react';
import { api } from '../services/api.js';
import { useStudent } from '../context/StudentContext.jsx';
export default function Newsletter({ compact = false }) {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const { showToast } = useStudent();
  const submit = async (e) => { e.preventDefault(); try { const r = await api.subscribeNewsletter(email); setMsg(r.message); showToast(r.message); setEmail(''); } catch (err) { setMsg(err.message); } };
  return (
    <form onSubmit={submit} className={compact ? 'flex gap-2' : 'flex flex-col sm:flex-row gap-3 max-w-lg mx-auto'}>
      <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" className="flex-1 rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500" />
      <button className="bg-brand-600 text-white font-semibold px-5 py-3 rounded-lg text-sm hover:bg-brand-700 whitespace-nowrap">Subscribe</button>
      {msg && !compact && <p className="text-sm text-emerald-600 sm:w-full">{msg}</p>}
    </form>
  );
}
