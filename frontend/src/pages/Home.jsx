import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Star, ArrowRight, Sparkles, Shield, BarChart3, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div style={{ backgroundColor: 'var(--color-cream)' }}>
      
      {/* Hero */}
      <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-36">
 
 
        <div className="max-w-6xl mx-auto px-5 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
          

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-[1.1]"
              style={{ fontFamily: 'Fraunces, serif', color: 'var(--color-stone-900)' }}
            >
              Every store has
              <br />
              a story.{' '}
              <span className="relative inline-block">
                <span style={{ color: 'var(--color-warm-500)' }}>Rate it.</span>
                <motion.svg
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 12" fill="none"
                >
                  <motion.path
                    d="M2 8C30 4 60 2 100 4C140 6 170 3 198 6"
                    stroke="var(--color-warm-400)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
                  />
                </motion.svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg md:text-xl mb-10 max-w-xl mx-auto leading-relaxed"
              style={{ color: 'var(--color-stone-500)' }}
            >
              Discover amazing local stores, share honest reviews, and help your community 
              find the very best around them.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              {user ? (
                <motion.button
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => navigate(user.role === 'SYSTEM_ADMIN' ? '/admin' : user.role === 'STORE_OWNER' ? '/owner' : '/stores')}
                  className="px-8 py-4 text-white font-bold rounded-2xl text-base shadow-lg hover:shadow-xl transition-shadow flex items-center gap-2"
                  style={{ backgroundColor: 'var(--color-stone-800)' }}
                >
                  Go to Dashboard
                  <ArrowRight className="h-5 w-5" />
                </motion.button>
              ) : (
                <>
                  <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}>
                    <Link 
                      to="/register"
                      className="inline-flex items-center gap-2 px-8 py-4 text-white font-bold rounded-2xl text-base shadow-lg hover:shadow-xl transition-shadow"
                      style={{ backgroundColor: 'var(--color-stone-800)' }}
                    >
                      Start Rating 
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      to="/login"
                      className="inline-flex items-center gap-2 px-8 py-4 font-bold rounded-2xl text-base border-2 transition-colors"
                      style={{ borderColor: 'var(--color-stone-300)', color: 'var(--color-stone-700)' }}
                    >
                      Sign In
                    </Link>
                  </motion.div>
                </>
              )}
            </motion.div>
          </div>

        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-5" style={{ backgroundColor: 'var(--color-warm-50)' }}>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: 'Fraunces, serif', color: 'var(--color-stone-800)' }}>
              Built for everyone
            </h2>
            <p className="text-lg max-w-md mx-auto" style={{ color: 'var(--color-stone-500)' }}>
              Whether you're a shopper, store owner, or admin — we've got you covered.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Star,
                title: 'Rate & Discover',
                desc: 'Browse hundreds of stores, leave honest ratings from 1-5 stars, and see what others think.',
                color: 'var(--color-warm-500)',
                bg: 'var(--color-warm-100)',
                light: 'var(--color-warm-50)'
              },
              {
                icon: BarChart3,
                title: 'Owner Insights',
                desc: 'Store owners get a private dashboard showing who rated them and their average score in real-time.',
                color: 'var(--color-sage)',
                bg: 'var(--color-sage-light)',
                light: '#F5FBF7'
              },
              {
                icon: Shield,
                title: 'Admin Control',
                desc: 'Full platform management — add stores, users, and admins. See stats. Keep everything running smooth.',
                color: 'var(--color-ocean)',
                bg: 'var(--color-ocean-light)',
                light: '#F5F9FF'
              }
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="p-8 rounded-3xl border transition-shadow hover:shadow-lg cursor-default"
                style={{ backgroundColor: feature.light, borderColor: feature.bg }}
              >
                <div 
                  className="h-14 w-14 rounded-2xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: feature.bg }}
                >
                  <feature.icon className="h-7 w-7" style={{ color: feature.color }} />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: 'Fraunces, serif', color: 'var(--color-stone-800)' }}>
                  {feature.title}
                </h3>
                <p className="leading-relaxed text-[15px]" style={{ color: 'var(--color-stone-500)' }}>
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="py-20 px-5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-10 md:p-16 rounded-[32px] border relative overflow-hidden"
            style={{ backgroundColor: 'var(--color-stone-800)', borderColor: 'var(--color-stone-700)' }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 opacity-10" 
              style={{ background: 'var(--color-warm-400)', filter: 'blur(80px)' }} />
            <div className="absolute bottom-0 left-0 w-48 h-48 opacity-10" 
              style={{ background: 'var(--color-ocean)', filter: 'blur(60px)' }} />
            
            <div className="relative z-10">
              <div className="flex justify-center gap-1 mb-6">
                {[1,2,3,4,5].map(s => (
                  <motion.div
                    key={s}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + s * 0.1, type: 'spring', stiffness: 300 }}
                  >
                    <Star className="h-8 w-8" style={{ color: 'var(--color-amber)', fill: 'var(--color-amber)' }} />
                  </motion.div>
                ))}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4" style={{ fontFamily: 'Fraunces, serif' }}>
                "Finally, a platform that makes store ratings simple and fair."
              </h3>
              <p className="text-stone-400 text-sm">
                — Happy store owners & customers everywhere
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-5 mb-4">
        <div className="max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Fraunces, serif' }}>
              Ready to get started?
            </h2>
            
            {!user && (
              <motion.div whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 px-8 py-4 text-white font-bold rounded-2xl shadow-lg"
                  style={{ backgroundColor: 'var(--color-warm-500)' }}
                >
                  Create Free Account <ArrowRight className="h-5 w-5" />
                </Link>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
