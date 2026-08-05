import PropTypes from 'prop-types';
import { cn } from '../../utils/cn';

/**
 * Animated loading spinner.
 * @param {'sm'|'md'|'lg'} props.size
 * @param {string} props.className
 */
export function Spinner({ size = 'md', className }) {
  const sizes = { sm: 'w-4 h-4 border-2', md: 'w-8 h-8 border-2', lg: 'w-12 h-12 border-[3px]' };
  return (
    <div
      className={cn(
        'rounded-full border-[var(--border)] border-t-[var(--brand)] animate-spin',
        sizes[size],
        className
      )}
      role="status"
      aria-label="Loading"
    />
  );
}

Spinner.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  className: PropTypes.string,
};
