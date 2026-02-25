import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import Button from '../../components/common/Button';
import api from '../../services/api';

const AddTrainer = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(isEdit);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    specialization: [],
    experience: 2,
    bio: '',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1000&auto=format&fit=crop',
    availability: ['Monday', 'Wednesday', 'Friday'],
    trainingStyle: '',
    certificationsRaw: '', // New field for input
  });

  useEffect(() => {
    if (isEdit) {
      const fetchTrainer = async () => {
        try {
          const res = await api.get(`/trainers/${id}`);
          if (res.data.success) {
            const trainer = res.data.data;
            setFormData({
              name: trainer.name,
              email: trainer.email,
              specialization: trainer.specialization || [],
              experience: trainer.experience,
              bio: trainer.bio,
              image: trainer.image,
              availability: trainer.availability || [],
              trainingStyle: trainer.trainingStyle || '',
              certificationsRaw: trainer.certifications?.map(c => `${c.name} | ${c.issuedBy} | ${c.year}`).join('\n') || '',
            });
          }
        } catch (err) {
          console.error("Fetch failed", err);
          setError("Failed to load trainer data.");
        } finally {
          setFetchingData(false);
        }
      };
      fetchTrainer();
    }
  }, [id, isEdit]);

  const specializations = [
    'Strength Training', 'Cardio', 'Yoga', 'CrossFit', 'Boxing', 
    'Pilates', 'HIIT', 'Bodybuilding', 'Weight Loss', 
    'Nutrition', 'Rehabilitation', 'Sports Performance'
  ];

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleToggleArray = (name, value) => {
    setFormData(prev => {
      const current = prev[name];
      const updated = current.includes(value)
        ? current.filter(i => i !== value)
        : [...current, value];
      return { ...prev, [name]: updated };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.specialization.length === 0) {
      setError("Please select at least one specialization");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const submissionData = {
        ...formData,
        certifications: formData.certificationsRaw.split('\n')
          .filter(line => line.trim() !== '')
          .map(line => {
            const [name, issuedBy, year] = line.split('|').map(s => s.trim());
            return { name, issuedBy: issuedBy || 'Professional Body', year: parseInt(year) || new Date().getFullYear() };
          })
      };

      const res = isEdit 
        ? await api.put(`/trainers/${id}`, submissionData)
        : await api.post('/trainers', submissionData);

      if (res.data.success) {
        toast.success(`Trainer ${isEdit ? 'updated' : 'added'} successfully!`);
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
            {isEdit ? 'Update' : 'Add'} <span className="text-primary">Trainer</span>
          </h1>
        </div>

        <form onSubmit={handleSubmit} className="bg-dark-paper p-8 rounded-2xl border border-white/10 space-y-6">
          {error && <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded text-sm">{error}</div>}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors"
                placeholder="e.g. John Doe"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors"
                placeholder="john@example.com"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Experience (Years)</label>
              <input
                type="number"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                min="0"
                className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Profile Image URL</label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors"
              />
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-widest block">Specializations</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {specializations.map(spec => (
                <div 
                  key={spec}
                  onClick={() => handleToggleArray('specialization', spec)}
                  className={`px-3 py-2 rounded-lg border text-xs font-bold cursor-pointer transition-all text-center ${
                    formData.specialization.includes(spec)
                      ? 'bg-primary border-primary text-white'
                      : 'bg-dark border-white/10 text-gray-500 hover:border-white/30'
                  }`}
                >
                  {spec}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-widest block">Availability</label>
            <div className="flex flex-wrap gap-3">
              {days.map(day => (
                <div 
                  key={day}
                  onClick={() => handleToggleArray('availability', day)}
                  className={`px-4 py-2 rounded-lg border text-xs font-bold cursor-pointer transition-all ${
                    formData.availability.includes(day)
                      ? 'bg-primary border-primary text-white'
                      : 'bg-dark border-white/10 text-gray-500 hover:border-white/30'
                  }`}
                >
                  {day}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Bio</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows="4"
              className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors resize-none"
              placeholder="Tell us about the trainer's expertise and personality..."
            ></textarea>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-widest text-primary font-heading">My Training Style</label>
            <textarea
              name="trainingStyle"
              value={formData.trainingStyle}
              onChange={handleChange}
              rows="3"
              className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors resize-none"
              placeholder="Holistic approach, progressive overload, etc..."
            ></textarea>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-widest text-primary font-heading">Certifications</label>
            <textarea
              name="certificationsRaw"
              value={formData.certificationsRaw}
              onChange={handleChange}
              rows="4"
              className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-colors resize-none"
              placeholder="Name | Issued By | Year (one per line)&#10;e.g. NASM CPT | NASM | 2022"
            ></textarea>
            <p className="text-[10px] text-gray-500 italic uppercase">Format: Name | Agency | Year (Use | as separator)</p>
          </div>

          <Button 
            type="submit" 
            className="w-full py-4 text-lg font-black italic mt-8"
            disabled={loading}
          >
            {loading ? (isEdit ? 'Updating...' : 'Adding...') : (isEdit ? 'Update Trainer' : 'Add Trainer')}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default AddTrainer;
