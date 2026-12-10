import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { GraduationCap, Menu, X, LayoutDashboard } from 'lucide-react';
import { useStudent } from '../context/StudentContext.jsx';
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { student } = useStudent();
  const link = ({ isActive }) => `text-sm font-medium ${isActive ? 'text-brand-600' : 'text-slate-600 hover:text-navy-900'}`;
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2"><span className="w-9 h-9 rounded-lg bg-navy-900 text-white flex items-center justify-center"><GraduationCap size={20} /></span><span className="font-display font-bold text-xl text-navy-900">Skill<span className="text-brand-600">Up</span></span></Link>
        <nav className="hidden md:flex items-center gap-8"><NavLink to="/" className={link}>Home</NavLink><NavLink to="/courses" className={link}>Courses</NavLink><NavLink to="/dashboard" className={link}>My Learning</NavLink></nav>
        <div className="hidden md:flex items-center gap-3">
          {student ? <span className="text-sm text-slate-600">Hi, {student.name.split(' ')[0]}</span> : null}
          <Link to="/dashboard" className="inline-flex items-center gap-2 bg-navy-900 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-navy-800"><LayoutDashboard size={16} /> Dashboard</Link>
          <Link to="/courses" className="bg-brand-600 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-brand-700">Explore Courses</Link>
        </div>
        <button className="md:hidden p-2 text-slate-700" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav className="md:hidden border-t px-4 py-3 flex flex-col gap-3 bg-white"><NavLink to="/" onClick={() => setOpen(false)} className={link}>Home</NavLink><NavLink to="/courses" onClick={() => setOpen(false)} className={link}>Courses</NavLink><NavLink to="/dashboard" onClick={() => setOpen(false)} className={link}>My Learning / Dashboard</NavLink></nav>}
    </header>
  );
}
