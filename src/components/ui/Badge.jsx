import PropTypes from 'prop-types';
import { cn } from '../../utils/cn';

const variants = {
  brand: 'bg-[var(--brand-glow)] text-[var(--brand)] border border-[var(--brand)]/30',
  accent: 'bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/30',
  success: 'bg-[var(--success-soft)] text-[var(--success)] border border-[var(--success)]/30',
  warning: 'bg-[var(--warning-soft)] text-[var(--warning)] border border-[var(--warning)]/30',
  error: 'bg-[var(--error-soft)] text-[var(--error)] border border-[var(--error)]/30',
  info: 'bg-[var(--info-soft)] text-[var(--info)] border border-[var(--info)]/30',
  neutral: 'bg-[var(--bg-surface-2)] text-[var(--text-secondary)] border border-[var(--border)]',
};

/**
 * Badge / chip component for labels, statuses, and counts.
 *
 * @param {'brand'|'accent'|'success'|'warning'|'error'|'info'|'neutral'} props.variant
 * @param {string} props.className
 * @param {React.ReactNode} props.children
 */
export function Badge({ variant = 'brand', className, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-0.5',
        'text-xs font-semibold rounded-[var(--radius-full)]',
        'whitespace-nowrap',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

Badge.propTypes = {
  variant: PropTypes.oneOf(['brand', 'accent', 'success', 'warning', 'error', 'info', 'neutral']),
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};
