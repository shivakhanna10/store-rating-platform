import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { addStoreSchema } from '../utils/validation';
import api from '../utils/api';
import { X } from 'lucide-react';

const AddStoreModal = ({ isOpen, onClose, onSuccess }) => {
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(addStoreSchema)
  });

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      setError('');
      await api.post('/admin/stores', data);
      reset();
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add store');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-card w-full max-w-lg rounded-xl shadow-lg border border-border p-6 relative my-8">
        <button onClick={onClose} className="absolute right-4 top-4 text-muted-foreground hover:text-foreground">
          <X className="h-5 w-5" />
        </button>
        
        <h2 className="text-xl font-bold mb-6">Add New Store & Owner</h2>
        
        {error && (
          <div className="mb-4 p-3 bg-destructive/10 text-destructive rounded-lg text-sm">
            {typeof error === 'string' ? error : JSON.stringify(error)}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          {/* Store Details Section */}
          <div>
            <h3 className="font-semibold border-b border-border pb-2 mb-3">Store Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Store Name</label>
                <input {...register('name')} className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm" />
                {errors.name && <p className="text-destructive text-xs mt-1">{errors.name.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Store Email</label>
                <input {...register('email')} className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm" />
                {errors.email && <p className="text-destructive text-xs mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Store Address</label>
                <input {...register('address')} className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm" />
                {errors.address && <p className="text-destructive text-xs mt-1">{errors.address.message}</p>}
              </div>
            </div>
          </div>

          {/* Owner Details Section */}
          <div>
            <h3 className="font-semibold border-b border-border pb-2 mb-3">Owner Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Owner Name</label>
                <input {...register('ownerName')} className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm" />
                {errors.ownerName && <p className="text-destructive text-xs mt-1">{errors.ownerName.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Owner Email</label>
                <input {...register('ownerEmail')} className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm" />
                {errors.ownerEmail && <p className="text-destructive text-xs mt-1">{errors.ownerEmail.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Owner Password</label>
                <input type="password" {...register('ownerPassword')} className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm" />
                {errors.ownerPassword && <p className="text-destructive text-xs mt-1">{errors.ownerPassword.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Owner Address</label>
                <input {...register('ownerAddress')} className="w-full bg-background border border-border rounded-lg px-3 py-2 text-sm" />
                {errors.ownerAddress && <p className="text-destructive text-xs mt-1">{errors.ownerAddress.message}</p>}
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg text-sm hover:bg-muted font-medium transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium disabled:opacity-50">
              {loading ? 'Adding...' : 'Add Store'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStoreModal;
