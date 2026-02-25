import RegisterForm from '../components/forms/RegisterForm';

const Register = () => {
  return (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=2070&auto=format&fit=crop" 
          alt="Register Background" 
          className="w-full h-full object-cover filter brightness-[0.25]"
        />
      </div>

      <div className="relative z-10 w-full px-4 flex justify-center">
        <RegisterForm />
      </div>
    </div>
  );
};

export default Register;
