import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Star, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--color-cream)' }}>
      {/* Navbar */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-50 border-b"
        style={{ 
          backgroundColor: 'rgba(255, 253, 247, 0.85)', 
          backdropFilter: 'blur(16px)',
          borderColor: 'var(--color-stone-200)' 
        }}
      >
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div 
              className="h-9 w-9 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-3"
              style={{ backgroundColor: 'var(--color-warm-100)' }}
            >
              <Star className="h-5 w-5" style={{ color: 'var(--color-warm-500)' }} />
            </div>
            <span className="text-xl font-bold" style={{ fontFamily: 'Fraunces, serif', color: 'var(--color-stone-800)' }}>
              Rate<span style={{ color: 'var(--color-warm-500)' }}>It</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <>
                <div 
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm"
                  style={{ backgroundColor: 'var(--color-stone-100)' }}
                >
                  <div 
                    className="h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ 
                      backgroundColor: user.role === 'SYSTEM_ADMIN' ? 'var(--color-coral)' : 
                                       user.role === 'STORE_OWNER' ? 'var(--color-sage)' : 'var(--color-ocean)' 
                    }}
                  >
                    {user.name?.charAt(0)?.toUpperCase()}
                  </div>
                  <span className="font-medium" style={{ color: 'var(--color-stone-700)' }}>
                    {user.name?.split(' ')[0]}
                  </span>
                  <span 
                    className="text-[10px] uppercase tracking-wider font-semibold px-1.5 py-0.5 rounded"
                    style={{ 
                      backgroundColor: user.role === 'SYSTEM_ADMIN' ? 'var(--color-coral-light)' : 
                                       user.role === 'STORE_OWNER' ? 'var(--color-sage-light)' : 'var(--color-ocean-light)',
                      color: user.role === 'SYSTEM_ADMIN' ? 'var(--color-coral)' : 
                             user.role === 'STORE_OWNER' ? 'var(--color-sage)' : 'var(--color-ocean)' 
                    }}
                  >
                    {user.role?.replace('_', ' ')}
                  </span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 text-sm font-medium px-3.5 py-1.5 rounded-full transition-colors"
                  style={{ backgroundColor: 'var(--color-coral-light)', color: 'var(--color-coral)' }}
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Logout
                </motion.button>
              </>
            ) : (
              <>
                <Link 
                  to="/login"
                  className="text-sm font-medium px-4 py-2 rounded-full transition-all hover:bg-stone-100"
                  style={{ color: 'var(--color-stone-600)' }}
                >
                  Sign In
                </Link>
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                  <Link 
                    to="/register"
                    className="text-sm font-bold px-5 py-2 rounded-full text-white transition-all shadow-md hover:shadow-lg"
                    style={{ backgroundColor: 'var(--color-stone-800)' }}
                  >
                    Get Started →
                  </Link>
                </motion.div>
              </>
            )}
          </div>

          {/* Mobile toggle */}
          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden border-t px-5 pb-4"
              style={{ borderColor: 'var(--color-stone-200)' }}
            >
              {user ? (
                <div className="flex flex-col gap-2 pt-3">
                  <span className="text-sm font-medium" style={{ color: 'var(--color-stone-600)' }}>
                    {user.name} · {user.role?.replace('_', ' ')}
                  </span>
                  <button onClick={handleLogout} className="text-sm font-medium text-left" style={{ color: 'var(--color-coral)' }}>
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2 pt-3">
                  <Link to="/login" className="text-sm font-medium" onClick={() => setMobileOpen(false)}>Sign In</Link>
                  <Link to="/register" className="text-sm font-bold" onClick={() => setMobileOpen(false)}>Get Started</Link>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Page content */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer 
        className="border-t py-8 mt-12"
        style={{ borderColor: 'var(--color-stone-200)', backgroundColor: 'var(--color-warm-50)' }}
      >
        <div className="flex justify-center">
          <p className="text-sm" style={{ color: 'var(--color-stone-400)' }}>
            © 2026 RateIt. Crafted with care.
          </p>
         
        </div>
      </footer>
    </div>
  );
};

export default Layout;
