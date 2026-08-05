import { useState } from 'react';
import { MessageSquare, ThumbsUp, Send } from 'lucide-react';
import PropTypes from 'prop-types';
import Rating from '../ui/Rating';
import { Button } from '../ui/Button';

export default function ReviewsSection({ rating = 4.8, reviewCount = 120 }) {
  const [reviews, setReviews] = useState([
    {
      id: 'r1',
      author: 'Tanvir Hossain',
      date: '3 days ago',
      rating: 5,
      comment: 'The 3D model feature was super helpful to see the material texture before ordering. Product delivered in perfect condition.',
      likes: 12,
    },
    {
      id: 'r2',
      author: 'Mariam Sultana',
      date: '1 week ago',
      rating: 5,
      comment: 'Super fast delivery in Chittagong! Paid with Nagad without any issues.',
      likes: 8,
    },
  ]);

  const [newComment, setNewComment] = useState('');
  const [userRating, setUserRating] = useState(5);
  const [authorName, setAuthorName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim() || !authorName.trim()) return;

    setReviews([
      {
        id: `r_${Date.now()}`,
        author: authorName,
        date: 'Just now',
        rating: userRating,
        comment: newComment,
        likes: 0,
      },
      ...reviews,
    ]);

    setNewComment('');
    setAuthorName('');
  };

  return (
    <div className="mt-16 pt-12 border-t border-[var(--border)]">
      <h2 className="font-display font-bold text-2xl text-[var(--text-primary)] mb-8">
        Customer Reviews & Feedback ({reviews.length})
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Rating Breakdown */}
        <div className="lg:col-span-4 p-6 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] h-fit space-y-4">
          <div className="text-center">
            <span className="font-mono text-5xl font-bold text-[var(--text-primary)]">{rating}</span>
            <div className="flex justify-center my-2">
              <Rating value={rating} />
            </div>
            <p className="text-xs text-[var(--text-muted)]">Based on {reviewCount} verified reviews</p>
          </div>

          <div className="space-y-2 pt-4 border-t border-[var(--border)] text-xs text-[var(--text-secondary)]">
            {[5, 4, 3, 2, 1].map((stars) => {
              const pct = stars === 5 ? 82 : stars === 4 ? 12 : 3;
              return (
                <div key={stars} className="flex items-center gap-2">
                  <span className="w-4">{stars}★</span>
                  <div className="flex-1 h-2 rounded-full bg-[var(--bg-surface-2)] overflow-hidden">
                    <div className="h-full bg-[var(--accent)]" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="w-8 text-right font-mono">{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reviews List & Write Form */}
        <div className="lg:col-span-8 space-y-8">
          {/* Write a Review Form */}
          <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] space-y-4">
            <h3 className="font-display font-semibold text-base text-[var(--text-primary)] flex items-center gap-2">
              <MessageSquare size={18} className="text-[var(--brand)]" /> Write a Review
            </h3>

            <div className="flex items-center gap-3">
              <span className="text-xs text-[var(--text-secondary)]">Your Rating:</span>
              <Rating value={userRating} interactive onChange={setUserRating} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Your Name"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)]"
              />
            </div>

            <textarea
              placeholder="Share details of your experience with this product..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              rows={3}
              required
              className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)] resize-none"
            />

            <Button type="submit" variant="primary" size="md" className="gap-2">
              <Send size={16} /> Submit Review
            </Button>
          </form>

          {/* List */}
          <div className="space-y-4">
            {reviews.map((rev) => (
              <div key={rev.id} className="p-5 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[var(--brand-glow)] text-[var(--brand)] font-bold text-xs flex items-center justify-center">
                      {rev.author[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-[var(--text-primary)]">{rev.author}</h4>
                      <p className="text-xs text-[var(--text-muted)]">{rev.date}</p>
                    </div>
                  </div>
                  <Rating value={rev.rating} />
                </div>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{rev.comment}</p>

                <button
                  onClick={() => {
                    setReviews(reviews.map((r) => r.id === rev.id ? { ...r, likes: r.likes + 1 } : r));
                  }}
                  className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--brand)] transition-colors"
                >
                  <ThumbsUp size={14} /> Helpful ({rev.likes})
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

ReviewsSection.propTypes = {
  rating: PropTypes.number,
  reviewCount: PropTypes.number,
};
