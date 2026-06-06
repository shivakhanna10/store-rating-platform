import { useState, useEffect } from 'react';
import api from '../utils/api';
import { Star, Users as UsersIcon, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const OwnerDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/owner/dashboard');
        setDashboardData(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return (
    <div className="flex justify-center items-center h-[60vh]">
      <div className="h-10 w-10 border-3 border-stone-200 border-t-stone-600 rounded-full animate-spin" />
    </div>
  );
  if (!dashboardData) return (
    <div className="max-w-xl mx-auto text-center py-20">
      <p className="text-lg font-medium" style={{ color: 'var(--color-stone-500)' }}>No store found for this account.</p>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-5 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold mb-1" style={{ fontFamily: 'Fraunces, serif', color: 'var(--color-stone-800)' }}>
          {dashboardData.storeName}
        </h1>
        <p className="text-[15px]" style={{ color: 'var(--color-stone-500)' }}>
          Your store's performance at a glance
        </p>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ y: -3 }}
          className="p-6 rounded-2xl border transition-shadow hover:shadow-md"
          style={{ backgroundColor: 'white', borderColor: 'var(--color-stone-200)' }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium mb-1" style={{ color: 'var(--color-stone-500)' }}>Average Rating</p>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold" style={{ fontFamily: 'Fraunces, serif', color: 'var(--color-amber)' }}>
                  {dashboardData.averageRating.toFixed(1)}
                </span>
                <span className="text-sm font-medium" style={{ color: 'var(--color-stone-400)' }}>/ 5.0</span>
              </div>
              <div className="flex gap-1 mt-2">
                {[1,2,3,4,5].map(s => (
                  <motion.div key={s} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 + s * 0.08, type: 'spring', stiffness: 400 }}>
                    <Star className="h-5 w-5" style={{ 
                      color: s <= Math.round(dashboardData.averageRating) ? 'var(--color-amber)' : 'var(--color-stone-200)',
                      fill: s <= Math.round(dashboardData.averageRating) ? 'var(--color-amber)' : 'transparent'
                    }} />
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="h-14 w-14 rounded-2xl flex items-center justify-center" style={{ backgroundColor: 'var(--color-amber-light)' }}>
              <TrendingUp className="h-7 w-7" style={{ color: 'var(--color-amber)' }} />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ y: -3 }}
          className="p-6 rounded-2xl border transition-shadow hover:shadow-md"
          style={{ backgroundColor: 'white', borderColor: 'var(--color-stone-200)' }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium mb-1" style={{ color: 'var(--color-stone-500)' }}>Total Reviews</p>
              <span className="text-4xl font-bold" style={{ fontFamily: 'Fraunces, serif', color: 'var(--color-ocean)' }}>
                {dashboardData.ratings.length}
              </span>
              <p className="text-sm mt-1" style={{ color: 'var(--color-stone-400)' }}>
                {dashboardData.ratings.length === 1 ? 'person' : 'people'} rated your store
              </p>
            </div>
            <div className="h-14 w-14 rounded-2xl flex items-center justify-center" style={{ backgroundColor: 'var(--color-ocean-light)' }}>
              <UsersIcon className="h-7 w-7" style={{ color: 'var(--color-ocean)' }} />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Ratings Table */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-2xl border overflow-hidden shadow-sm"
        style={{ backgroundColor: 'white', borderColor: 'var(--color-stone-200)' }}
      >
        <div className="px-6 py-4 border-b flex items-center justify-between" style={{ borderColor: 'var(--color-stone-200)', backgroundColor: 'var(--color-stone-50)' }}>
          <h3 className="font-bold" style={{ fontFamily: 'Fraunces, serif', color: 'var(--color-stone-700)' }}>
            All Reviews
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b" style={{ borderColor: 'var(--color-stone-100)' }}>
                <th className="px-6 py-3 text-left text-xs uppercase tracking-wider font-semibold" style={{ color: 'var(--color-stone-500)' }}>Reviewer</th>
                <th className="px-6 py-3 text-left text-xs uppercase tracking-wider font-semibold" style={{ color: 'var(--color-stone-500)' }}>Email</th>
                <th className="px-6 py-3 text-right text-xs uppercase tracking-wider font-semibold" style={{ color: 'var(--color-stone-500)' }}>Rating</th>
              </tr>
            </thead>
            <tbody>
              {dashboardData.ratings.length === 0 ? (
                <tr>
                  <td colSpan="3" className="px-6 py-16 text-center" style={{ color: 'var(--color-stone-400)' }}>
                    <div className="text-4xl mb-3">🌟</div>
                    <p className="font-medium">No ratings yet</p>
                    <p className="text-sm mt-1">Ratings will appear here as customers review your store</p>
                  </td>
                </tr>
              ) : (
                dashboardData.ratings.map((rating, i) => (
                  <motion.tr
                    key={rating.ratingId}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b last:border-0 hover:bg-stone-50 transition-colors"
                    style={{ borderColor: 'var(--color-stone-100)' }}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div 
                          className="h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                          style={{ backgroundColor: 'var(--color-ocean)' }}
                        >
                          {rating.user.name?.charAt(0)?.toUpperCase()}
                        </div>
                        <span className="font-medium" style={{ color: 'var(--color-stone-800)' }}>{rating.user.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4" style={{ color: 'var(--color-stone-500)' }}>{rating.user.email}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-bold"
                        style={{ backgroundColor: 'var(--color-amber-light)', color: 'var(--color-amber)' }}
                      >
                        <Star className="h-3.5 w-3.5 fill-current" />
                        {rating.value}
                      </div>
                    </td>
                  </motion.tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
};

export default OwnerDashboard;
