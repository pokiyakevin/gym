import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import Button from '../../components/common/Button';
import api from '../../services/api';

const AddProgram = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    level: 'Beginner',
    duration: 60,
    calories: 400,
    category: 'Strength',
    trainer: '',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop',
    price: 0,
    maxParticipants: 20,
    featured: false,
    benefits: '', // WHAT YOU'LL GAIN (comma separated)
    equipment: '', // EQUIPMENT NEEDED (comma separated)
  });

  useEffect(() => {
    const init = async () => {
      try {
        // Fetch trainers first
        const trainersRes = await api.get('/trainers');
        if (trainersRes.data.success) {
          setTrainers(trainersRes.data.data);
        }

        // If editing, fetch program data
        if (isEdit) {
          const programRes = await api.get(`/programs/${id}`);
          if (programRes.data.success) {
            const program = programRes.data.data;
            setFormData({
              title: program.title,
              description: program.description,
              level: program.level,
              duration: program.duration,
              calories: program.calories,
              category: program.category,
              trainer: program.trainer?._id || program.trainer,
              image: program.image,
              price: program.price,
              maxParticipants: program.maxParticipants,
              featured: program.featured,
              benefits: program.benefits?.join(', ') || '',
              equipment: program.equipment?.join(', ') || '',
            });
          }
        } else if (trainersRes.data.data.length > 0) {
          setFormData(prev => ({ ...prev, trainer: trainersRes.data.data[0]._id }));
        }
      } catch (err) {
        console.error("Init failed", err);
        setError("Failed to initialize form data.");
      } finally {
        setFetchingData(false);
      }
    };
    init();
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const submissionData = {
      ...formData,
      benefits: formData.benefits.split(',').map(item => item.trim()).filter(item => item !== ''),
      equipment: formData.equipment.split(',').map(item => item.trim()).filter(item => item !== ''),
    };

    try {
      const res = isEdit 
        ? await api.put(`/programs/${id}`, submissionData)
        : await api.post('/programs', submissionData);

      if (res.data.success) {
        toast.success(`Program ${isEdit ? 'updated' : 'created'} successfully!`);
        navigate('/admin/dashboard');
      }
    } catch (err) {
      console.error("Submit failed", err);
      const msg = err.response?.data?.message || 'Failed to process request';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (fetchingData) return <div className="min-h-screen flex items-center justify-center text-white">Loading...</div>;

  return (
    <div className="pt-24 pb-12 min-h-screen">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => navigate(-1)} className="text-gray-400 hover:text-white">← Back</button>
          <h1 className="text-4xl font-heading font-black text-white uppercase italic">
            {isEdit ? 'Update' : 'Add'} <span className="text-primary">Program</span>
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="bg-dark-paper p-8 rounded-2xl border border-white/10 space-y-6">
          {error && <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded text-sm">{error}</div>}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Program Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors"
                placeholder="e.g. Beast Mode Strength"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors appearance-none"
              >
                {['Strength', 'Cardio', 'Flexibility', 'HIIT', 'CrossFit', 'Yoga', 'Boxing', 'Pilates', 'Bodybuilding', 'Weight Loss'].map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Level</label>
              <select
                name="level"
                value={formData.level}
                onChange={handleChange}
                className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Trainer</label>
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

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Duration (min)</label>
              <input
                type="number"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                min="15"
                className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Calories</label>
              <input
                type="number"
                name="calories"
                value={formData.calories}
                onChange={handleChange}
                className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors resize-none"
              placeholder="Describe the program highlights..."
            ></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest text-primary font-heading">What You'll Gain</label>
              <textarea
                name="benefits"
                value={formData.benefits}
                onChange={handleChange}
                rows="3"
                className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors resize-none mb-4"
                placeholder="Muscle Strength, Improved Endurance, Flexibility..."
              ></textarea>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest text-primary font-heading">Equipment Needed</label>
              <textarea
                name="equipment"
                value={formData.equipment}
                onChange={handleChange}
                rows="3"
                className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors resize-none mb-4"
                placeholder="Dumbbells, Yoga Mat, Barbell..."
              ></textarea>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Image URL</label>
            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors"
            />
          </div>

          <div className="flex items-center gap-4 pt-4">
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                name="featured"
                checked={formData.featured}
                onChange={handleChange}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              <span className="ml-3 text-sm font-bold text-gray-400 uppercase tracking-widest">Feature on Home Page</span>
            </label>
          </div>

          <Button 
            type="submit" 
            className="w-full py-4 text-lg font-black italic mt-8"
            disabled={loading}
          >
            {loading ? (isEdit ? 'Updating...' : 'Creating...') : (isEdit ? 'Update Program' : 'Create Program')}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default AddProgram;
