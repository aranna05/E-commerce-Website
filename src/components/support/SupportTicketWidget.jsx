import { useState } from 'react';
import { Send, CheckCircle2, Ticket } from 'lucide-react';
import { Button } from '../ui/Button';
import { useAuthStore } from '../../store/authStore';

export default function SupportTicketWidget() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'Order Inquiry', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const token = useAuthStore((state) => state.token);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await fetch('/api/support/ticket', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(formData),
      });
    } catch {
      // ignore, mock fallback
    }

    setLoading(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-8 rounded-3xl bg-[var(--bg-surface-1)] border border-[var(--border)] text-center space-y-4 max-w-lg mx-auto">
        <CheckCircle2 size={48} className="text-[var(--success)] mx-auto" />
        <h3 className="font-display font-bold text-2xl text-[var(--text-primary)]">Ticket Created!</h3>
        <p className="text-sm text-[var(--text-secondary)]">
          Our support team has received your ticket. We usually respond within 2 hours.
        </p>
        <Button onClick={() => setSubmitted(false)} variant="secondary" size="md">
          Submit Another Ticket
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface-1)] border border-[var(--border)] space-y-4 max-w-2xl mx-auto shadow-[var(--shadow-md)]">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2.5 rounded-xl bg-[var(--brand-glow)] text-[var(--brand)]">
          <Ticket size={22} />
        </div>
        <div>
          <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">Submit a Support Ticket</h3>
          <p className="text-xs text-[var(--text-muted)]">Fill out the form below and we'll get back to you ASAP</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Your Name</label>
          <input
            type="text"
            placeholder="Aronno Saha"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Email Address</label>
          <input
            type="email"
            placeholder="user@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)]"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Issue Category</label>
        <select
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)]"
        >
          <option value="Order Inquiry">Order Inquiry & Tracking</option>
          <option value="3D Viewer Issue">3D Viewer / Technical Bug</option>
          <option value="Payment / Refund">bKash / Nagad / Refund Issue</option>
          <option value="Product Return">Return / Replacement Request</option>
          <option value="Other">Other Question</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[var(--text-secondary)] mb-1">Message Details</label>
        <textarea
          placeholder="Describe your issue or order ID here..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          rows={4}
          required
          className="w-full px-4 py-2.5 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)] resize-none"
        />
      </div>

      <Button type="submit" loading={loading} variant="primary" size="lg" className="w-full gap-2">
        <Send size={18} /> Submit Ticket
      </Button>
    </form>
  );
}
