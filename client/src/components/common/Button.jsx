import { Link } from 'react-router-dom';
import { cn } from '../../utils';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className, 
  to, 
  onClick, 
  type = 'button',
  disabled = false,
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-bold uppercase tracking-wider transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed clip-path-slant';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary-hover shadow-lg hover:shadow-primary/50',
    secondary: 'bg-dark-lighter text-white hover:bg-white hover:text-dark shadow-lg',
    outline: 'border-2 border-primary text-white hover:bg-primary hover:text-white',
    ghost: 'text-white hover:text-primary hover:bg-white/5',
  };

  const sizes = {
    sm: 'text-xs px-4 py-2',
    md: 'text-sm px-6 py-3',
    lg: 'text-base px-8 py-4',
  };

  const styles = cn(baseStyles, variants[variant], sizes[size], className);

  if (to) {
    return (
      <Link to={to} className={styles} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button 
      type={type} 
      className={styles} 
      onClick={onClick} 
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
