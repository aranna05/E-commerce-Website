import { Link } from 'react-router-dom';
import { Package, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const footerLinks = {
  Shop: [
    { label: 'All Products', href: '/products' },
    { label: 'Electronics', href: '/products?category=electronics' },
    { label: 'Apparel', href: '/products?category=apparel' },
    { label: 'Home & Living', href: '/products?category=home' },
    { label: 'Beauty', href: '/products?category=beauty' },
  ],
  Support: [
    { label: 'Help Center', href: '/support' },
    { label: 'Track Order', href: '/account' },
    { label: 'Returns & Refunds', href: '/support' },
    { label: 'Contact Us', href: '/support' },
    { label: 'FAQ', href: '/support' },
  ],
  Company: [
    { label: 'About Us', href: '/' },
    { label: 'Careers', href: '/' },
    { label: 'Press', href: '/' },
    { label: 'Privacy Policy', href: '/' },
    { label: 'Terms of Service', href: '/' },
  ],
};

const socials = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter / X' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--bg-surface-1)] border-t border-[var(--border)] mt-20">
      <div className="container py-16">
        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--brand)] to-[var(--accent)] flex items-center justify-center">
                <Package size={16} className="text-white" />
              </div>
              <span>
                <span className="gradient-text">Aro</span>BroMart
              </span>
            </Link>
            <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-5 max-w-xs">
              Bangladesh's premier e-commerce destination. Shop thousands of products with
              interactive 3D viewing, fast delivery, and 5 convenient payment methods.
            </p>
            <div className="space-y-2 text-sm text-[var(--text-muted)]">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-[var(--brand)]" />
                Savar, Dhaka
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-[var(--brand)]" />
                +880 1873918105
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-[var(--brand)]" />
                sahaaranna3@gmail.com
              </div>
            </div>
            {/* Socials */}
            <div className="flex items-center gap-3 mt-5">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg bg-[var(--bg-surface-2)] text-[var(--text-muted)] hover:bg-[var(--brand)] hover:text-white transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-[var(--text-primary)] mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-[var(--text-secondary)] hover:text-[var(--brand)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--text-muted)]">
            © 2026 AroBroMart. All rights reserved. Made by Aranna Saha from Bangladesh.
          </p>
          <div className="flex items-center gap-4 text-xs text-[var(--text-muted)]">
            <span className="flex items-center gap-1">
              🔒 SSL Secured
            </span>
            <span>|</span>
            <span>Payment: bKash · Nagad · Rocket · Card · COD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
