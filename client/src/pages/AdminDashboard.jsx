import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import Button from '../components/common/Button';
import api from '../services/api';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [listData, setListData] = useState([]);
  const [listLoading, setListLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchStats = async () => {
    try {
      const res = await api.get('/dashboard/admin');
      if (res.data.success) {
        setStats(res.data.data.stats);
      }
    } catch (err) {
      console.error("Failed to fetch admin stats", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchData = async () => {
    setListLoading(true);
    setError(null);
    try {
      let endpoint = '';
      if (activeTab === 'users') endpoint = '/users';
      if (activeTab === 'programs') endpoint = '/programs';
      if (activeTab === 'schedule') endpoint = '/schedules';
      if (activeTab === 'trainers') endpoint = '/trainers';
      
      const res = await api.get(endpoint);
      if (res.data.success) {
        setListData(res.data.data);
      }
    } catch (err) {
      console.error(`Failed to fetch ${activeTab}`, err);
      setError(`Failed to load ${activeTab}. Please try again.`);
    } finally {
      setListLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    if (activeTab === 'overview') return;
    fetchData();
  }, [activeTab]);

  const handleDelete = async (id) => {
    if (!window.confirm(`Are you sure you want to delete this ${activeTab.slice(0, -1)}?`)) return;

    try {
      let endpoint = '';
      if (activeTab === 'programs') endpoint = `/programs/${id}`;
      if (activeTab === 'trainers') endpoint = `/trainers/${id}`;
      if (activeTab === 'schedule') endpoint = `/schedules/${id}`;
      
      const res = await api.delete(endpoint);
      if (res.data.success) {
        toast.success(`${activeTab.slice(0, -1)} deleted successfully!`);
        fetchData(); // Refresh list
        fetchStats(); // Refresh counts
      }
    } catch (err) {
      console.error("Delete failed", err);
      toast.error(err.response?.data?.message || "Delete failed");
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-white">Loading...</div>;

  return (
    <div className="pt-24 pb-12 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center mb-12">
          <h1 className="text-4xl font-heading font-black text-white uppercase italic">
            Admin <span className="text-primary">Portal</span>
          </h1>
          <Button variant="outline" size="sm">Download Report</Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-dark-paper p-6 rounded-xl border border-white/10">
            <h3 className="text-gray-400 text-sm uppercase font-bold tracking-wider mb-2">Total Users</h3>
            <p className="text-3xl font-bold text-white">{stats?.totalUsers || 0}</p>
          </div>
          <div className="bg-dark-paper p-6 rounded-xl border border-white/10">
            <h3 className="text-gray-400 text-sm uppercase font-bold tracking-wider mb-2">Active Members</h3>
            <p className="text-3xl font-bold text-white">{stats?.activeMembers || 0}</p>
          </div>
          <div className="bg-dark-paper p-6 rounded-xl border border-white/10">
            <h3 className="text-gray-400 text-sm uppercase font-bold tracking-wider mb-2">Total Bookings</h3>
            <p className="text-3xl font-bold text-white">{stats?.totalBookings || 0}</p>
          </div>
          <div className="bg-dark-paper p-6 rounded-xl border border-white/10">
            <h3 className="text-gray-400 text-sm uppercase font-bold tracking-wider mb-2">Total Revenue</h3>
            <p className="text-3xl font-bold text-primary">${(stats?.totalRevenue || 0).toLocaleString()}</p>
          </div>
        </div>

        {/* Management Section */}
        <div className="bg-dark-paper rounded-xl border border-white/10 overflow-hidden">
          <div className="flex border-b border-white/10 overflow-x-auto">
            {['Overview', 'Users', 'Programs', 'Trainers', 'Schedule'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`px-8 py-4 font-bold uppercase tracking-wider text-sm whitespace-nowrap transition-colors ${
                  activeTab === tab.toLowerCase()
                    ? 'bg-primary text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          
          <div className="p-8 min-h-[400px]">
            {error && (
              <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded mb-6 text-sm text-center">
                {error}
              </div>
            )}
            
            {activeTab === 'overview' && (
              <div className="text-center text-gray-400 py-12">
                <i className="fas fa-chart-line text-6xl mb-4 opacity-50 text-primary"></i>
                <h3 className="text-xl font-bold text-white mb-2">Quick Actions</h3>
                <div className="flex justify-center gap-4 mt-6">
                  <Button to="/admin/add-program" size="sm">Add Program</Button>
                  <Button to="/admin/add-trainer" size="sm">Add Trainer</Button>
                  <Button to="/admin/add-schedule" size="sm">Create Schedule</Button>
                </div>
              </div>
            )}
            
            {activeTab !== 'overview' && (
              <div className="overflow-x-auto">
                {listLoading ? (
                  <div className="text-center py-12 text-gray-400">Loading {activeTab}...</div>
                ) : (
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-gray-400 uppercase text-xs font-bold tracking-widest">
                        {activeTab === 'users' && (
                          <>
                            <th className="pb-4 px-4 font-normal">User</th>
                            <th className="pb-4 px-4 font-normal">Role</th>
                            <th className="pb-4 px-4 font-normal">Membership</th>
                            <th className="pb-4 px-4 font-normal">Actions</th>
                          </>
                        )}
                        {activeTab === 'programs' && (
                          <>
                            <th className="pb-4 px-4 font-normal">Program</th>
                            <th className="pb-4 px-4 font-normal">Category</th>
                            <th className="pb-4 px-4 font-normal">Intensity</th>
                            <th className="pb-4 px-4 text-right font-normal">Actions</th>
                          </>
                        )}
                        {activeTab === 'trainers' && (
                          <>
                            <th className="pb-4 px-4 font-normal">Trainer</th>
                            <th className="pb-4 px-4 font-normal">Specialization</th>
                            <th className="pb-4 px-4 font-normal">Rating</th>
                            <th className="pb-4 px-4 text-right font-normal">Actions</th>
                          </>
                        )}
                        {activeTab === 'schedule' && (
                          <>
                            <th className="pb-4 px-4 font-normal">Class</th>
                            <th className="pb-4 px-4 font-normal">Time</th>
                            <th className="pb-4 px-4 font-normal">Occupancy</th>
                            <th className="pb-4 px-4 text-right font-normal">Actions</th>
                          </>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-sm">
                      {listData.map((item, i) => (
                        <tr key={item._id || i} className="group hover:bg-white/10 transition-colors">
                          {activeTab === 'users' && (
                            <>
                              <td className="py-4 px-4">
                                <div className="text-white font-bold">{item.name}</div>
                                <div className="text-gray-400 text-xs">{item.email}</div>
                              </td>
                              <td className="py-4 px-4 text-gray-300 uppercase text-xs">{item.role}</td>
                              <td className="py-4 px-4">
                                <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${item.membership?.status === 'active' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                                  {item.membership?.plan || 'Free'}
                                </span>
                              </td>
                              <td className="py-4 px-4 text-right">
                                <button className="text-primary hover:underline font-bold">Edit</button>
                              </td>
                            </>
                          )}
                          {activeTab === 'programs' && (
                            <>
                              <td className="py-4 px-4 text-white font-bold">{item.title}</td>
                              <td className="py-4 px-4 text-gray-400">{item.category}</td>
                              <td className="py-4 px-4 text-gray-400 uppercase text-xs font-bold tracking-wider">{item.level}</td>
                              <td className="py-4 px-4 text-right">
                                <div className="flex justify-end gap-3">
                                  <button 
                                    onClick={() => navigate(`/admin/edit-program/${item._id}`)}
                                    className="text-xs font-black uppercase text-gray-400 hover:text-white transition-colors"
                                  >
                                    Update
                                  </button>
                                  <button 
                                    onClick={() => handleDelete(item._id)}
                                    className="text-xs font-black uppercase text-red-500 hover:text-red-400 transition-colors"
                                  >
                                    Delete
                                  </button>
                                </div>
                              </td>
                            </>
                          )}
                          {activeTab === 'trainers' && (
                            <>
                              <td className="py-4 px-4">
                                <div className="flex items-center gap-3">
                                  <img src={item.image} alt={item.name} className="w-8 h-8 rounded-full object-cover border border-white/10" />
                                  <div className="text-white font-bold">{item.name}</div>
                                </div>
                              </td>
                              <td className="py-4 px-4 text-gray-400">{item.specialization?.slice(0, 2).join(', ')}</td>
                              <td className="py-4 px-4 text-primary font-bold">⭐ {item.rating}</td>
                              <td className="py-4 px-4 text-right">
                                <div className="flex justify-end gap-3">
                                  <button 
                                    onClick={() => navigate(`/admin/edit-trainer/${item._id}`)}
                                    className="text-xs font-black uppercase text-gray-400 hover:text-white transition-colors"
                                  >
                                    Update
                                  </button>
                                  <button 
                                    onClick={() => handleDelete(item._id)}
                                    className="text-xs font-black uppercase text-red-500 hover:text-red-400 transition-colors"
                                  >
                                    Delete
                                  </button>
                                </div>
                              </td>
                            </>
                          )}
                          {activeTab === 'schedule' && (
                            <>
                              <td className="py-4 px-4">
                                <div className="text-white font-bold">{item.program?.title}</div>
                                <div className="text-primary text-[10px] uppercase font-bold tracking-widest">{item.trainer?.name}</div>
                              </td>
                              <td className="py-4 px-4">
                                <div className="text-gray-300 font-medium">{new Date(item.date).toLocaleDateString()}</div>
                                <div className="text-[10px] text-gray-500 uppercase">{item.startTime} - {item.endTime}</div>
                              </td>
                              <td className="py-4 px-4">
                                <div className="h-1 w-20 bg-white/10 rounded-full overflow-hidden mb-1">
                                  <div className="h-full bg-primary" style={{ width: `${(item.enrolled / item.capacity) * 100}%` }}></div>
                                </div>
                                <div className="text-[9px] text-gray-500 uppercase font-bold">{item.enrolled}/{item.capacity} slots</div>
                              </td>
                              <td className="py-4 px-4 text-right">
                                <div className="flex justify-end gap-3">
                                  <button 
                                    onClick={() => navigate(`/admin/edit-schedule/${item._id}`)}
                                    className="text-xs font-black uppercase text-gray-400 hover:text-white transition-colors"
                                  >
                                    Update
                                  </button>
                                  <button 
                                    onClick={() => handleDelete(item._id)}
                                    className="text-xs font-black uppercase text-red-500 hover:text-red-400 transition-colors"
                                  >
                                    Delete
                                  </button>
                                </div>
                              </td>
                            </>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                {!listLoading && listData.length === 0 && (
                  <div className="text-center py-12 text-gray-500">No {activeTab} found.</div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
