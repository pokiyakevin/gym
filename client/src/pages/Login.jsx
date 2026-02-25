import LoginForm from '../components/forms/LoginForm';

const Login = () => {
  return (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=2069&auto=format&fit=crop" 
          alt="Login Background" 
          className="w-full h-full object-cover filter brightness-[0.25]"
        />
      </div>

      <div className="relative z-10 w-full px-4 flex justify-center">
        <LoginForm />
      </div>
    </div>
  );
};

export default Login;
