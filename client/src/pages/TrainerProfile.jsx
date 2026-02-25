import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Button from '../components/common/Button';
import ReviewSection from '../components/reviews/ReviewSection';
import api from '../services/api';
import { fadeInUp, staggerFadeIn } from '../animations';

const TrainerProfile = () => {
  const { id } = useParams();
  const [trainer, setTrainer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTrainer = async () => {
      try {
        const res = await api.get(`/trainers/${id}`);
        if (res.data.success) {
          setTrainer(res.data.data);
          console.log(res.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch trainer", err);
        setError("Failed to load trainer profile.");
      } finally {
        setLoading(false);
      }
    };
    fetchTrainer();
  }, [id]);

  useEffect(() => {
    if (!loading && trainer) {
      fadeInUp('.trainer-hero-content');
      staggerFadeIn('.trainer-section', 0.5);
    }
  }, [loading, trainer]);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-white font-heading text-2xl">Loading Trainer...</div>;
  if (error || !trainer) return <div className="min-h-screen flex items-center justify-center text-white">{error || "Trainer not found"}</div>;

  return (
    <div className="pt-24 pb-12 min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[60vh] w-full overflow-hidden mb-12">
        <img src={trainer.image} alt={trainer.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent"></div>
        <div className="trainer-hero-content absolute bottom-0 left-0 w-full p-6 md:p-12 container mx-auto opacity-0">
          <div className="flex flex-wrap gap-2 mb-4">
            {trainer.specialization?.map((spec, index) => (
              <span key={index} className="bg-primary text-white text-xs font-bold uppercase py-1 px-3 rounded-full">
                {spec}
              </span>
            ))}
          </div>
          <h1 className="text-5xl md:text-8xl font-heading font-black text-white mb-4 uppercase italic leading-none">
            {trainer.name}
          </h1>
          <div className="flex items-center gap-6 text-gray-300 text-sm md:text-lg font-bold uppercase tracking-wider">
            <span>⭐ {trainer.rating} Rating</span>
            <span>💪 {trainer.experience} Years Experience</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-12">
          <section className="trainer-section opacity-0">
            <h2 className="text-3xl font-heading font-bold text-white mb-6 underline decoration-primary underline-offset-8">About Me</h2>
            <p className="text-gray-400 leading-relaxed text-lg italic">
              "{trainer.bio || 'Professional trainer dedicated to helping you achieve your fitness peak.'}"
            </p>
          </section>

          <section className="trainer-section opacity-0">
            <h2 className="text-3xl font-heading font-bold text-white mb-6 underline decoration-primary underline-offset-8">Certifications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {trainer.certifications?.map((cert, index) => (
                <div key={index} className="bg-dark-paper border border-white/10 p-4 rounded-xl flex items-center gap-4 group hover:border-primary/50 transition-colors">
                  <div className="text-primary text-3xl font-bold">0{index + 1}</div>
                  <div>
                    <h4 className="text-white font-bold">{cert.name}</h4>
                    <p className="text-gray-400 text-sm">{cert.issuedBy} • {cert.year}</p>
                  </div>
                </div>
              ))}
              {(!trainer.certifications || trainer.certifications.length === 0) && (
                <p className="text-gray-500 italic">No certifications listed.</p>
              )}
            </div>
          </section>

          <section className="trainer-section opacity-0">
            <h2 className="text-3xl font-heading font-bold text-white mb-6 underline decoration-primary underline-offset-8">My Training Style</h2>
            <div className="bg-dark-paper p-8 rounded-2xl border border-white/5 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 text-6xl text-white/5 font-black uppercase">BEAST</div>
                <p className="text-gray-400 relative z-10">
                  {trainer.trainingStyle || " Not added yet"}
                </p>
            </div>
          </section>

          <ReviewSection type="trainer" id={id} />
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-dark-paper p-8 rounded-2xl border border-white/10 sticky top-32 shadow-2xl shadow-black/50 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl"></div>
            <h3 className="text-2xl font-heading font-bold text-white mb-6">Booking Info</h3>
            
            <div className="space-y-6 mb-8">
              <div>
                <span className="text-xs text-gray-500 uppercase font-bold tracking-widest block mb-1">Availability</span>
                <p className="text-white font-bold">{trainer.availability?.join(', ') || 'Contact for schedule'}</p>
              </div>
              <div>
                <span className="text-xs text-gray-500 uppercase font-bold tracking-widest block mb-1">Email</span>
                <p className="text-white font-bold">{trainer.email}</p>
              </div>
            </div>
            
            <hr className="border-white/10 my-6" />
            
            <div className="space-y-4">
              <Button className="w-full text-lg py-6 italic font-black">Book PT Session</Button>
              <Button variant="outline" className="w-full" to="/schedule">View Class Schedule</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainerProfile;
