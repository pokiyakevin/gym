import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Button from '../components/common/Button';
import ReviewSection from '../components/reviews/ReviewSection';
import { fadeInUp, staggerFadeIn } from '../animations';
import gsap from 'gsap';

import api from '../services/api';

const ProgramDetails = () => {
  const { id } = useParams();
  const [program, setProgram] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProgram = async () => {
      try {
        const res = await api.get(`/programs/${id}`);
        if (res.data.success) {
          setProgram(res.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch program", err);
        setError("Failed to load program details.");
      } finally {
        setLoading(false);
      }
    };
    fetchProgram();
  }, [id]);

  useEffect(() => {
    if (!loading && program) {
      fadeInUp('.program-hero-content');
      staggerFadeIn('.program-section', 0.5);
    }
  }, [loading, program]);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-white">Loading...</div>;
  if (error || !program) return <div className="min-h-screen flex items-center justify-center text-white">{error || "Program not found"}</div>;

  return (
    <div className="pt-24 pb-12 min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[50vh] w-full overflow-hidden mb-12">
        <img src={program.image} alt={program.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent"></div>
        <div className="program-hero-content absolute bottom-0 left-0 w-full p-6 md:p-12 container mx-auto opacity-0">
          <span className="inline-block bg-primary text-white text-xs font-bold uppercase py-1 px-3 rounded-full mb-4">
            {program.category}
          </span>
          <h1 className="text-5xl md:text-7xl font-heading font-black text-white mb-4 uppercase italic">
            {program.title}
          </h1>
          <div className="flex gap-6 text-gray-300 text-sm md:text-base font-bold uppercase tracking-wider">
            <span>⏱️ {program.duration} Min</span>
            <span>🔥 {program.calories} Cal</span>
            <span>📊 {program.level}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-12">
          <section className="program-section opacity-0">
            <h2 className="text-3xl font-heading font-bold text-white mb-6">About The Program</h2>
            <p className="text-gray-400 leading-relaxed text-lg">
              {program.description}
            </p>
          </section>

          <section className="program-section opacity-0">
            <h2 className="text-3xl font-heading font-bold text-white mb-6">What You'll Gain</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {program.benefits.map((benefit, index) => (
                <li key={index} className="flex items-center gap-3 text-gray-300">
                  <span className="text-primary text-xl">✓</span>
                  {benefit}
                </li>
              ))}
            </ul>
          </section>

          <section className="program-section opacity-0">
            <h2 className="text-3xl font-heading font-bold text-white mb-6">Equipment Needed</h2>
            <div className="flex flex-wrap gap-2">
              {program.equipment.map((item, index) => (
                <span key={index} className="bg-dark-paper border border-white/10 px-4 py-2 rounded-lg text-gray-300">
                  {item}
                </span>
              ))}
            </div>
          </section>

          <ReviewSection type="program" id={id} />
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-dark-paper p-8 rounded-xl border border-white/10 sticky top-32">
            <h3 className="text-2xl font-heading font-bold text-white mb-6">Meet Your Coach</h3>
            <Link to={`/trainers/${program.trainer._id}`} className="flex items-center gap-4 mb-6 group">
              <img src={program.trainer.image} alt={program.trainer.name} className="w-16 h-16 rounded-full object-cover border-2 border-primary group-hover:scale-110 transition-transform" />
              <div>
                <p className="text-white font-bold text-lg group-hover:text-primary transition-colors">{program.trainer.name}</p>
                <p className="text-primary text-sm uppercase font-bold">Head Trainer</p>
              </div>
            </Link>
            
            <hr className="border-white/10 my-6" />
            
            <div className="space-y-4">
              <Button className="w-full">Start Program</Button>
              <Button variant="outline" className="w-full" to="/schedule">View Schedule</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramDetails;
