import { useEffect, useState } from 'react';
import { BarChart3, Users, Package, Boxes, TicketCheck, Plus, Trash2 } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';
import { useAuthStore } from '../store/authStore';

const statuses = ['Pending', 'Paid', 'Processing', 'Shipped', 'Delivered', 'Cancelled', 'Confirmed (COD)'];
const emptyProduct = { name: '', category: 'electronics', price: '', stock: '', description: '' };

export default function CrmPage() {
  const [tab, setTab] = useState('analytics');
  const [analytics, setAnalytics] = useState(null);
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [form, setForm] = useState(emptyProduct);
  const [message, setMessage] = useState('');
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const adminHeaders = { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` };

  const load = async () => {
    try {
      const [analyticsRes, customersRes, ordersRes, productsRes, ticketsRes] = await Promise.all([
        fetch('/api/crm/analytics', { headers: adminHeaders }), fetch('/api/crm/customers', { headers: adminHeaders }), fetch('/api/orders', { headers: adminHeaders }), fetch('/api/products'), fetch('/api/crm/tickets', { headers: adminHeaders }),
      ]);
      setAnalytics((await analyticsRes.json()).data);
      setCustomers((await customersRes.json()).data || []);
      setOrders((await ordersRes.json()).data || []);
      setProducts((await productsRes.json()).data || []);
      setTickets((await ticketsRes.json()).data || []);
    } catch { setMessage('Could not reach the Express server. Start it with npm run server.'); }
  };
  useEffect(() => { load(); }, [token]);

  const request = async (url, options) => {
    const response = await fetch(url, { headers: adminHeaders, ...options });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Request failed');
    await load();
    return result;
  };
  const addProduct = async (event) => {
    event.preventDefault();
    try { await request('/api/crm/products', { method: 'POST', body: JSON.stringify(form) }); setForm(emptyProduct); setMessage('Product added to inventory.'); }
    catch (error) { setMessage(error.message); }
  };
  const updateOrder = async (id, status) => { try { await request(`/api/crm/orders/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }); } catch (error) { setMessage(error.message); } };
  const resolveTicket = async (id) => { try { await request(`/api/crm/tickets/${id}`, { method: 'PATCH', body: JSON.stringify({ status: 'Resolved' }) }); } catch (error) { setMessage(error.message); } };
  const deleteProduct = async (id) => { if (!window.confirm('Delete this product from the catalog?')) return; try { await request(`/api/crm/products/${id}`, { method: 'DELETE' }); } catch (error) { setMessage(error.message); } };

  const tabs = [
    ['analytics', 'Analytics', BarChart3], ['customers', 'Customers', Users], ['orders', 'Orders', Package], ['inventory', 'Inventory', Boxes], ['tickets', 'Support', TicketCheck],
  ];
  return (
    <main className="container pt-28 pb-16 min-h-screen">
      <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
      <div><p className="text-xs font-bold uppercase tracking-widest text-[var(--brand)]">Administrator business console</p><h1 className="font-display font-extrabold text-3xl">CRM Dashboard</h1></div>
        {message && <p className="text-sm self-center text-[var(--accent)]">{message}</p>}
      </div>
      <div className="flex gap-2 overflow-x-auto mb-8 pb-1">
        {tabs.map(([id, label, Icon]) => <button key={id} onClick={() => setTab(id)} className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold ${tab === id ? 'bg-[var(--brand)] text-white' : 'bg-[var(--bg-surface-1)] text-[var(--text-secondary)] border border-[var(--border)]'}`}><Icon size={16} />{label}</button>)}
      </div>

      {tab === 'analytics' && <section className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[["Total sales", analytics ? formatCurrency(analytics.totalSales) : '…'], ['Orders', analytics?.totalOrders ?? '…'], ['Registered users', analytics?.activeUsers ?? '…'], ['Open tickets', analytics?.openTickets ?? '…']].map(([label, value]) => <div key={label} className="p-5 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)]"><p className="text-xs text-[var(--text-muted)]">{label}</p><p className="font-mono font-bold text-xl mt-1 text-[var(--text-primary)]">{value}</p></div>)}
        </div>
        <div className="p-6 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)]"><h2 className="font-display font-bold text-lg mb-3">Low inventory alerts</h2>{analytics?.lowInventory?.length ? analytics.lowInventory.map((product) => <p key={product.id} className="text-sm py-2 border-b border-[var(--border)] last:border-0">{product.name} <span className="font-mono text-[var(--error)]">— {product.stock} left</span></p>) : <p className="text-sm text-[var(--success)]">All products have sufficient stock.</p>}</div>
      </section>}

      {tab === 'customers' && <section className="grid md:grid-cols-2 gap-4">{customers.map((customer) => <article key={customer.id} className="p-5 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)]"><div className="flex items-center gap-3"><img src={customer.avatar} alt="" className="w-10 h-10 rounded-full"/><div><h2 className="font-bold">{customer.name}</h2><p className="text-xs text-[var(--text-muted)]">{customer.email}</p></div></div><p className="mt-4 text-sm text-[var(--text-secondary)]">Purchase history: {customer.orders.length} order(s)</p>{customer.orders.map((order) => <p key={order.id} className="text-xs font-mono mt-1">{order.id} · {formatCurrency(order.total)} · {order.status}</p>)}</article>)}</section>}

      {tab === 'orders' && <section className="space-y-3">{orders.map((order) => <article key={order.id} className="p-4 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] flex flex-col md:flex-row gap-3 justify-between"><div><p className="font-mono font-bold">{order.id}</p><p className="text-xs text-[var(--text-muted)]">{order.customerEmail || 'Existing customer'} · {formatCurrency(order.total)}</p></div><select aria-label={`Status for ${order.id}`} value={order.status} onChange={(event) => updateOrder(order.id, event.target.value)} className="px-3 py-2 rounded-lg bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm">{statuses.map((status) => <option key={status}>{status}</option>)}</select></article>)}</section>}

      {tab === 'inventory' && <section className="grid lg:grid-cols-[360px_1fr] gap-6"><form onSubmit={addProduct} className="p-5 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] space-y-3"><h2 className="font-display font-bold">Add product</h2>{[['name', 'Product name', 'text'], ['price', 'Price (BDT)', 'number'], ['stock', 'Stock quantity', 'number'], ['imageUrl', 'Exact product image URL (optional)', 'url']].map(([key, label, type]) => <input key={key} required={key !== 'imageUrl'} type={type} placeholder={label} value={form[key] || ''} onChange={(event) => setForm({ ...form, [key]: event.target.value })} className="w-full p-3 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm"/>)}<p className="text-xs text-[var(--text-muted)]">Leave image URL blank to generate a matching AI product image automatically.</p><select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className="w-full p-3 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm">{['electronics','apparel','home','beauty','sports'].map((category) => <option key={category}>{category}</option>)}</select><textarea placeholder="Description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} className="w-full p-3 rounded-xl bg-[var(--bg-surface-2)] border border-[var(--border)] text-sm"/><button className="w-full py-3 rounded-xl bg-[var(--brand)] text-white font-bold flex justify-center gap-2"><Plus size={18}/>Add to catalog</button></form><div className="space-y-2">{products.map((product) => <div key={product.id} className="p-4 rounded-xl bg-[var(--bg-surface-1)] border border-[var(--border)] flex justify-between gap-3"><div><p className="font-semibold text-sm">{product.name}</p><p className="text-xs text-[var(--text-muted)]">{formatCurrency(product.price)} · {product.stock} in stock · Interactive 3D enabled</p></div><button onClick={() => deleteProduct(product.id)} className="text-[var(--error)]" aria-label={`Delete ${product.name}`}><Trash2 size={18}/></button></div>)}</div></section>}

      {tab === 'tickets' && <section className="space-y-3">{tickets.length ? tickets.map((ticket) => <article key={ticket.id} className="p-5 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] flex flex-col sm:flex-row justify-between gap-3"><div><p className="font-mono text-xs text-[var(--brand)]">{ticket.id} · {ticket.status}</p><h2 className="font-bold mt-1">{ticket.subject}</h2><p className="text-sm text-[var(--text-secondary)] mt-1">{ticket.message}</p><p className="text-xs text-[var(--text-muted)] mt-2">{ticket.name} — {ticket.email}</p></div>{ticket.status === 'Open' && <button onClick={() => resolveTicket(ticket.id)} className="self-start px-3 py-2 rounded-lg bg-[var(--success-soft)] text-[var(--success)] text-sm font-bold">Mark resolved</button>}</article>) : <p className="text-[var(--text-muted)]">No support tickets yet.</p>}</section>}
    </main>
  );
}
