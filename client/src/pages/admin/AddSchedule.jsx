import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import Button from '../../components/common/Button';
import api from '../../services/api';

const AddSchedule = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const [programs, setPrograms] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    program: '',
    trainer: '',
    date: '',
    startTime: '09:00',
    endTime: '10:00',
    capacity: 20,
    room: 'Main Studio',
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [programsRes, trainersRes] = await Promise.all([
          api.get('/programs'),
          api.get('/trainers')
        ]);
        
        setPrograms(programsRes.data.data);
        setTrainers(trainersRes.data.data);
        
        if (isEdit) {
          const scheduleRes = await api.get(`/schedules/${id}`);
          if (scheduleRes.data.success) {
            const s = scheduleRes.data.data;
            setFormData({
              program: s.program?._id || s.program,
              trainer: s.trainer?._id || s.trainer,
              date: new Date(s.date).toISOString().split('T')[0],
              startTime: s.startTime,
              endTime: s.endTime,
              capacity: s.capacity,
              room: s.room,
            });
          }
        } else if (programsRes.data.data.length > 0 && trainersRes.data.data.length > 0) {
          setFormData(prev => ({
            ...prev,
            program: programsRes.data.data[0]._id,
            trainer: trainersRes.data.data[0]._id,
          }));
        }
      } catch (err) {
        console.error("Failed to fetch data", err);
        const msg = "Failed to load initial data.";
        setError(msg);
        toast.error(msg);
      } finally {
        setFetching(false);
      }
    };
    fetchData();
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = isEdit 
        ? await api.put(`/schedules/${id}`, formData)
        : await api.post('/schedules', formData);

      if (res.data.success) {
        toast.success(`Schedule ${isEdit ? 'updated' : 'created'} successfully!`);
        navigate('/admin/dashboard');
      }
    } catch (err) {
      console.error("Error saving schedule", err);
      const msg = err.response?.data?.message || 'Failed to process schedule';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="min-h-screen flex items-center justify-center text-white">Loading...</div>;

  return (
    <div className="pt-24 pb-12 min-h-screen">
      <div className="container mx-auto px-6 max-w-2xl">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => navigate(-1)} className="text-gray-400 hover:text-white">← Back</button>
          <h1 className="text-4xl font-heading font-black text-white uppercase italic">
            {isEdit ? 'Update' : 'Create'} <span className="text-primary">Schedule</span>
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="bg-dark-paper p-8 rounded-2xl border border-white/10 space-y-6">
          {error && <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded text-sm">{error}</div>}

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Select Program</label>
            <select
              name="program"
              value={formData.program}
              onChange={handleChange}
              required
              className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors"
            >
              {programs.map(p => (
                <option key={p._id} value={p._id}>{p.title}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Select Trainer</label>
            <select
              name="trainer"
              value={formData.trainer}
              onChange={handleChange}
              required
              className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors"
            >
              {trainers.map(t => (
                <option key={t._id} value={t._id}>{t.name}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Location / Room</label>
              <input
                type="text"
                name="room"
                value={formData.room}
                onChange={handleChange}
                required
                className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors"
                placeholder="e.g. Studio A"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Start Time</label>
              <input
                type="time"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
                required
                className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">End Time</label>
              <input
                type="time"
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
                required
                className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors"
              />
            </div>

            <div className="space-y-2 col-span-full">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Capacity (Slots)</label>
              <input
                type="number"
                name="capacity"
                value={formData.capacity}
                onChange={handleChange}
                min="1"
                required
                className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors"
              />
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full py-4 text-lg font-black italic mt-8"
            disabled={loading}
          >
            {loading ? (isEdit ? 'Updating...' : 'Creating...') : (isEdit ? 'Update Schedule' : 'Create Schedule')}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default AddSchedule;
