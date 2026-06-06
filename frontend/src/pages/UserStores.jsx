import { useState, useEffect } from 'react';
import api from '../utils/api';
import { Star, MapPin, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const UserStores = () => {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [submittingId, setSubmittingId] = useState(null);

  const fetchStores = async () => {
    try {
      setLoading(true);
      const res = await api.get(`/user/stores?search=${search}`);
      setStores(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => fetchStores(), 400);
    return () => clearTimeout(timer);
  }, [search]);

  const handleRatingSubmit = async (storeId, value) => {
    try {
      setSubmittingId(storeId);
      await api.post(`/user/stores/${storeId}/rating`, { value });
      await fetchStores();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-5 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10"
      >
        <div>
          <h1 className="text-3xl font-bold mb-1" style={{ fontFamily: 'Fraunces, serif', color: 'var(--color-stone-800)' }}>
            Discover Stores
          </h1>
          <p className="text-[15px]" style={{ color: 'var(--color-stone-500)' }}>
            Browse, explore and rate your favorite local stores
          </p>
        </div>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5" style={{ color: 'var(--color-stone-400)' }} />
          <input
            type="text" placeholder="Search by name or address..."
            value={search} onChange={e => setSearch(e.target.value)}
            className="w-full border-2 rounded-2xl pl-12 pr-5 py-3 text-sm outline-none transition-all focus:shadow-md"
            style={{ borderColor: 'var(--color-stone-200)', backgroundColor: 'white' }}
          />
        </div>
      </motion.div>

      {/* Loading */}
      {loading && stores.length === 0 && (
        <div className="flex justify-center py-20">
          <div className="h-10 w-10 border-3 border-stone-200 border-t-stone-600 rounded-full animate-spin" />
        </div>
      )}

      {/* Empty */}
      {!loading && stores.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-20 rounded-3xl border"
          style={{ backgroundColor: 'white', borderColor: 'var(--color-stone-200)' }}
        >
          <div className="text-5xl mb-4">🔍</div>
          <p className="text-lg font-medium" style={{ color: 'var(--color-stone-600)' }}>No stores found</p>
          <p className="text-sm mt-1" style={{ color: 'var(--color-stone-400)' }}>Try a different search term</p>
        </motion.div>
      )}

      {/* Store Grid */}
      {stores.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {stores.map((store, i) => (
              <motion.div
                key={store.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="rounded-2xl border overflow-hidden flex flex-col transition-shadow hover:shadow-lg group"
                style={{ backgroundColor: 'white', borderColor: 'var(--color-stone-200)' }}
              >
                {/* Color bar at top */}
                <div className="h-1.5" style={{ 
                  background: `linear-gradient(90deg, var(--color-warm-400), var(--color-coral))`,
                  opacity: store.overallRating >= 4 ? 1 : store.overallRating >= 3 ? 0.6 : 0.3
                }} />

                <div className="p-6 flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-bold leading-snug group-hover:text-warm-600 transition-colors"
                      style={{ fontFamily: 'Fraunces, serif', color: 'var(--color-stone-800)' }}
                    >
                      {store.name}
                    </h3>
                    <div 
                      className="flex items-center gap-1 px-2.5 py-1 rounded-full text-sm font-bold shrink-0 ml-3"
                      style={{ backgroundColor: 'var(--color-amber-light)', color: 'var(--color-amber)' }}
                    >
                      <Star className="h-3.5 w-3.5 fill-current" />
                      {store.overallRating.toFixed(1)}
                    </div>
                  </div>

                  <div className="flex items-start gap-2 text-sm" style={{ color: 'var(--color-stone-500)' }}>
                    <MapPin className="h-4 w-4 mt-0.5 shrink-0" style={{ color: 'var(--color-stone-400)' }} />
                    <p className="line-clamp-2 leading-relaxed">{store.address}</p>
                  </div>
                </div>

                {/* Rating section */}
                <div className="px-6 py-4 border-t flex items-center justify-between"
                  style={{ borderColor: 'var(--color-stone-100)', backgroundColor: 'var(--color-stone-50)' }}
                >
                  <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--color-stone-500)' }}>
                    {store.userRating ? 'Your rating' : 'Rate this store'}
                  </span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map(star => (
                      <motion.button
                        whileHover={{ scale: 1.3 }}
                        whileTap={{ scale: 0.7 }}
                        key={star}
                        disabled={submittingId === store.id}
                        onClick={() => handleRatingSubmit(store.id, star)}
                        className="p-1 rounded-lg transition-colors disabled:opacity-50"
                      >
                        <Star className="h-5 w-5 transition-colors" style={{
                          color: store.userRating >= star ? 'var(--color-amber)' : 'var(--color-stone-300)',
                          fill: store.userRating >= star ? 'var(--color-amber)' : 'transparent'
                        }} />
                      </motion.button>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default UserStores;
