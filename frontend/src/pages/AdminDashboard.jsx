import { useState, useEffect, useMemo } from 'react';
import api from '../utils/api';
import { Users, Store, Star, Plus, Search, ArrowUpDown, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AddUserModal from '../components/AddUserModal';
import AddStoreModal from '../components/AddStoreModal';

const StatCard = ({ icon: Icon, label, value, color, bg, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ y: -4 }}
    className="p-6 rounded-2xl border transition-shadow hover:shadow-md"
    style={{ backgroundColor: 'white', borderColor: 'var(--color-stone-200)' }}
  >
    <div className="flex items-center gap-4">
      <div className="h-12 w-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: bg }}>
        <Icon className="h-6 w-6" style={{ color }} />
      </div>
      <div>
        <p className="text-sm font-medium" style={{ color: 'var(--color-stone-500)' }}>{label}</p>
        <p className="text-3xl font-bold" style={{ fontFamily: 'Fraunces, serif', color: 'var(--color-stone-800)' }}>{value}</p>
      </div>
    </div>
  </motion.div>
);

const SortableHeader = ({ label, field, sortField, sortDir, onSort }) => (
  <th 
    className="px-5 py-3 font-semibold text-left cursor-pointer select-none group text-xs uppercase tracking-wider"
    style={{ color: 'var(--color-stone-500)' }}
    onClick={() => onSort(field)}
  >
    <div className="flex items-center gap-1">
      {label}
      <ArrowUpDown className={`h-3 w-3 transition-opacity ${sortField === field ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`}
        style={{ color: sortField === field ? 'var(--color-warm-500)' : 'var(--color-stone-400)' }}
      />
    </div>
  </th>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [isAddStoreOpen, setIsAddStoreOpen] = useState(false);

  // Sorting
  const [sortField, setSortField] = useState('name');
  const [sortDir, setSortDir] = useState('asc');

  const handleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
  };

  const fetchStats = async () => { try { setStats((await api.get('/admin/dashboard')).data); } catch (e) { console.error(e); } };
  const fetchUsers = async () => { try { setUsers((await api.get(`/admin/users?name=${search}${roleFilter ? `&role=${roleFilter}` : ''}`)).data); } catch (e) { console.error(e); } };
  const fetchStores = async () => { try { setStores((await api.get(`/admin/stores?name=${search}`)).data); } catch (e) { console.error(e); } };

  useEffect(() => {
    if (activeTab === 'dashboard') fetchStats();
    if (activeTab === 'users') fetchUsers();
    if (activeTab === 'stores') fetchStores();
  }, [activeTab, search, roleFilter]);

  const sortedUsers = useMemo(() => {
    return [...users].sort((a, b) => {
      const aVal = (a[sortField] || '').toString().toLowerCase();
      const bVal = (b[sortField] || '').toString().toLowerCase();
      return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    });
  }, [users, sortField, sortDir]);

  const sortedStores = useMemo(() => {
    return [...stores].sort((a, b) => {
      if (sortField === 'rating') return sortDir === 'asc' ? a.rating - b.rating : b.rating - a.rating;
      const aVal = (a[sortField] || '').toString().toLowerCase();
      const bVal = (b[sortField] || '').toString().toLowerCase();
      return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    });
  }, [stores, sortField, sortDir]);

  const tabs = [
    { id: 'dashboard', label: '📊 Overview' },
    { id: 'users', label: '👥 Users' },
    { id: 'stores', label: '🏪 Stores' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-5 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold mb-1" style={{ fontFamily: 'Fraunces, serif', color: 'var(--color-stone-800)' }}>
          Admin Dashboard
        </h1>
        <p className="text-[15px]" style={{ color: 'var(--color-stone-500)' }}>
          Manage your platform from one place
        </p>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1 mb-8 p-1 rounded-xl w-fit" style={{ backgroundColor: 'var(--color-stone-100)' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); setSearch(''); setRoleFilter(''); setSortField('name'); }}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.id ? 'shadow-sm' : 'hover:bg-white/50'
            }`}
            style={{ 
              backgroundColor: activeTab === tab.id ? 'white' : 'transparent',
              color: activeTab === tab.id ? 'var(--color-stone-800)' : 'var(--color-stone-500)'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Dashboard */}
      {activeTab === 'dashboard' && stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <StatCard icon={Users} label="Total Users" value={stats.totalUsers} color="var(--color-ocean)" bg="var(--color-ocean-light)" delay={0} />
          <StatCard icon={Store} label="Total Stores" value={stats.totalStores} color="var(--color-sage)" bg="var(--color-sage-light)" delay={0.1} />
          <StatCard icon={Star} label="Total Ratings" value={stats.totalRatings} color="var(--color-amber)" bg="var(--color-amber-light)" delay={0.2} />
        </div>
      )}

      {/* Users */}
      {activeTab === 'users' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="flex items-center gap-3 flex-wrap">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: 'var(--color-stone-400)' }} />
                <input
                  type="text" placeholder="Search by name, email, address..."
                  value={search} onChange={e => setSearch(e.target.value)}
                  className="border rounded-xl pl-10 pr-4 py-2.5 text-sm w-72 outline-none focus:ring-2 transition-all"
                  style={{ borderColor: 'var(--color-stone-200)', backgroundColor: 'white' }}
                />
              </div>
              <div className="relative">
                <select
                  value={roleFilter} onChange={e => setRoleFilter(e.target.value)}
                  className="border rounded-xl pl-3 pr-8 py-2.5 text-sm appearance-none outline-none focus:ring-2 transition-all cursor-pointer"
                  style={{ borderColor: 'var(--color-stone-200)', backgroundColor: 'white', color: 'var(--color-stone-700)' }}
                >
                  <option value="">All Roles</option>
                  <option value="NORMAL">Normal</option>
                  <option value="SYSTEM_ADMIN">Admin</option>
                  <option value="STORE_OWNER">Store Owner</option>
                </select>
                <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" style={{ color: 'var(--color-stone-400)' }} />
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              onClick={() => setIsAddUserOpen(true)}
              className="flex items-center gap-2 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-shadow"
              style={{ backgroundColor: 'var(--color-stone-800)' }}
            >
              <Plus className="h-4 w-4" /> Add User
            </motion.button>
          </div>

          <AddUserModal isOpen={isAddUserOpen} onClose={() => setIsAddUserOpen(false)} onSuccess={() => { fetchUsers(); fetchStats(); }} />

          <div className="rounded-2xl border overflow-hidden shadow-sm" style={{ backgroundColor: 'white', borderColor: 'var(--color-stone-200)' }}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead style={{ backgroundColor: 'var(--color-stone-50)' }}>
                  <tr className="border-b" style={{ borderColor: 'var(--color-stone-200)' }}>
                    <SortableHeader label="Name" field="name" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                    <SortableHeader label="Email" field="email" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                    <SortableHeader label="Role" field="role" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                    <th className="px-5 py-3 font-semibold text-left text-xs uppercase tracking-wider" style={{ color: 'var(--color-stone-500)' }}>Address</th>
                    <th className="px-5 py-3 font-semibold text-left text-xs uppercase tracking-wider" style={{ color: 'var(--color-stone-500)' }}>Rating</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedUsers.map((user, i) => (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b last:border-0 hover:bg-stone-50 transition-colors"
                      style={{ borderColor: 'var(--color-stone-100)' }}
                    >
                      <td className="px-5 py-4 font-medium" style={{ color: 'var(--color-stone-800)' }}>{user.name}</td>
                      <td className="px-5 py-4" style={{ color: 'var(--color-stone-600)' }}>{user.email}</td>
                      <td className="px-5 py-4">
                        <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                          style={{
                            backgroundColor: user.role === 'SYSTEM_ADMIN' ? 'var(--color-coral-light)' :
                                             user.role === 'STORE_OWNER' ? 'var(--color-sage-light)' : 'var(--color-ocean-light)',
                            color: user.role === 'SYSTEM_ADMIN' ? 'var(--color-coral)' :
                                   user.role === 'STORE_OWNER' ? 'var(--color-sage)' : 'var(--color-ocean)'
                          }}
                        >
                          {user.role?.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-5 py-4 max-w-[200px] truncate" style={{ color: 'var(--color-stone-500)' }}>{user.address}</td>
                      <td className="px-5 py-4">
                        {user.role === 'STORE_OWNER' ? (
                          <div className="flex items-center gap-1 font-bold" style={{ color: 'var(--color-amber)' }}>
                            <Star className="h-4 w-4 fill-current" />
                            {user.storeRating?.toFixed(1) || '0.0'}
                          </div>
                        ) : <span style={{ color: 'var(--color-stone-300)' }}>—</span>}
                      </td>
                    </motion.tr>
                  ))}
                  {sortedUsers.length === 0 && (
                    <tr><td colSpan="5" className="px-5 py-12 text-center" style={{ color: 'var(--color-stone-400)' }}>No users found</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}

      {/* Stores */}
      {activeTab === 'stores' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: 'var(--color-stone-400)' }} />
              <input
                type="text" placeholder="Search stores..."
                value={search} onChange={e => setSearch(e.target.value)}
                className="border rounded-xl pl-10 pr-4 py-2.5 text-sm w-72 outline-none focus:ring-2 transition-all"
                style={{ borderColor: 'var(--color-stone-200)', backgroundColor: 'white' }}
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              onClick={() => setIsAddStoreOpen(true)}
              className="flex items-center gap-2 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-shadow"
              style={{ backgroundColor: 'var(--color-stone-800)' }}
            >
              <Plus className="h-4 w-4" /> Add Store
            </motion.button>
          </div>

          <AddStoreModal isOpen={isAddStoreOpen} onClose={() => setIsAddStoreOpen(false)} onSuccess={() => { fetchStores(); fetchStats(); }} />

          <div className="rounded-2xl border overflow-hidden shadow-sm" style={{ backgroundColor: 'white', borderColor: 'var(--color-stone-200)' }}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead style={{ backgroundColor: 'var(--color-stone-50)' }}>
                  <tr className="border-b" style={{ borderColor: 'var(--color-stone-200)' }}>
                    <SortableHeader label="Store Name" field="name" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                    <SortableHeader label="Email" field="email" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                    <th className="px-5 py-3 font-semibold text-left text-xs uppercase tracking-wider" style={{ color: 'var(--color-stone-500)' }}>Address</th>
                    <SortableHeader label="Rating" field="rating" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                  </tr>
                </thead>
                <tbody>
                  {sortedStores.map((store, i) => (
                    <motion.tr
                      key={store.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b last:border-0 hover:bg-stone-50 transition-colors"
                      style={{ borderColor: 'var(--color-stone-100)' }}
                    >
                      <td className="px-5 py-4 font-medium" style={{ color: 'var(--color-stone-800)' }}>{store.name}</td>
                      <td className="px-5 py-4" style={{ color: 'var(--color-stone-600)' }}>{store.email}</td>
                      <td className="px-5 py-4 max-w-[200px] truncate" style={{ color: 'var(--color-stone-500)' }}>{store.address}</td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1 font-bold" style={{ color: 'var(--color-amber)' }}>
                          <Star className="h-4 w-4 fill-current" />
                          {store.rating.toFixed(1)}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                  {sortedStores.length === 0 && (
                    <tr><td colSpan="4" className="px-5 py-12 text-center" style={{ color: 'var(--color-stone-400)' }}>No stores found</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default AdminDashboard;
