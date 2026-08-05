import PropTypes from 'prop-types';
import { cn } from '../../utils/cn';

const variants = {
  primary: 'bg-[var(--brand)] hover:bg-[var(--brand-hover)] text-white shadow-[var(--shadow-brand)]',
  secondary: 'bg-[var(--bg-surface-2)] hover:bg-[var(--bg-surface-3)] text-[var(--text-primary)] border border-[var(--border)]',
  accent: 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white',
  ghost: 'bg-transparent hover:bg-[var(--bg-surface-2)] text-[var(--text-primary)]',
  danger: 'bg-[var(--error)] hover:opacity-90 text-white',
  outline: 'bg-transparent border-2 border-[var(--brand)] text-[var(--brand)] hover:bg-[var(--brand-glow)]',
};

const sizes = {
  sm: 'h-8 px-3 text-sm rounded-[var(--radius-md)]',
  md: 'h-10 px-5 text-sm rounded-[var(--radius-lg)]',
  lg: 'h-12 px-7 text-base rounded-[var(--radius-lg)]',
  xl: 'h-14 px-9 text-lg rounded-[var(--radius-xl)]',
  icon: 'h-10 w-10 rounded-[var(--radius-lg)]',
};

/**
 * Reusable Button component with variant and size system.
 *
 * @param {object} props
 * @param {'primary'|'secondary'|'accent'|'ghost'|'danger'|'outline'} props.variant
 * @param {'sm'|'md'|'lg'|'xl'|'icon'} props.size
 * @param {boolean} props.loading - Shows spinner when true
 * @param {boolean} props.disabled
 * @param {string} props.className
 * @param {React.ReactNode} props.children
 */
export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className,
  children,
  ...props
}) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 font-semibold',
        'transition-all duration-[var(--transition-base)] cursor-pointer',
        'focus-visible:outline-2 focus-visible:outline-[var(--brand)] focus-visible:outline-offset-3',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        'active:scale-[0.97]',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      )}
      {children}
    </button>
  );
}

Button.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary', 'accent', 'ghost', 'danger', 'outline']),
  size: PropTypes.oneOf(['sm', 'md', 'lg', 'xl', 'icon']),
  loading: PropTypes.bool,
  disabled: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};
