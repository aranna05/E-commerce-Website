import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

/**
 * Full-screen mobile navigation overlay.
 * @param {boolean} props.isOpen
 * @param {Array<{href:string, label:string}>} props.links
 * @param {string} props.currentPath
 */
export default function MobileMenu({ isOpen, links, currentPath }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.25 }}
          className="fixed top-16 inset-x-0 z-[var(--z-dropdown)] md:hidden"
        >
          <div className="mx-4 mt-2 rounded-2xl bg-[var(--glass-bg)] backdrop-blur-[20px] border border-[var(--glass-border)] shadow-[var(--shadow-lg)] overflow-hidden">
            <nav className="py-4 px-2" aria-label="Mobile navigation">
              {links.map((link, i) => {
                const active =
                  currentPath === link.href ||
                  (link.href !== '/' && currentPath.startsWith(link.href));
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <Link
                      to={link.href}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                        active
                          ? 'bg-[var(--brand-glow)] text-[var(--brand)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

MobileMenu.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  links: PropTypes.arrayOf(
    PropTypes.shape({ href: PropTypes.string, label: PropTypes.string })
  ).isRequired,
  currentPath: PropTypes.string.isRequired,
};
