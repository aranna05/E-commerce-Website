import PropTypes from 'prop-types';
import { cn } from '../../utils/cn';

/**
 * Skeleton loading placeholder.
 * @param {string} props.className - Controls width, height, border-radius
 */
export function Skeleton({ className }) {
  return <div className={cn('skeleton', className)} aria-hidden="true" />;
}

Skeleton.propTypes = { className: PropTypes.string };

/** Product card skeleton */
export function ProductCardSkeleton() {
  return (
    <div className="rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] overflow-hidden">
      <Skeleton className="w-full aspect-square" />
      <div className="p-4 space-y-3">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-4/5" />
        <div className="flex justify-between items-center pt-1">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-8 w-20 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
