import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Star, Users, Award, Briefcase, PlayCircle, CheckCircle2, Megaphone, Code2, BarChart3, Palette, TrendingUp, PenTool } from 'lucide-react';
import { api } from '../services/api.js';
import { fallbackCourses } from '../data/fallbackCourses.js';
import CourseCard from '../components/CourseCard.jsx';
import Newsletter from '../components/Newsletter.jsx';
const catIcons = { 'Digital Marketing': Megaphone, 'Google Ads': Search, 'Meta Ads': TrendingUp, 'Web Development': Code2, 'Data Analytics': BarChart3, 'Business': Briefcase, 'Graphic Design': Palette };
const testimonials = [
  { name: 'Rahul Verma', role: 'Performance Marketer, Delhi', text: 'I went from running random ads to managing a ₹20 lakh monthly budget. The Meta Ads course paid for itself in the first month.', rating: 5 },
  { name: 'Sneha Patel', role: 'Junior Web Developer, Pune', text: 'The MERN course is genuinely project-based. I built three apps for my portfolio and got my first developer job within two months.', rating: 5 },
  { name: 'Amit Joshi', role: 'Data Analyst, Bengaluru', text: 'Clear, practical and in Hindi + English where it mattered. I cleared my analytics interview using the exact SQL and Power BI projects from the course.', rating: 5 }
];
export default function Home() {
  const [courses, setCourses] = useState(fallbackCourses);
  useEffect(() => { api.getCourses().then(r => setCourses(r.data)).catch(() => {}); }, []);
  const featured = courses.filter(c => c.isFeatured).slice(0, 3);
  const best = courses.filter(c => c.isBestSeller).slice(0, 4);
  const cats = [...new Set(courses.map(c => c.category))];
  return (
    <div>
      <section className="bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-white/10 text-brand-100 text-xs font-semibold px-3 py-1.5 rounded-full">25,000+ learners • 4.8 average rating</span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold leading-tight mt-5">Learn skills that get you hired — and paid more.</h1>
            <p className="text-slate-300 mt-4 text-lg leading-relaxed">Practical online courses in digital marketing, web development, data analytics and design. Real projects, expert instructors, lifetime access.</p>
            <div className="flex flex-wrap gap-3 mt-8"><Link to="/courses" className="bg-brand-600 hover:bg-brand-500 text-white font-semibold px-6 py-3 rounded-lg">Explore Courses</Link><Link to="/dashboard" className="bg-white text-navy-900 font-semibold px-6 py-3 rounded-lg">My Learning</Link></div>
            <div className="flex gap-8 mt-10 text-sm"><div><p className="font-display font-bold text-2xl">12</p><p className="text-slate-400">Expert courses</p></div><div><p className="font-display font-bold text-2xl">25,000+</p><p className="text-slate-400">Learners</p></div><div><p className="font-display font-bold text-2xl">4.8 / 5</p><p className="text-slate-400">Average rating</p></div></div>
          </div>
          <div className="relative"><img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop" alt="Students learning online" className="rounded-2xl w-full h-80 lg:h-96 object-cover" /><div className="absolute bottom-4 left-4 bg-white text-slate-800 rounded-xl px-4 py-3 shadow-lg flex items-center gap-3"><PlayCircle className="text-brand-600" /><div><p className="text-sm font-semibold">Next batch starts Monday</p><p className="text-xs text-slate-500">Lifetime access • Certificate included</p></div></div></div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">Popular categories</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mt-6">{cats.map(c => { const Icon = catIcons[c] || PenTool; return <Link key={c} to={`/courses?category=${encodeURIComponent(c)}`} className="border border-slate-200 rounded-xl p-4 hover:border-brand-500 hover:shadow-md transition text-center"><Icon className="mx-auto text-brand-600" size={24} /><p className="text-sm font-semibold text-navy-900 mt-2">{c}</p><p className="text-xs text-slate-500">{courses.filter(x => x.category === c).length} courses</p></Link>; })}</div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-14">
        <div className="flex items-end justify-between"><h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">Featured courses</h2><Link to="/courses" className="text-brand-600 font-semibold text-sm">View all →</Link></div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">{featured.map(c => <CourseCard key={c.slug} course={c} />)}</div>
      </section>

      <section className="bg-slate-50 py-14"><div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900">Best-selling courses</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">{best.map(c => <CourseCard key={c.slug} course={c} />)}</div>
      </div></section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid md:grid-cols-3 gap-6">
        {[{ icon: Award, t: 'Certificate on completion', d: 'Shareable certificates for LinkedIn and your resume.' }, { icon: Users, t: 'Learn from industry experts', d: 'Instructors who actually do the work, not just teach it.' }, { icon: Briefcase, t: 'Career-focused projects', d: 'Every course ends with a portfolio project you can show employers.' }].map(x => <div key={x.t} className="border border-slate-200 rounded-2xl p-6"><x.icon className="text-brand-600" size={28} /><h3 className="font-display font-semibold text-navy-900 mt-3">{x.t}</h3><p className="text-sm text-slate-600 mt-2 leading-relaxed">{x.d}</p></div>)}
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-14">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-900 text-center">What students say</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-8">{testimonials.map(t => <blockquote key={t.name} className="border border-slate-200 rounded-2xl p-6"><div className="flex text-amber-500">{Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div><p className="text-slate-700 mt-3 leading-relaxed">“{t.text}”</p><footer className="mt-4"><p className="font-semibold text-navy-900 text-sm">{t.name}</p><p className="text-xs text-slate-500">{t.role}</p></footer></blockquote>)}</div>
        <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-slate-600"><span className="flex items-center gap-2"><CheckCircle2 className="text-emerald-600" size={16} /> Lifetime access</span><span className="flex items-center gap-2"><CheckCircle2 className="text-emerald-600" size={16} /> Certificate included</span><span className="flex items-center gap-2"><CheckCircle2 className="text-emerald-600" size={16} /> Learn at your own pace</span><span className="flex items-center gap-2"><CheckCircle2 className="text-emerald-600" size={16} /> Demo checkout — no real payment</span></div>
      </section>

      <section className="bg-navy-900 py-14"><div className="max-w-7xl mx-auto px-4 sm:px-6 text-center"><h2 className="font-display text-2xl sm:text-3xl font-bold text-white">Get new courses &amp; offers in your inbox</h2><p className="text-slate-300 mt-2 text-sm">Once a month. No spam.</p><div className="mt-6"><Newsletter /></div></div></section>
    </div>
  );
}
