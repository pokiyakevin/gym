import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import Button from '../components/common/Button';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { cn } from '../utils';

const Schedule = () => {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [error, setError] = useState(null);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      const res = await api.get('/schedules');
      if (res.data.success) {
        setSchedules(res.data.data);
      }
    } catch (err) {
      setError("Failed to load schedule.");
    } finally {
      setLoading(false);
    }
  };

  const handleBook = async (scheduleId) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    try {
      const res = await api.post('/bookings', { schedule: scheduleId });
      if (res.data.success) {
        toast.success('Class booked successfully!');
        // Refresh schedule to update counts
        fetchSchedules();
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed');
    }
  };

  const filteredSchedules = schedules.filter(item => {
    const dayName = new Date(item.date).toLocaleDateString('en-US', { weekday: 'long' });
    return dayName === selectedDay;
  });

  if (loading) return <div className="text-center pt-32 text-white">Loading schedule...</div>;

  return (
    <div className="pt-24 pb-12 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-heading font-black text-white mb-6 uppercase italic">
            Class <span className="text-primary">Schedule</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Book your spot in our high-energy group classes. Space is limited!
          </p>
        </div>

        {/* Day Selector */}
        <div className="flex overflow-x-auto pb-4 mb-12 gap-2 hide-scrollbar justify-start md:justify-center">
          {days.map(day => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={cn(
                "px-6 py-3 rounded-lg font-bold uppercase tracking-wider text-sm transition-all whitespace-nowrap",
                selectedDay === day
                  ? 'bg-primary text-white shadow-lg shadow-primary/30'
                  : 'bg-dark-paper text-gray-400 hover:text-white hover:bg-white/10'
              )}
            >
              {day}
            </button>
          ))}
        </div>

        {error && <div className="text-red-500 text-center mb-8">{error}</div>}

        {/* Schedule List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredSchedules.length > 0 ? (
            filteredSchedules.map(item => (
              <div key={item._id} className="bg-dark-paper p-6 rounded-xl border border-white/5 hover:border-primary/50 transition-colors flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-6 w-full md:w-auto">
                  <div className="text-center min-w-[80px]">
                    <span className="block text-xl font-bold text-white">{item.startTime}</span>
                    <span className="text-sm text-gray-500">{item.program?.duration || 60} min</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold text-white mb-1">{item.program?.title}</h3>
                    <p className="text-sm text-primary font-bold uppercase tracking-wider">{item.trainer?.name}</p>
                    <p className="text-xs text-gray-500 mt-1">Room: {item.room}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between w-full md:w-auto gap-8">
                  <div className="text-right">
                    <span className={cn(
                      "block font-bold", 
                      item.enrolled >= item.capacity ? 'text-red-500' : 'text-green-500'
                    )}>
                      {item.capacity - item.enrolled} spots left
                    </span>
                    <span className="text-xs text-gray-500 uppercase">Capacity: {item.capacity}</span>
                  </div>
                  <Button 
                    size="sm" 
                    disabled={item.enrolled >= item.capacity}
                    onClick={() => handleBook(item._id)}
                    className={item.enrolled >= item.capacity ? 'opacity-50' : ''}
                  >
                    {item.enrolled >= item.capacity ? 'Full' : 'Book'}
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-gray-500 py-12">
              No classes scheduled for {selectedDay}.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Schedule;
