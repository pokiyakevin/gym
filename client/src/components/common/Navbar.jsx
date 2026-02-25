import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Button from './Button';
import { cn } from '../../utils';
import gsap from 'gsap';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Programs', path: '/programs' },
    { name: 'Trainers', path: '/trainers' },
    { name: 'Schedule', path: '/schedule' },
    { name: 'Membership', path: '/membership' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-white/10',
        scrolled ? 'bg-dark/95 backdrop-blur-md py-4' : 'bg-transparent py-6'
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-3xl font-heading font-bold italic text-primary group-hover:text-white transition-colors">
            BEAST<span className="text-white group-hover:text-primary">MODE</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                'text-sm font-bold uppercase tracking-wider transition-colors hover:text-primary',
                location.pathname === link.path ? 'text-primary' : 'text-gray-300'
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-4">
          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-300">Hi, {user?.name.split(' ')[0]}</span>
              <Link
                to={user?.role === 'admin' ? '/admin/dashboard' : '/dashboard'}
                className="text-sm font-bold uppercase text-white hover:text-primary transition-colors"
              >
                Dashboard
              </Link>
              <Button variant="outline" size="sm" onClick={logout}>
                Logout
              </Button>
            </div>
          ) : (
            <>
              <Link to="/login" className="text-sm font-bold uppercase text-white hover:text-primary transition-colors">
                Login
              </Link>
              <Button to="/register" size="sm">
                Join Now
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="w-6 h-5 flex flex-col justify-between">
            <span className={cn("w-full h-0.5 bg-white transition-all", isOpen ? "rotate-45 translate-y-2.5" : "")}></span>
            <span className={cn("w-full h-0.5 bg-white transition-all", isOpen ? "opacity-0" : "")}></span>
            <span className={cn("w-full h-0.5 bg-white transition-all", isOpen ? "-rotate-45 -translate-y-2" : "")}></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "absolute top-full left-0 w-full bg-dark-paper border-t border-white/10 md:hidden transition-all duration-300 overflow-hidden",
          isOpen ? "max-h-[500px]" : "max-h-0"
        )}
      >
        <div className="flex flex-col p-6 gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                'text-lg font-heading font-bold uppercase tracking-wider',
                location.pathname === link.path ? 'text-primary' : 'text-white'
              )}
            >
              {link.name}
            </Link>
          ))}
          <div className="h-px bg-white/10 my-2"></div>
          {isAuthenticated ? (
            <>
              <Link
                to={user?.role === 'admin' ? '/admin/dashboard' : '/dashboard'}
                className="text-lg font-heading font-bold uppercase text-white"
              >
                {user?.role === 'admin' ? 'Admin Portal' : 'My Dashboard'}
              </Link>
              <button
                onClick={logout}
                className="text-left text-lg font-heading font-bold uppercase text-primary"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-lg font-heading font-bold uppercase text-white">
                Login
              </Link>
              <Link to="/register" className="text-lg font-heading font-bold uppercase text-primary">
                Join Now
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
