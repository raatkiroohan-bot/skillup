import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { api, inr } from '../services/api.js';
import { fallbackCourses } from '../data/fallbackCourses.js';
import { useStudent } from '../context/StudentContext.jsx';
export default function Checkout() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { student, setStudent, showToast } = useStudent();
  const [course, setCourse] = useState(() => fallbackCourses.find(c => c.slug === slug));
  const [form, setForm] = useState({ name: student?.name || '', email: student?.email || '', phone: student?.phone || '', paymentMethod: 'UPI' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  useEffect(() => { api.getCourse(slug).then(r => setCourse(r.data)).catch(() => {}); }, [slug]);
  if (!course) return <p className="max-w-7xl mx-auto px-4 py-24 text-center text-slate-500">Course not found.</p>;
  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = 'Please enter your full name';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Please enter a valid email address';
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, '').slice(-10))) e.phone = 'Please enter a valid 10-digit Indian mobile number';
    setErrors(e); return Object.keys(e).length === 0;
  };
  const submit = async (e) => {
    e.preventDefault(); if (!validate()) return; setSubmitting(true);
    try {
      const res = await api.createOrder({ name: form.name, email: form.email, phone: form.phone, courseId: course._id, courseSlug: course.slug, paymentMethod: form.paymentMethod });
      setStudent({ name: form.name, email: form.email, phone: form.phone });
      showToast('Enrollment successful!');
      navigate(`/enrollment-success/${res.orderId}`);
    } catch (err) { showToast(err.message); setErrors({ submit: err.message }); } finally { setSubmitting(false); }
  };
  const field = (key, label, type = 'text', placeholder = '') => (
    <div><label className="block text-sm font-medium text-slate-700 mb-1">{label}</label><input type={type} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} placeholder={placeholder} className={`w-full border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 ${errors[key] ? 'border-red-500' : 'border-slate-300'}`} />{errors[key] && <p className="text-red-600 text-xs mt-1">{errors[key]}</p>}</div>
  );
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-display text-3xl font-bold text-navy-900">Checkout</h1><p className="text-slate-600 mt-1 text-sm">Demo checkout — no real payment is processed.</p>
      <div className="grid lg:grid-cols-3 gap-8 mt-8">
        <form onSubmit={submit} className="lg:col-span-2 space-y-5 bg-white border border-slate-200 rounded-2xl p-6 h-fit">
          <h2 className="font-display font-semibold text-navy-900 text-lg">Your details</h2>
          {field('name', 'Full name', 'text', 'e.g. Priya Sharma')}
          {field('email', 'Email', 'email', 'you@example.com')}
          {field('phone', 'Phone number', 'tel', '10-digit mobile number')}
          <div><label className="block text-sm font-medium text-slate-700 mb-2">Demo payment method</label><div className="flex flex-wrap gap-2">{['UPI', 'Card', 'NetBanking'].map(m => <button type="button" key={m} onClick={() => setForm({ ...form, paymentMethod: m })} className={`px-4 py-2 rounded-lg border text-sm font-medium ${form.paymentMethod === m ? 'bg-navy-900 text-white border-navy-900' : 'border-slate-300 text-slate-600'}`}>{m} (Demo)</button>)}</div></div>
          {errors.submit && <p className="text-red-600 text-sm">{errors.submit}</p>}
          <button disabled={submitting} className="w-full bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg">{submitting ? 'Processing…' : `Place Order — ${inr(course.price)}`}</button>
          <p className="text-xs text-slate-500 flex items-center gap-1.5"><ShieldCheck size={14} className="text-emerald-600" /> Your details are only used to create your enrollment. No payment is taken.</p>
        </form>
        <aside className="bg-slate-50 border border-slate-200 rounded-2xl p-6 h-fit">
          <h2 className="font-display font-semibold text-navy-900">Order summary</h2>
          <img src={course.thumbnail} alt={course.title} className="rounded-xl w-full h-36 object-cover mt-4" />
          <p className="font-semibold text-navy-900 mt-3">{course.title}</p><p className="text-sm text-slate-500">{course.category} • {course.level} • {course.duration}</p>
          <div className="border-t border-slate-200 mt-4 pt-4 space-y-2 text-sm"><div className="flex justify-between"><span className="text-slate-600">Course price</span><span>{inr(course.price)}</span></div><div className="flex justify-between"><span className="text-slate-600">GST / taxes</span><span>Included</span></div><div className="flex justify-between font-bold text-navy-900 text-base pt-2 border-t"><span>Total</span><span>{inr(course.price)}</span></div></div>
          <Link to={`/courses/${course.slug}`} className="text-brand-600 text-sm font-medium block mt-4">← Back to course</Link>
        </aside>
      </div>
    </div>
  );
}
