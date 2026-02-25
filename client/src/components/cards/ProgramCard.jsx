import { Link } from 'react-router-dom';
import { cn } from '../../utils';

const ProgramCard = ({ program, className }) => {
  const { title, image, level, category, duration, calories, _id } = program;

  const levelColor = {
    Beginner: 'bg-green-500',
    Intermediate: 'bg-yellow-500',
    Advanced: 'bg-red-600',
  };

  return (
    <div className={cn("group relative overflow-hidden rounded-xl bg-dark-paper shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2", className)}>
      <div className="relative h-64 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent opacity-80"></div>
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex justify-between items-end">
            <span className={cn("text-xs font-bold uppercase py-1 px-3 rounded-full text-white tracking-wider mb-2 inline-block", levelColor[level] || 'bg-primary')}>
              {level}
            </span>
            <span className="text-xs font-bold uppercase text-primary tracking-wider mb-2">
              {category}
            </span>
          </div>
          <h3 className="text-xl font-heading font-bold text-white mb-1 group-hover:text-primary transition-colors">{title}</h3>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-6 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <span>⏱️</span>
            <span>{duration} min</span>
          </div>
          <div className="flex items-center gap-2">
            <span>🔥</span>
            <span>{calories} cal</span>
          </div>
        </div>
        
        <Link 
          to={`/programs/${_id}`}
          className="block w-full text-center py-3 border border-white/20 rounded-lg text-white font-bold uppercase tracking-wider hover:bg-primary hover:border-primary transition-all duration-300"
        >
          View Program
        </Link>
      </div>
    </div>
  );
};

export default ProgramCard;
