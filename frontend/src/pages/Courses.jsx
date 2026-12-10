import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { api } from '../services/api.js';
import { fallbackCourses } from '../data/fallbackCourses.js';
import CourseCard from '../components/CourseCard.jsx';
const CATS = ['All', 'Digital Marketing', 'Google Ads', 'Meta Ads', 'Web Development', 'Data Analytics', 'Business', 'Graphic Design'];
export default function Courses() {
  const [params, setParams] = useSearchParams();
  const [courses, setCourses] = useState(fallbackCourses);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(params.get('category') || 'All');
  const [maxPrice, setMaxPrice] = useState(6000);
  const [sort, setSort] = useState('popular');
  useEffect(() => { api.getCourses({ category: category === 'All' ? '' : category, search, maxPrice, sort }).then(r => setCourses(r.data)).catch(() => {}); }, [category, search, maxPrice, sort]);
  const filtered = useMemo(() => {
    let list = [...courses];
    if (category !== 'All') list = list.filter(c => c.category === category);
    if (search) { const q = search.toLowerCase(); list = list.filter(c => (c.title + c.description + c.category).toLowerCase().includes(q)); }
    list = list.filter(c => c.price <= maxPrice);
    if (sort === 'price-low') list.sort((a, b) => a.price - b.price); else if (sort === 'price-high') list.sort((a, b) => b.price - a.price); else if (sort === 'rating') list.sort((a, b) => b.rating - a.rating); else list.sort((a, b) => b.students - a.students);
    return list;
  }, [courses, category, search, maxPrice, sort]);
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="font-display text-3xl font-bold text-navy-900">All courses</h1>
      <p className="text-slate-600 mt-2">{filtered.length} courses • Practical, project-based learning</p>
      <div className="flex flex-col lg:flex-row gap-3 mt-6">
        <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search courses, e.g. Meta Ads" className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500" /></div>
        <select value={sort} onChange={e => setSort(e.target.value)} className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm bg-white"><option value="popular">Most popular</option><option value="rating">Highest rated</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select>
        <label className="flex items-center gap-2 text-sm border border-slate-300 rounded-lg px-3 py-2.5 bg-white">Max price: ₹{maxPrice.toLocaleString('en-IN')}<input type="range" min={2000} max={6000} step={500} value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} /></label>
      </div>
      <div className="flex flex-wrap gap-2 mt-4">{CATS.map(c => <button key={c} onClick={() => { setCategory(c); setParams(c === 'All' ? {} : { category: c }); }} className={`text-sm font-medium px-4 py-2 rounded-full border ${category === c ? 'bg-navy-900 text-white border-navy-900' : 'border-slate-300 text-slate-600 hover:border-navy-900'}`}>{c}</button>)}</div>
      {filtered.length === 0 ? <p className="text-center text-slate-500 py-16">No courses match your filters. Try widening the price range.</p> : <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">{filtered.map(c => <CourseCard key={c.slug} course={c} />)}</div>}
    </div>
  );
}
