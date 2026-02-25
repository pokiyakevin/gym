import { Link } from 'react-router-dom';
import { cn } from '../../utils';

const TrainerCard = ({ trainer, className }) => {
  const { name, image, specialization, rating, _id } = trainer;

  return (
    <div className={cn("group relative rounded-xl overflow-hidden bg-dark-paper", className)}>
      <div className="relative h-96 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-90"></div>
        
        <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="text-2xl font-heading font-bold text-white mb-1 group-hover:text-primary transition-colors">{name}</h3>
          <p className="text-primary font-bold uppercase text-sm tracking-wider mb-3">{specialization[0]}</p>
          
          <div className="flex items-center gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < Math.round(rating) ? "" : "text-gray-600"}>★</span>
              ))}
            </div>
            <span className="text-gray-400 text-sm">({rating.toFixed(1)})</span>
          </div>

          <Link 
            to={`/trainers/${_id}`}
            className="inline-block text-white border-b-2 border-primary pb-0.5 opacity-0 group-hover:opacity-100 transition-all duration-300 delay-200 hover:text-primary"
          >
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TrainerCard;
