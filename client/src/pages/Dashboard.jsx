import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import api from '../services/api';
import { formatDate } from '../utils';

const Dashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/dashboard/user');
        if (res.data.success) {
          setData(res.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch dashboard data", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-white">Loading...</div>;

  return (
    <div className="pt-24 pb-12 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
          <div>
            <h1 className="text-4xl font-heading font-black text-white mb-2 uppercase">
              Welcome, <span className="text-primary">{user?.name}</span>
            </h1>
            <p className="text-gray-400">Track your progress and manage your bookings.</p>
          </div>
          <div className="mt-4 md:mt-0 bg-dark-paper px-6 py-3 rounded-lg border border-white/10">
            <span className="text-gray-400 text-sm uppercase tracking-wider block mb-1">Membership Status</span>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${user?.membership?.status === 'active' ? 'bg-green-500' : 'bg-red-500'}`}></span>
              <span className="text-white font-bold uppercase">{user?.membership?.plan || 'None'}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Stats */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-dark-paper p-6 rounded-xl border border-white/10">
              <h3 className="text-xl font-heading font-bold text-white mb-6">Quick Stats</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-dark p-4 rounded-lg">
                  <span className="block text-3xl font-bold text-white mb-1">{data?.stats?.totalBookings || 0}</span>
                  <span className="text-xs text-gray-400 uppercase tracking-wider">Bookings</span>
                </div>
                <div className="bg-dark p-4 rounded-lg">
                  <span className="block text-3xl font-bold text-white mb-1">{data?.stats?.activeBookings || 0}</span>
                  <span className="text-xs text-gray-400 uppercase tracking-wider">Active</span>
                </div>
              </div>
            </div>

            <div className="bg-dark-paper p-6 rounded-xl border border-white/10">
              <h3 className="text-xl font-heading font-bold text-white mb-6">Profile</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-400 uppercase font-bold">Email</label>
                  <p className="text-white">{user?.email}</p>
                </div>
                <div>
                  <label className="text-xs text-gray-400 uppercase font-bold">Phone</label>
                  <p className="text-white">{user?.phone || 'Not set'}</p>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-4">Edit Profile</Button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-dark-paper p-6 rounded-xl border border-white/10">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-heading font-bold text-white">Upcoming Classes</h3>
                <Button size="sm" to="/schedule">Book Class</Button>
              </div>
              
              {data?.bookings && data.bookings.length > 0 ? (
                <div className="space-y-4">
                  {data.bookings.map(booking => (
                    <div key={booking._id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                      <div>
                        <h4 className="font-bold text-white">{booking.schedule?.program?.title || 'Class'}</h4>
                        <p className="text-primary text-sm">{formatDate(booking.schedule?.date)} • {booking.schedule?.startTime}</p>
                      </div>
                      <span className="text-xs bg-green-500/20 text-green-500 px-2 py-1 rounded uppercase font-bold">{booking.status}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 border-2 border-dashed border-white/5 rounded-lg">
                  <p className="text-gray-500 mb-4">No upcoming classes booked.</p>
                  <Button variant="ghost" size="sm" to="/schedule">Check Schedule</Button>
                </div>
              )}
            </div>

            <div className="bg-dark-paper p-6 rounded-xl border border-white/10">
              <h3 className="text-xl font-heading font-bold text-white mb-6">Payment History</h3>
               {data?.payments && data.payments.length > 0 ? (
                <div className="space-y-4">
                  {data.payments.map(payment => (
                    <div key={payment._id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5 hover:border-primary/30 transition-all group">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                          💵
                        </div>
                        <div>
                          <h4 className="text-white font-bold">{payment.description}</h4>
                          <p className="text-xs text-gray-500 uppercase tracking-widest">{payment.transactionId}</p>
                          <p className="text-xs text-gray-400">{formatDate(payment.createdAt)}</p>
                        </div>
                      </div>
                      <div className="text-right flex flex-col items-end gap-1">
                        <p className="text-white font-bold text-xl">${payment.amount}</p>
                        <div className="flex gap-2">
                          {payment.isPaid && (
                            <span className="text-[10px] px-2 py-0.5 rounded font-black uppercase bg-primary text-white">Paid</span>
                          )}
                          <span className={`text-[10px] px-2 py-0.5 rounded font-black uppercase ${payment.status === 'completed' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'}`}>
                            {payment.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No payment history.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
