import { useEffect, useState } from 'react';
import { Package, Truck, Calendar, CreditCard } from 'lucide-react';
import { formatCurrency } from '../../utils/formatCurrency';
import { Badge } from '../ui/Badge';
import { useAuthStore } from '../../store/authStore';

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    fetch('/api/orders', { headers: { Authorization: `Bearer ${token}` } })
      .then((response) => response.json())
      .then((result) => setOrders(result.data || []))
      .catch(() => setOrders([]));
  }, [token]);

  return (
    <div className="space-y-6">
      <h3 className="font-display font-bold text-xl text-[var(--text-primary)]">
        Order History ({orders.length})
      </h3>

      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="p-6 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] space-y-4 hover:border-[var(--brand)]/30 transition-colors"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[var(--border)] text-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-[var(--brand-glow)] text-[var(--brand)]">
                  <Package size={20} />
                </div>
                <div>
                  <h4 className="font-mono font-bold text-[var(--text-primary)]">{order.id}</h4>
                  <div className="flex items-center gap-3 text-xs text-[var(--text-muted)] mt-0.5">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} /> {order.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <CreditCard size={12} /> {order.paymentMethod}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Badge variant={order.status === 'Delivered' ? 'success' : 'warning'}>
                  {order.status}
                </Badge>
                <span className="font-mono font-bold text-lg text-[var(--accent)]">
                  {formatCurrency(order.total)}
                </span>
              </div>
            </div>

            {/* Items */}
            <div className="space-y-2">
              {order.items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-[var(--text-secondary)]">
                    {item.quantity}x {item.name}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            {/* Tracking number */}
            <div className="pt-2 flex items-center gap-2 text-xs text-[var(--text-muted)]">
              <Truck size={14} className="text-[var(--brand)]" />
              Tracking Number: <span className="font-mono text-[var(--text-primary)] font-bold">{order.trackingNumber}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
