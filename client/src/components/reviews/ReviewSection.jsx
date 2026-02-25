import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import Button from '../common/Button';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const ReviewSection = ({ type, id }) => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState(null);

  const fetchReviews = async () => {
    try {
      const res = await api.get(`/reviews/${type}/${id}`);
      if (res.data.success) {
        setReviews(res.data.data);
      }
    } catch (err) {
      console.error("Failed to fetch reviews", err);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [id, type]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const payload = {
        rating,
        comment,
        [type]: id
      };
      
      const res = await api.post('/reviews', payload);
      if (res.data.success) {
        setComment('');
        setRating(5);
        fetchReviews(); // Refresh list
        toast.success('Review submitted successfully!');
      }
    } catch (err) {
      console.error("Submission error:", err);
      setError(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  const deleteReview = async (reviewId) => {
    if (!window.confirm('Delete this review?')) return;
    try {
      await api.delete(`/reviews/${reviewId}`);
      toast.success('Review deleted');
      fetchReviews();
    } catch (err) {
      toast.error('Delete failed');
    }
  };

  return (
    <section className="mt-16 border-t border-white/10 pt-16">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <h2 className="text-4xl font-heading font-black text-white uppercase italic">
          Reviews <span className="text-primary">({reviews.length})</span>
        </h2>
        
        {user && (
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className={`text-2xl transition-colors ${rating >= star ? 'text-primary' : 'text-gray-600'}`}
              >
                ★
              </button>
            ))}
          </div>
        )}
      </div>

      {user ? (
        <form onSubmit={handleSubmit} className="mb-16 bg-dark-paper p-6 rounded-2xl border border-white/5">
          {error && <div className="text-red-500 mb-4 text-sm font-bold uppercase">{error}</div>}
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your experience..."
            className="w-full bg-dark border border-white/10 rounded-xl px-4 py-4 text-white focus:border-primary outline-none transition-colors resize-none mb-4 min-h-[100px]"
            required
          ></textarea>
          <div className="flex justify-end">
            <Button type="submit" disabled={loading} size="sm">
              {loading ? 'Submitting...' : 'Post Review'}
            </Button>
          </div>
        </form>
      ) : (
        <div className="mb-16 p-8 bg-primary/5 border border-primary/20 rounded-2xl text-center">
          <p className="text-gray-400 font-bold uppercase tracking-widest mb-4">You must be logged in to leave a review</p>
          <Button to="/login" variant="outline" size="sm">Login Now</Button>
        </div>
      )}

      <div className="space-y-8">
        {fetching ? (
          <div className="text-gray-500 italic">Loading reviews...</div>
        ) : reviews.length > 0 ? (
          reviews.map((rev) => (
            <div key={rev._id} className="bg-dark-paper/50 p-8 rounded-2xl border border-white/5 relative group">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-white font-bold text-lg">{rev.user?.name}</h4>
                  <div className="flex text-primary text-sm gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>{i < rev.rating ? '★' : '☆'}</span>
                    ))}
                  </div>
                </div>
                <span className="text-gray-600 text-xs uppercase font-bold tracking-tighter">
                  {new Date(rev.createdAt).toLocaleDateString()}
                </span>
              </div>
              <p className="text-gray-400 italic leading-relaxed">"{rev.comment}"</p>
              
              {(user?._id === rev.user?._id || user?.role === 'admin') && (
                <button 
                  onClick={() => deleteReview(rev._id)}
                  className="absolute top-4 right-4 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-red-500/10 rounded-full"
                >
                  <i className="fas fa-trash text-xs"></i>
                </button>
              )}
            </div>
          ))
        ) : (
          <div className="text-gray-600 text-center py-12 border-2 border-dashed border-white/5 rounded-2xl font-bold uppercase tracking-widest">
            No reviews yet. Be the first!
          </div>
        )}
      </div>
    </section>
  );
};

export default ReviewSection;
