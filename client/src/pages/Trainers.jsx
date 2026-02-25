import { useState, useEffect } from 'react';
import TrainerCard from '../components/cards/TrainerCard';
import api from '../services/api';

const Trainers = () => {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        const res = await api.get('/trainers');
        if (res.data.success) {
          setTrainers(res.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch trainers", err);
        setError("Failed to load trainers. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchTrainers();
  }, []);

  if (loading) {
    return (
      <div className="pt-24 pb-12 min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-12 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-heading font-black text-white mb-6 uppercase italic">
            Meet The <span className="text-primary">Team</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Our expert trainers are here to guide, motivate, and push you to your limits.
          </p>
        </div>

        {error && (
          <div className="text-red-500 text-center mb-8">{error}</div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map(trainer => (
            <TrainerCard key={trainer._id} trainer={trainer} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Trainers;
