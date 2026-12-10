import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Star, Users, Clock, BarChart3, CheckCircle2, PlayCircle, Globe, Award } from 'lucide-react';
import { api, inr } from '../services/api.js';
import { fallbackCourses } from '../data/fallbackCourses.js';
import CourseCard from '../components/CourseCard.jsx';
export default function CourseDetail() {
  const { slug } = useParams();
  const [course, setCourse] = useState(() => fallbackCourses.find(c => c.slug === slug));
  const [all, setAll] = useState(fallbackCourses);
  useEffect(() => { api.getCourse(slug).then(r => setCourse(r.data)).catch(() => {}); api.getCourses().then(r => setAll(r.data)).catch(() => {}); }, [slug]);
  if (!course) return <p className="max-w-7xl mx-auto px-4 py-24 text-center text-slate-500">Course not found.</p>;
  const related = all.filter(c => c.category === course.category && c.slug !== course.slug).slice(0, 3);
  const totalLessons = (course.curriculum || []).reduce((s, m) => s + m.lessons, 0);
  return (
    <div>
      <section className="bg-navy-900 text-white"><div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <span className="bg-brand-600 text-xs font-semibold px-3 py-1 rounded-full">{course.category} • {course.level}</span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold mt-4 leading-tight">{course.title}</h1>
          <p className="text-slate-300 mt-3 leading-relaxed">{course.description}</p>
          <div className="flex flex-wrap gap-5 text-sm mt-5 text-slate-300"><span className="flex items-center gap-1.5 text-amber-400"><Star size={16} fill="currentColor" /> {course.rating} rating</span><span className="flex items-center gap-1.5"><Users size={16} /> {Number(course.students).toLocaleString('en-IN')} students</span><span className="flex items-center gap-1.5"><Clock size={16} /> {course.duration}</span><span className="flex items-center gap-1.5"><Globe size={16} /> {course.language}</span></div>
          <div className="flex items-center gap-3 mt-6"><img src={course.instructor?.avatar} alt={course.instructor?.name} className="w-12 h-12 rounded-full object-cover" /><div><p className="font-semibold">{course.instructor?.name}</p><p className="text-xs text-slate-400">{course.instructor?.role}</p></div></div>
        </div>
        <div className="bg-white text-slate-800 rounded-2xl p-5 h-fit lg:sticky lg:top-24">
          <img src={course.thumbnail} alt={course.title} className="rounded-xl w-full h-44 object-cover" />
          <div className="flex items-baseline gap-2 mt-4"><span className="font-display text-3xl font-bold text-navy-900">{inr(course.price)}</span>{course.mrp && <span className="text-slate-400 line-through">{inr(course.mrp)}</span>}<span className="text-emerald-600 text-sm font-semibold">{course.mrp ? Math.round((1 - course.price / course.mrp) * 100) + '% off' : ''}</span></div>
          <Link to={`/checkout/${course.slug}`} className="block text-center bg-brand-600 hover:bg-brand-700 text-white font-semibold py-3 rounded-lg mt-4">Enroll Now</Link>
          <ul className="text-sm text-slate-600 space-y-2 mt-4"><li className="flex gap-2"><Award size={16} className="text-brand-600 shrink-0" /> Certificate on completion</li><li className="flex gap-2"><PlayCircle size={16} className="text-brand-600 shrink-0" /> {totalLessons} lessons • Lifetime access</li><li className="flex gap-2"><BarChart3 size={16} className="text-brand-600 shrink-0" /> {course.level} level</li></ul>
          <p className="text-xs text-slate-400 mt-4">Demo checkout — no real payment is processed.</p>
        </div>
      </div></section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2">
          <h2 className="font-display text-2xl font-bold text-navy-900">What you'll learn</h2>
          <div className="grid sm:grid-cols-2 gap-3 mt-4">{(course.outcomes || []).map(o => <p key={o} className="flex gap-2 text-sm text-slate-700"><CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" /> {o}</p>)}</div>
          <h2 className="font-display text-2xl font-bold text-navy-900 mt-10">Curriculum</h2>
          <div className="border border-slate-200 rounded-2xl divide-y mt-4">{(course.curriculum || []).map((m, i) => <div key={m.title} className="flex items-center justify-between px-5 py-4"><div className="flex items-center gap-3"><span className="w-8 h-8 rounded-full bg-brand-50 text-brand-700 text-sm font-bold flex items-center justify-center">{i + 1}</span><div><p className="font-medium text-navy-900 text-sm">{m.title}</p><p className="text-xs text-slate-500">{m.lessons} lessons</p></div></div><span className="text-xs text-slate-500">{m.duration}</span></div>)}</div>
          <h2 className="font-display text-2xl font-bold text-navy-900 mt-10">About the instructor</h2>
          <div className="flex gap-4 mt-4 border border-slate-200 rounded-2xl p-5"><img src={course.instructor?.avatar} alt={course.instructor?.name} className="w-16 h-16 rounded-full object-cover" /><div><p className="font-semibold text-navy-900">{course.instructor?.name}</p><p className="text-sm text-brand-600">{course.instructor?.role}</p><p className="text-sm text-slate-600 mt-1 leading-relaxed">{course.instructor?.bio}</p></div></div>
        </div>
        <aside><h3 className="font-display font-bold text-navy-900">Related courses</h3><div className="space-y-4 mt-4">{related.map(c => <CourseCard key={c.slug} course={c} />)}</div></aside>
      </section>
    </div>
  );
}
