import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, Clock, PlayCircle, User } from 'lucide-react';
import { api } from '../services/api.js';
import { fallbackCourses } from '../data/fallbackCourses.js';
import { useStudent } from '../context/StudentContext.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
const demoEnrollments = [
  { _id: 'enr_demo1', enrollmentId: 'EN-DEMO001', courseSlug: 'performance-marketing-mastery', courseTitle: 'Performance Marketing Mastery', thumbnail: fallbackCourses[0].thumbnail, progress: 65, completedLessons: 27, totalLessons: 48, status: 'in-progress' },
  { _id: 'enr_demo2', enrollmentId: 'EN-DEMO002', courseSlug: 'full-stack-web-development-mern', courseTitle: 'Full-Stack Web Development with MERN', thumbnail: fallbackCourses[3].thumbnail, progress: 100, completedLessons: 61, totalLessons: 61, status: 'completed' }
];
export default function Dashboard() {
  const { student, loginDemo, showToast } = useStudent();
  const [email, setEmail] = useState(student?.email || '');
  const [enrollments, setEnrollments] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const load = async (em) => {
    if (!em) { setEnrollments([]); setLoaded(true); return; }
    try { const r = await api.getEnrollments(em); setEnrollments(r.data); }
    catch { setEnrollments(em.toLowerCase() === 'demo@skillup.in' ? demoEnrollments : []); }
    setLoaded(true);
  };
  useEffect(() => { if (student?.email) { setEmail(student.email); load(student.email); } else setLoaded(true); }, [student]);
  const useDemo = () => { const s = loginDemo(); setEmail(s.email); load(s.email); };
  const markLesson = async (enr) => {
    const next = Math.min(100, enr.progress + Math.ceil(100 / Math.max(1, enr.totalLessons)));
    try { const r = await api.updateProgress(enr._id, next); setEnrollments(prev => prev.map(x => x._id === enr._id ? r.data : x)); }
    catch { setEnrollments(prev => prev.map(x => x._id === enr._id ? { ...x, progress: next, completedLessons: Math.min(x.totalLessons, x.completedLessons + 1), status: next >= 100 ? 'completed' : 'in-progress' } : x)); }
    showToast(next >= 100 ? 'Course completed! 🎉' : 'Progress updated');
  };
  const enrolled = enrollments.length;
  const inProgress = enrollments.filter(e => e.status === 'in-progress').length;
  const completed = enrollments.filter(e => e.status === 'completed').length;
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="font-display text-3xl font-bold text-navy-900">Student Dashboard</h1><p className="text-slate-600 mt-1">Track your learning, pick up where you left off.</p></div>
        {!student && <button onClick={useDemo} className="bg-brand-600 text-white font-semibold px-5 py-2.5 rounded-lg text-sm">Load demo student (demo@skillup.in)</button>}
      </div>
      {student ? (
        <div className="flex items-center gap-4 bg-slate-50 border border-slate-200 rounded-2xl p-5 mt-6"><span className="w-12 h-12 rounded-full bg-navy-900 text-white flex items-center justify-center"><User size={22} /></span><div><p className="font-semibold text-navy-900">{student.name}</p><p className="text-sm text-slate-500">{student.email}{student.phone ? ` • ${student.phone}` : ''}</p></div></div>
      ) : (
        <form onSubmit={e => { e.preventDefault(); if (email) load(email); }} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 mt-6 flex flex-col sm:flex-row gap-3"><input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter the email you enrolled with" className="flex-1 border border-slate-300 rounded-lg px-4 py-2.5 text-sm" /><button className="bg-navy-900 text-white font-semibold px-5 py-2.5 rounded-lg text-sm">View My Courses</button></form>
      )}
      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="border border-slate-200 rounded-2xl p-5 text-center"><BookOpen className="mx-auto text-brand-600" /><p className="font-display text-2xl font-bold text-navy-900 mt-2">{enrolled}</p><p className="text-xs text-slate-500">Enrolled courses</p></div>
        <div className="border border-slate-200 rounded-2xl p-5 text-center"><Clock className="mx-auto text-amber-500" /><p className="font-display text-2xl font-bold text-navy-900 mt-2">{inProgress}</p><p className="text-xs text-slate-500">In progress</p></div>
        <div className="border border-slate-200 rounded-2xl p-5 text-center"><CheckCircle2 className="mx-auto text-emerald-600" /><p className="font-display text-2xl font-bold text-navy-900 mt-2">{completed}</p><p className="text-xs text-slate-500">Completed</p></div>
      </div>
      {!loaded ? <p className="text-slate-500 py-10">Loading…</p> : enrollments.length === 0 ? (
        <div className="text-center border border-dashed border-slate-300 rounded-2xl py-16 mt-8"><p className="font-display font-semibold text-navy-900 text-lg">No courses yet</p><p className="text-slate-500 text-sm mt-1">Enroll in a course and it will appear here with your progress.</p><Link to="/courses" className="inline-block bg-brand-600 text-white font-semibold px-6 py-3 rounded-lg mt-5 text-sm">Browse Courses</Link></div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">{enrollments.map(enr => (
          <article key={enr._id} className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
            <img src={enr.thumbnail} alt={enr.courseTitle} className="w-full h-40 object-cover" />
            <div className="p-5">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${enr.status === 'completed' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{enr.status === 'completed' ? 'Completed' : enr.status === 'in-progress' ? 'In progress' : 'Enrolled'}</span>
              <h3 className="font-display font-semibold text-navy-900 mt-3">{enr.courseTitle}</h3>
              <p className="text-xs text-slate-500 mt-1">{enr.completedLessons || 0} of {enr.totalLessons || 0} lessons • {enr.progress}% complete</p>
              <div className="mt-3"><ProgressBar value={enr.progress} /></div>
              <div className="flex gap-2 mt-4"><Link to={`/courses/${enr.courseSlug}`} className="flex-1 text-center bg-navy-900 text-white text-sm font-semibold py-2.5 rounded-lg flex items-center justify-center gap-1.5"><PlayCircle size={15} /> Continue Learning</Link>{enr.status !== 'completed' && <button onClick={() => markLesson(enr)} className="border border-slate-300 text-sm font-semibold px-3 rounded-lg hover:border-brand-600 hover:text-brand-600">+1 Lesson</button>}</div>
            </div>
          </article>))}
        </div>
      )}
      <p className="text-xs text-slate-400 mt-8">Demo dashboard — no login required. Progress is stored via the API (or locally if the API is unreachable).</p>
    </div>
  );
}
