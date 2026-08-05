import { User, Phone, MapPin, Building, FileText } from 'lucide-react';
import PropTypes from 'prop-types';

export default function CheckoutForm({ shippingData, onChange }) {
  return (
    <div className="p-6 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] space-y-4">
      <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
        Shipping Address & Contact Information
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name */}
        <div>
          <label className="block text-xs text-[var(--text-secondary)] mb-1">Full Name</label>
          <div className="relative">
            <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              placeholder="Aronno Saha"
              value={shippingData.fullName || ''}
              onChange={(e) => onChange('fullName', e.target.value)}
              required
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)]"
            />
          </div>
        </div>

        {/* Mobile Number */}
        <div>
          <label className="block text-xs text-[var(--text-secondary)] mb-1">Phone Number</label>
          <div className="relative">
            <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="tel"
              placeholder="01712345678"
              value={shippingData.phone || ''}
              onChange={(e) => onChange('phone', e.target.value)}
              required
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)] font-mono"
            />
          </div>
        </div>

        {/* Division / City */}
        <div>
          <label className="block text-xs text-[var(--text-secondary)] mb-1">City / Division</label>
          <div className="relative">
            <Building size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <select
              value={shippingData.city || 'Dhaka'}
              onChange={(e) => onChange('city', e.target.value)}
              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)]"
            >
              <option value="Dhaka">Dhaka</option>
              <option value="Chittagong">Chittagong</option>
              <option value="Sylhet">Sylhet</option>
              <option value="Rajshahi">Rajshahi</option>
              <option value="Khulna">Khulna</option>
              <option value="Barisal">Barisal</option>
              <option value="Rangpur">Rangpur</option>
              <option value="Mymensingh">Mymensingh</option>
            </select>
          </div>
        </div>

        {/* Area / Thana */}
        <div>
          <label className="block text-xs text-[var(--text-secondary)] mb-1">Area / Thana</label>
          <input
            type="text"
            placeholder="Gulshan-2 / Dhanmondi / Banani"
            value={shippingData.area || ''}
            onChange={(e) => onChange('area', e.target.value)}
            required
            className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)]"
          />
        </div>
      </div>

      {/* Street Address */}
      <div>
        <label className="block text-xs text-[var(--text-secondary)] mb-1">Full Street Address</label>
        <div className="relative">
          <MapPin size={16} className="absolute left-3.5 top-3 text-[var(--text-muted)]" />
          <textarea
            placeholder="House 42, Road 11, Block D..."
            value={shippingData.address || ''}
            onChange={(e) => onChange('address', e.target.value)}
            rows={2}
            required
            className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)] resize-none"
          />
        </div>
      </div>

      {/* Special Instructions */}
      <div>
        <label className="block text-xs text-[var(--text-secondary)] mb-1">Order Notes (Optional)</label>
        <div className="relative">
          <FileText size={16} className="absolute left-3.5 top-3 text-[var(--text-muted)]" />
          <textarea
            placeholder="e.g. Call before delivery, deliver after 2 PM..."
            value={shippingData.notes || ''}
            onChange={(e) => onChange('notes', e.target.value)}
            rows={2}
            className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)] resize-none"
          />
        </div>
      </div>
    </div>
  );
}

CheckoutForm.propTypes = {
  shippingData: PropTypes.object.isRequired,
  onChange: PropTypes.func.isRequired,
};
