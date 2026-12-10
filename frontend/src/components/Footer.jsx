import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import Newsletter from './Newsletter.jsx';
const cats = ['Digital Marketing', 'Google Ads', 'Meta Ads', 'Web Development', 'Data Analytics', 'Business', 'Graphic Design'];
export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-4">
        <div><div className="flex items-center gap-2 text-white"><span className="w-9 h-9 rounded-lg bg-brand-600 flex items-center justify-center"><GraduationCap size={20} /></span><span className="font-display font-bold text-xl">SkillUp</span></div><p className="text-sm mt-4 leading-relaxed">Practical online courses that help you get hired, get promoted, or grow your business. Learn by doing, with real projects.</p></div>
        <div><h4 className="text-white font-semibold mb-3">Categories</h4><ul className="space-y-2 text-sm">{cats.map(c => <li key={c}><Link className="hover:text-white" to={`/courses?category=${encodeURIComponent(c)}`}>{c}</Link></li>)}</ul></div>
        <div><h4 className="text-white font-semibold mb-3">Platform</h4><ul className="space-y-2 text-sm"><li><Link className="hover:text-white" to="/courses">All Courses</Link></li><li><Link className="hover:text-white" to="/dashboard">Student Dashboard</Link></li><li><Link className="hover:text-white" to="/">Home</Link></li></ul></div>
        <div><h4 className="text-white font-semibold mb-3">Stay updated</h4><p className="text-sm mb-3">New courses and offers, once a month.</p><Newsletter compact /></div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-400">© {new Date().getFullYear()} SkillUp. Demo learning platform — no real payments are processed.</div>
    </footer>
  );
}
