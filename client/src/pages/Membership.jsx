import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import Button from '../components/common/Button';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import gsap from 'gsap';

const Membership = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    gsap.fromTo('.plan-card', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out' }
    );
  }, []);

  const plans = [
    {
      name: 'Basic',
      price: 29,
      features: ['Access to gym floor', 'Locker access', 'Free WiFi', '1 Guest pass/month'],
      recommended: false
    },
    {
      name: 'Premium',
      price: 59,
      features: ['All Basic features', 'Group classes included', 'Sauna access', '5 Guest passes/month', 'Free T-shirt'],
      recommended: true
    },
    {
      name: 'Elite',
      price: 99,
      features: ['All Premium features', 'Personal training (2x/mo)', 'Nutrition plan', 'Unlimited guest passes', 'Private locker'],
      recommended: false
    }
  ];

  const handlePlanClick = (plan) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setSelectedPlan(plan);
    setShowModal(true);
  };

  const handleConfirmPurchase = async () => {
    if (!selectedPlan) return;
    
    setIsProcessing(true);
    try {
      const response = await api.post('/payments', {
        amount: selectedPlan.price,
        currency: 'USD',
        description: `${selectedPlan.name} Membership Plan`,
        membershipPlan: selectedPlan.name,
        paymentMethod: 'credit_card' // Updated to match enum
      });

      if (response.data.success) {
        setShowModal(false);
        // Add a small delay for the wow effect
        setTimeout(() => {
          toast.success(`Successfully subscribed to ${selectedPlan.name} plan! Your membership is now activated.`);
          navigate('/dashboard');
        }, 500);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Transaction failed');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="pt-24 pb-12 min-h-screen bg-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-heading font-black text-white mb-6 uppercase italic">
            Membership <span className="text-primary">Plans</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Invest in yourself. Choose a plan that fits your lifestyle and goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={plan.name} 
              className={`plan-card opacity-0 relative bg-dark-paper rounded-2xl p-8 border hover:-translate-y-2 transition-all duration-300 ${
                plan.recommended 
                  ? 'border-primary shadow-2xl shadow-primary/20 scale-105 z-10' 
                  : 'border-white/10'
              }`}
            >
              {plan.recommended && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold uppercase py-1 px-4 rounded-full tracking-wider">
                  Recommended
                </div>
              )}
              
              <h3 className="text-2xl font-heading font-bold text-white mb-4">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-black text-white">${plan.price}</span>
                <span className="text-gray-400">/month</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300 text-sm">
                    <span className="text-primary mt-0.5">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Button 
                variant={plan.recommended ? 'primary' : 'outline'} 
                className="w-full"
                onClick={() => handlePlanClick(plan)}
              >
                Choose {plan.name}
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div 
            className="absolute inset-0 bg-[#050505]/95 backdrop-blur-xl animate-in fade-in duration-500" 
            onClick={() => !isProcessing && setShowModal(false)}
          ></div>
          <div className="relative bg-dark-paper border border-white/10 p-8 rounded-2xl max-w-md w-full shadow-3xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="absolute top-0 right-0 p-4 text-white/5 text-8xl font-black italic select-none">PLAN</div>
            <h2 className="text-3xl font-heading font-black text-white mb-4 uppercase italic">Confirm <span className="text-primary">Plan</span></h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              You are about to subscribe to the <span className="text-white font-bold">{selectedPlan?.name}</span> membership for <span className="text-primary font-bold">${selectedPlan?.price}/month</span>. 
              Do you want to proceed and activate your plan now?
            </p>
            <div className="flex gap-4">
              <Button 
                variant="outline" 
                className="flex-1" 
                onClick={() => setShowModal(false)}
                disabled={isProcessing}
              >
                Cancel
              </Button>
              <Button 
                className="flex-1" 
                onClick={handleConfirmPurchase}
                disabled={isProcessing}
              >
                {isProcessing ? 'Activating...' : 'Yes, Activate'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Membership;

