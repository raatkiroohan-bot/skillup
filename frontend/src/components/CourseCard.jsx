import { Link } from 'react-router-dom';
import { Star, Users, Clock, BarChart3 } from 'lucide-react';
import { inr } from '../services/api.js';
export default function CourseCard({ course }) {
  return (
    <article className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition flex flex-col">
      <Link to={`/courses/${course.slug}`}><img src={course.thumbnail} alt={course.title} className="w-full h-44 object-cover" loading="lazy" /></Link>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between text-xs"><span className="bg-brand-50 text-brand-700 font-semibold px-2.5 py-1 rounded-full">{course.category}</span><span className="flex items-center gap-1 text-amber-500 font-semibold"><Star size={14} fill="currentColor" /> {course.rating}</span></div>
        <Link to={`/courses/${course.slug}`}><h3 className="font-display font-semibold text-navy-900 mt-3 leading-snug hover:text-brand-600">{course.title}</h3></Link>
        <p className="text-sm text-slate-500 mt-1 line-clamp-2">{course.description}</p>
        <p className="text-sm text-slate-600 mt-3">by <span className="font-medium text-slate-800">{course.instructor?.name}</span></p>
        <div className="flex items-center gap-4 text-xs text-slate-500 mt-3"><span className="flex items-center gap-1"><Clock size={13} /> {course.duration?.split('•')[0]}</span><span className="flex items-center gap-1"><BarChart3 size={13} /> {course.level}</span><span className="flex items-center gap-1"><Users size={13} /> {Number(course.students).toLocaleString('en-IN')}</span></div>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100"><div><span className="font-display font-bold text-lg text-navy-900">{inr(course.price)}</span>{course.mrp ? <span className="text-sm text-slate-400 line-through ml-2">{inr(course.mrp)}</span> : null}</div><Link to={`/checkout/${course.slug}`} className="bg-navy-900 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-brand-600">Enroll Now</Link></div>
      </div>
    </article>
  );
}
