import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { addUserSchema } from '../utils/validation';
import api from '../utils/api';
import { X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AddUserModal = ({ isOpen, onClose, onSuccess }) => {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(addUserSchema)
  });

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      setError('');
      await api.post('/admin/users', data);
      reset();
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add user');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = `w-full border rounded-xl px-4 py-3 text-[15px] transition-all outline-none focus:ring-2 focus:border-transparent placeholder:text-stone-400`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(4px)' }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="w-full max-w-md rounded-3xl shadow-xl border p-7 relative"
            style={{ backgroundColor: 'white', borderColor: 'var(--color-stone-200)' }}
            onClick={e => e.stopPropagation()}
          >
            <button onClick={onClose} className="absolute right-5 top-5 p-1 rounded-lg hover:bg-stone-100 transition-colors" style={{ color: 'var(--color-stone-400)' }}>
              <X className="h-5 w-5" />
            </button>

            <h2 className="text-xl font-bold mb-6" style={{ fontFamily: 'Fraunces, serif', color: 'var(--color-stone-800)' }}>
               Add New User
            </h2>

            {error && (
              <div className="mb-5 p-3 rounded-xl text-sm font-medium" style={{ backgroundColor: 'var(--color-coral-light)', color: 'var(--color-coral)' }}>
                {typeof error === 'string' ? error : JSON.stringify(error)}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--color-stone-700)' }}>Name</label>
                <input {...register('name')} className={inputClass} placeholder="Full name (20-60 chars)"
                  style={{ borderColor: errors.name ? 'var(--color-coral)' : 'var(--color-stone-200)' }} />
                {errors.name && <p className="text-xs mt-1 font-medium" style={{ color: 'var(--color-coral)' }}>{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--color-stone-700)' }}>Email</label>
                <input {...register('email')} className={inputClass} placeholder="user@example.com"
                  style={{ borderColor: errors.email ? 'var(--color-coral)' : 'var(--color-stone-200)' }} />
                {errors.email && <p className="text-xs mt-1 font-medium" style={{ color: 'var(--color-coral)' }}>{errors.email.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--color-stone-700)' }}>Password</label>
                <input type="password" {...register('password')} className={inputClass} placeholder="8-16 chars, 1 uppercase, 1 special"
                  style={{ borderColor: errors.password ? 'var(--color-coral)' : 'var(--color-stone-200)' }} />
                {errors.password && <p className="text-xs mt-1 font-medium" style={{ color: 'var(--color-coral)' }}>{errors.password.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--color-stone-700)' }}>Address</label>
                <input {...register('address')} className={inputClass} placeholder="Street address"
                  style={{ borderColor: errors.address ? 'var(--color-coral)' : 'var(--color-stone-200)' }} />
                {errors.address && <p className="text-xs mt-1 font-medium" style={{ color: 'var(--color-coral)' }}>{errors.address.message}</p>}
              </div>
              <div className="relative">
                <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--color-stone-700)' }}>Role</label>
                <select {...register('role')} className={`${inputClass} appearance-none cursor-pointer`}
                  style={{ borderColor: 'var(--color-stone-200)' }}>
                  <option value="NORMAL">Normal User</option>
                  <option value="SYSTEM_ADMIN">System Admin</option>
                </select>
                <ChevronDown className="absolute right-3 bottom-3.5 h-4 w-4 pointer-events-none" style={{ color: 'var(--color-stone-400)' }} />
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button type="button" onClick={onClose} className="px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-stone-100 transition-colors" style={{ color: 'var(--color-stone-600)' }}>
                  Cancel
                </button>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={loading}
                  className="px-5 py-2.5 text-white rounded-xl text-sm font-bold disabled:opacity-60 shadow-md"
                  style={{ backgroundColor: 'var(--color-stone-800)' }}>
                  {loading ? 'Adding...' : 'Add User'}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AddUserModal;
