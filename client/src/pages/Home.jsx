import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Button from '../components/common/Button';
import ProgramCard from '../components/cards/ProgramCard';
import TrainerCard from '../components/cards/TrainerCard';
import api from '../services/api';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const featuredRef = useRef(null);
  const [featuredPrograms, setFeaturedPrograms] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [programsRes, trainersRes] = await Promise.all([
          api.get('/programs'),
          api.get('/trainers')
        ]);
        
        if (programsRes.data.success) {
          // Take first 3 as featured or filter by featured if property exists
          setFeaturedPrograms(programsRes.data.data.slice(0, 3));
        }
        
        if (trainersRes.data.success) {
          setTrainers(trainersRes.data.data.slice(0, 3));
        }
      } catch (error) {
        console.error("Error fetching homepage data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (loading) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      if (heroRef.current && textRef.current) {
        tl.fromTo(
          heroRef.current.querySelector('.hero-bg'),
          { scale: 1.2, opacity: 0 },
          { scale: 1, opacity: 0.6, duration: 2, ease: 'power2.out' }
        )
        .fromTo(
          textRef.current.querySelectorAll('.animate-text'),
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' },
          '-=1.5'
        )
        .fromTo(
          heroRef.current.querySelector('.cta-group'),
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.7)' },
          '-=0.5'
        );
      }

      // Section Animations
      gsap.utils.toArray('.reveal-section').forEach((section) => {
        gsap.fromTo(
          section,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              end: 'top 50%',
              scrub: false,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [loading]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="hero-bg absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" 
            alt="Gym Hero" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-dark/70 bg-gradient-to-t from-dark via-dark/50 to-transparent"></div>
        </div>

        <div ref={textRef} className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="animate-text text-primary font-bold tracking-[0.2em] mb-4 text-xl md:text-2xl uppercase">Results Driven Design</h2>
          <h1 className="animate-text font-heading text-6xl md:text-8xl lg:text-9xl font-black text-white mb-6 uppercase leading-tight italic">
            UNLEASH <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">YOUR BEAST</span>
          </h1>
          <p className="animate-text text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Expert coaching, world-class equipment, and a community that pushes you further. Join the revolution today.
          </p>
          <div className="cta-group flex flex-col md:flex-row items-center justify-center gap-6">
            <Button to="/register" size="lg" className="w-full md:w-auto">Start Your Journey</Button>
            <Button to="/programs" variant="outline" size="lg" className="w-full md:w-auto">View Programs</Button>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section ref={featuredRef} className="py-24 bg-dark reveal-section">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4">Featured <span className="text-primary">Programs</span></h2>
              <p className="text-gray-400 max-w-md">Our most popular training paths designed to get you results fast.</p>
            </div>
            <Link to="/programs" className="text-white hover:text-primary transition-colors flex items-center gap-2 mt-4 md:mt-0 group">
              View All Programs <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPrograms.map(program => (
              <ProgramCard key={program._id} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* About / Stats */}
      <section className="py-24 bg-dark-paper relative reveal-section">
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="relative z-10 rounded-2xl overflow-hidden border-2 border-primary/20">
                <img src="https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=1977&auto=format&fit=crop" alt="Gym Interior" className="w-full" />
              </div>
              <div className="absolute -bottom-10 -right-10 w-2/3 h-full border-2 border-primary z-0 hidden lg:block"></div>
            </div>
            
            <div>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">WHY CHOOSE <span className="text-primary italic">BEASTMODE?</span></h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                We are not just a gym; we are a community of like-minded individuals pushing each other to achieve greatness. Our facility is equipped with state-of-the-art equipment and staffed by certified professionals.
              </p>
              
              <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-4xl font-bold text-white mb-2">50+</h3>
                  <p className="text-sm uppercase tracking-wider text-gray-500">Expert Trainers</p>
                </div>
                <div>
                  <h3 className="text-4xl font-bold text-white mb-2">100+</h3>
                  <p className="text-sm uppercase tracking-wider text-gray-500">Classes Weekly</p>
                </div>
                <div>
                  <h3 className="text-4xl font-bold text-white mb-2">2000+</h3>
                  <p className="text-sm uppercase tracking-wider text-gray-500">Active Members</p>
                </div>
                <div>
                  <h3 className="text-4xl font-bold text-white mb-2">24/7</h3>
                  <p className="text-sm uppercase tracking-wider text-gray-500">Access</p>
                </div>
              </div>
              
              <Button to="/membership">Join The Club</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trainers */}
      <section className="py-24 bg-dark reveal-section">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4">World Class <span className="text-primary">Trainers</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Learn from the best in the industry. Our trainers are certified experts committed to your success.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trainers.map(trainer => (
              <TrainerCard key={trainer._id} trainer={trainer} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden reveal-section">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            alt="CTA Background" 
            className="w-full h-full object-cover filter brightness-50"
          />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-5xl md:text-7xl font-heading font-black text-white mb-8 italic">READY TO <span className="text-primary">START?</span></h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12">
            Don't wait for tomorrow. The perfect time to start your transformation is now. Join BeastMode Gym today.
          </p>
          <Button to="/membership" size="lg" className="text-xl px-12 py-5 shadow-2xl shadow-primary/30">Get Membership</Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
