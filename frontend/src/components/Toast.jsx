import { useStudent } from '../context/StudentContext.jsx';
export default function Toast() { const { toast } = useStudent(); if (!toast) return null; return <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-navy-900 text-white text-sm font-medium px-5 py-3 rounded-full shadow-lg">{toast}</div>; }
