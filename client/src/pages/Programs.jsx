import { useState, useEffect } from 'react';
import ProgramCard from '../components/cards/ProgramCard';
import api from '../services/api';

// Mock data until backend is fully connected/seeded
const mockPrograms = [
  {
    _id: '1',
    title: 'Hypertrophy Master',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop',
    level: 'Advanced',
    category: 'Bodybuilding',
    duration: 60,
    calories: 500
  },
  {
    _id: '2',
    title: 'HIIT Burner',
    image: 'https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=2070&auto=format&fit=crop',
    level: 'Intermediate',
    category: 'HIIT',
    duration: 45,
    calories: 600
  },
  {
    _id: '3',
    title: 'Yoga Flow',
    image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=2069&auto=format&fit=crop',
    level: 'Beginner',
    category: 'Yoga',
    duration: 60,
    calories: 300
  },
  {
    _id: '4',
    title: 'Powerlifting 101',
    image: 'https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=2070&auto=format&fit=crop',
    level: 'Advanced',
    category: 'Strength',
    duration: 90,
    calories: 450
  },
  {
    _id: '5',
    title: 'Cardio Blast',
    image: 'https://images.unsplash.com/photo-1538805060512-3030e207a969?q=80&w=2070&auto=format&fit=crop',
    level: 'Beginner',
    category: 'Cardio',
    duration: 30,
    calories: 400
  }
];

const Programs = () => {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const res = await api.get('/programs');
        if (res.data.success) {
          setPrograms(res.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch programs", err);
        setError("Failed to load programs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchPrograms();
  }, []);

  const categories = ['All', 'Bodybuilding', 'HIIT', 'Yoga', 'Strength', 'Cardio', 'CrossFit'];

  const filteredPrograms = filter === 'All' 
    ? programs 
    : programs.filter(p => p.category === filter);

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
            Our <span className="text-primary">Programs</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Choose from a variety of scientifically designed training programs to meet your specific fitness goals.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-bold uppercase tracking-wider text-sm transition-all ${
                filter === cat 
                  ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                  : 'bg-dark-paper text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {error && (
          <div className="text-red-500 text-center mb-8">{error}</div>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrograms.length > 0 ? (
            filteredPrograms.map(program => (
              <ProgramCard key={program._id} program={program} />
            ))
          ) : (
            <div className="col-span-full text-center text-gray-400 py-12">
              No programs found in this category.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Programs;
