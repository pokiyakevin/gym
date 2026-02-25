import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '../../context/AuthContext';
import Button from '../common/Button';

const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login, error: authError } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const success = await login(formData.email, formData.password);
    if (success) {
      toast.success('Welcome back to BeastMode!');
      navigate('/dashboard');
    } else {
      const msg = authError || 'Invalid email or password';
      setError(msg);
      toast.error(msg);
    }
    setIsSubmitting(false);
  };

  return (
    <div className="bg-dark-paper p-8 rounded-xl shadow-2xl border border-white/10 w-full max-w-md">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-heading font-bold text-white mb-2">Welcome Back</h2>
        <p className="text-gray-400">Login to access your account</p>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded mb-6 text-sm text-center">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-300 text-sm font-bold uppercase tracking-wider mb-2">Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
            placeholder="john@example.com"
          />
        </div>
        
        <div>
          <label className="block text-gray-300 text-sm font-bold uppercase tracking-wider mb-2">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full bg-dark border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors"
            placeholder="••••••••"
          />
        </div>

        <Button 
          type="submit" 
          className="w-full" 
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Logging in...' : 'Login'}
        </Button>
      </form>

      <div className="mt-6 text-center text-gray-400 text-sm">
        Don't have an account?{' '}
        <Link to="/register" className="text-primary hover:text-white transition-colors font-bold">
          Register now
        </Link>
      </div>
    </div>
  );
};

export default LoginForm;
