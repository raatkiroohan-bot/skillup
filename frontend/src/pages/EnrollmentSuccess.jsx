import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, LayoutDashboard } from 'lucide-react';
import { api, inr } from '../services/api.js';
export default function EnrollmentSuccess() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api.getOrder(orderId).then(r => setOrder(r.data)).catch(() => setError('Order not found. If you checked out in demo mode without the API running, your enrollment was saved locally — please visit your dashboard.')); }, [orderId]);
  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center">
      <CheckCircle2 size={64} className="text-emerald-500 mx-auto" />
      <h1 className="font-display text-3xl font-bold text-navy-900 mt-4">You're enrolled!</h1>
      <p className="text-slate-600 mt-2">Welcome to SkillUp. Your enrollment is confirmed and your course is ready in your dashboard.</p>
      <div className="bg-white border border-slate-200 rounded-2xl p-6 mt-8 text-left space-y-3">
        <div className="flex justify-between text-sm"><span className="text-slate-500">Order ID</span><span className="font-mono font-semibold text-navy-900">{orderId}</span></div>
        {order ? (<>
          <div className="flex justify-between text-sm"><span className="text-slate-500">Course</span><span className="font-medium text-navy-900 text-right">{order.course?.title}</span></div>
          <div className="flex justify-between text-sm"><span className="text-slate-500">Student</span><span className="font-medium">{order.customer?.name} ({order.customer?.email})</span></div>
          <div className="flex justify-between text-sm"><span className="text-slate-500">Payment</span><span>{order.paymentMethod} (Demo)</span></div>
          <div className="flex justify-between font-bold text-navy-900 pt-3 border-t"><span>Order total</span><span>{inr(order.total)} {order.currency}</span></div>
        </>) : error ? <p className="text-sm text-slate-500">{error}</p> : <p className="text-sm text-slate-500">Loading your order…</p>}
      </div>
      <Link to="/dashboard" className="inline-flex items-center gap-2 bg-navy-900 text-white font-semibold px-6 py-3 rounded-lg mt-8"><LayoutDashboard size={18} /> Go to My Dashboard</Link>
    </div>
  );
}
