import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { PatientProvider } from './contexts/PatientContext';
import Header from './components/layout/Header';
import Navbar from './components/layout/Navbar';
import HomePage from './pages/HomePage';
import PatientsPage from './pages/PatientsPage';
import AboutPage from './pages/AboutPage';
import NotFoundPage from './pages/NotFoundPage';

/**
 * ScrollToTop Component
 * Scrolls to top on route change for better navigation experience
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
};

/**
 * AnimatedRoutes Component
 * Wraps routes with AnimatePresence for smooth page transitions
 */
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/patients" element={<PatientsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AnimatePresence>
  );
};

/**
 * App Component
 * Main application component with routing and context providers
 */
function App() {
  return (
    <Router>
      <PatientProvider>
        <ScrollToTop />
        <div className="min-h-screen bg-gray-50">
          <Header />
          <Navbar />
          <main className="pb-12">
            <AnimatedRoutes />
          </main>
          
          {/* Footer */}
          <footer className="bg-white border-t border-gray-200 py-6">
            <div className="container mx-auto px-4 text-center text-gray-600">
              <p className="text-sm">
                © {new Date().getFullYear()} Jarurat Care. All rights reserved.
              </p>
              <p className="text-xs mt-1 text-gray-500">
                Premium Patient Records Dashboard
              </p>
            </div>
          </footer>
        </div>
      </PatientProvider>
    </Router>
  );
}

export default App;

