import { Star } from 'lucide-react';
import PropTypes from 'prop-types';
import { cn } from '../../utils/cn';

/**
 * Star rating display component.
 * @param {number} props.value - Rating 0–5
 * @param {boolean} props.interactive - If true, renders as clickable inputs
 * @param {function} props.onChange - Called with new rating value when interactive
 * @param {string} props.className
 */
export default function Rating({ value = 0, interactive = false, onChange, className }) {
  return (
    <div className={cn('flex items-center gap-0.5', className)} aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => {
        const filled = i < Math.floor(value);
        const partial = !filled && i < value;
        return (
          <button
            key={i}
            type={interactive ? 'button' : undefined}
            disabled={!interactive}
            onClick={() => interactive && onChange?.(i + 1)}
            className={cn(
              'relative text-[var(--accent)]',
              interactive && 'cursor-pointer hover:scale-110 transition-transform'
            )}
            aria-label={interactive ? `Rate ${i + 1} star` : undefined}
          >
            {partial ? (
              <span className="relative">
                <Star size={14} className="text-[var(--bg-surface-3)]" fill="currentColor" />
                <span className="absolute inset-0 overflow-hidden" style={{ width: `${(value - i) * 100}%` }}>
                  <Star size={14} fill="currentColor" />
                </span>
              </span>
            ) : (
              <Star
                size={14}
                fill={filled ? 'currentColor' : 'none'}
                className={filled ? 'text-[var(--accent)]' : 'text-[var(--bg-surface-3)]'}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

Rating.propTypes = {
  value: PropTypes.number,
  interactive: PropTypes.bool,
  onChange: PropTypes.func,
  className: PropTypes.string,
};
