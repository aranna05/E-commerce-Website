import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../store/cartStore';
import { formatCurrency } from '../../utils/formatCurrency';
import { Button } from '../ui/Button';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity } = useCartStore();
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return <AnimatePresence>{isOpen && <>
    <motion.button aria-label="Close cart" onClick={closeCart} className="fixed inset-0 z-[var(--z-modal)] bg-black/45" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
    <motion.aside aria-label="Shopping cart" className="fixed right-0 top-0 bottom-0 z-[calc(var(--z-modal)+1)] w-full max-w-md bg-[var(--bg-surface-1)] border-l border-[var(--border)] shadow-[var(--shadow-lg)] flex flex-col" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 28, stiffness: 280 }}>
      <div className="flex items-center justify-between p-5 border-b border-[var(--border)]"><div className="flex items-center gap-2 font-display font-bold text-lg"><ShoppingBag size={20} className="text-[var(--brand)]" /> Your cart <span className="text-sm text-[var(--text-muted)]">({items.length})</span></div><button onClick={closeCart} className="p-2 rounded-lg hover:bg-[var(--bg-surface-2)]" aria-label="Close"><X size={20} /></button></div>
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {items.length === 0 ? <div className="h-full grid place-items-center text-center"><div><ShoppingBag size={40} className="mx-auto mb-3 text-[var(--text-muted)]" /><p className="font-semibold">Your cart is empty</p><p className="text-sm text-[var(--text-muted)] mt-1">Find something you&apos;ll love.</p><Button onClick={closeCart} variant="outline" className="mt-5">Continue shopping</Button></div></div> : items.map(item => <div key={item.id} className="flex gap-3"><img src={item.images?.[0]} alt="" className="w-20 h-20 rounded-xl object-cover bg-[var(--bg-surface-2)]" /><div className="min-w-0 flex-1"><p className="font-semibold text-sm line-clamp-2">{item.name}</p><p className="font-mono text-[var(--accent)] mt-1">{formatCurrency(item.price)}</p><div className="mt-2 flex items-center justify-between"><div className="flex items-center border border-[var(--border)] rounded-lg"><button aria-label="Decrease quantity" onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-1.5"><Minus size={14} /></button><span className="w-7 text-center text-sm">{item.quantity}</span><button aria-label="Increase quantity" onClick={() => updateQuantity(item.id, Math.min(item.stock, item.quantity + 1))} className="p-1.5"><Plus size={14} /></button></div><button onClick={() => removeItem(item.id)} className="p-1.5 text-[var(--text-muted)] hover:text-[var(--error)]" aria-label={`Remove ${item.name}`}><Trash2 size={16} /></button></div></div></div>)}
      </div>
      {items.length > 0 && <div className="p-5 border-t border-[var(--border)] space-y-4"><div className="flex justify-between font-semibold"><span>Subtotal</span><span className="font-mono text-[var(--accent)]">{formatCurrency(subtotal)}</span></div><p className="text-xs text-[var(--text-muted)]">Delivery and payment details are calculated at checkout.</p><Link to="/checkout" onClick={closeCart}><Button size="lg" className="w-full">Proceed to checkout</Button></Link><Link to="/cart" onClick={closeCart} className="block text-center text-sm font-semibold text-[var(--brand)]">View cart</Link></div>}
    </motion.aside>
  </>}</AnimatePresence>;
}
