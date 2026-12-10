import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { startBackendKeepAlive } from './services/api.js';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Toast from './components/Toast.jsx';
import Home from './pages/Home.jsx';
import Courses from './pages/Courses.jsx';
import CourseDetail from './pages/CourseDetail.jsx';
import Checkout from './pages/Checkout.jsx';
import EnrollmentSuccess from './pages/EnrollmentSuccess.jsx';
import Dashboard from './pages/Dashboard.jsx';
function ScrollToTop() { const { pathname } = useLocation(); useEffect(() => { window.scrollTo(0, 0); }, [pathname]); return null; }
export default function App() {
  useEffect(() => startBackendKeepAlive(), []);
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop /><Navbar />
      <main className="flex-1"><Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:slug" element={<CourseDetail />} />
        <Route path="/checkout/:slug" element={<Checkout />} />
        <Route path="/enrollment-success/:orderId" element={<EnrollmentSuccess />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<div className="max-w-7xl mx-auto px-4 py-24 text-center"><h1 className="font-display text-3xl font-bold text-navy-900">Page not found</h1><a href="/" className="text-brand-600 underline">Go home</a></div>} />
      </Routes></main>
      <Footer /><Toast />
    </div>
  );
}
