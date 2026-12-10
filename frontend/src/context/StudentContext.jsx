import { createContext, useContext, useState, useEffect } from 'react';
const Ctx = createContext(null);
export function StudentProvider({ children }) {
  const [student, setStudent] = useState(() => { try { return JSON.parse(localStorage.getItem('skillup_student') || 'null'); } catch { return null; } });
  const [toast, setToast] = useState('');
  useEffect(() => { if (student) localStorage.setItem('skillup_student', JSON.stringify(student)); }, [student]);
  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3500); };
  const loginDemo = () => { const s = { name: 'Demo Student', email: 'demo@skillup.in', phone: '9876543210' }; setStudent(s); return s; };
  return <Ctx.Provider value={{ student, setStudent, toast, showToast, loginDemo }}>{children}</Ctx.Provider>;
}
export const useStudent = () => useContext(Ctx);
