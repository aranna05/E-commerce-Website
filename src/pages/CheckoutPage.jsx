import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import CheckoutForm from '../components/checkout/CheckoutForm';
import PaymentMethodSelector, { PAYMENT_METHODS } from '../components/checkout/PaymentMethodSelector';
import OrderSummary from '../components/checkout/OrderSummary';
import { Button } from '../components/ui/Button';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, clearCart } = useCartStore();
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);

  const [selectedPayment, setSelectedPayment] = useState('bkash');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(null);
  const [validationError, setValidationError] = useState('');

  const [shippingData, setShippingData] = useState({
    fullName: '',
    phone: '',
    city: 'Dhaka',
    area: '',
    address: '',
    notes: '',
  });

  const [paymentFormData, setPaymentFormData] = useState({
    mobileNumber: '',
    transactionId: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    cardName: '',
  });

  const handleShippingChange = (field, value) => {
    setShippingData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePaymentFormChange = (field, value) => {
    setPaymentFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePlaceOrder = async () => {
    if (!items.length) return;
    if (!user || user.role === 'admin') { navigate('/account'); return; }
    const requiredFields = ['fullName', 'phone', 'city', 'area', 'address'];
    if (requiredFields.some((field) => !String(shippingData[field] || '').trim())) {
      setValidationError('Please complete every required delivery address field.');
      return;
    }
    if (!/^01\d{9}$/.test(shippingData.phone.trim())) {
      setValidationError('Enter a valid 11-digit Bangladesh mobile number.');
      return;
    }
    const mobilePayment = ['bkash', 'nagad', 'rocket'].includes(selectedPayment);
    if (mobilePayment && (!paymentFormData.mobileNumber || !paymentFormData.transactionId)) {
      setValidationError('Enter the mobile wallet number and transaction reference.');
      return;
    }
    if (selectedPayment === 'card' && (!paymentFormData.cardName || !paymentFormData.cardNumber || !paymentFormData.cardExpiry || !paymentFormData.cardCvc)) {
      setValidationError('Complete every card payment field.');
      return;
    }
    setValidationError('');

    const chosenMethod = PAYMENT_METHODS.find((m) => m.id === selectedPayment);

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          items,
          paymentMethod: chosenMethod ? chosenMethod.name : selectedPayment,
          shippingAddress: shippingData,
          paymentDetails: paymentFormData,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setOrderConfirmed(json.order);
        clearCart();
      } else {
        alert(json.message || 'Error placing order');
      }
    } catch {
      setValidationError('Order could not be submitted. Check that the server is running and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderConfirmed) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="container pt-32 pb-20 max-w-lg mx-auto text-center space-y-6"
      >
        <div className="w-20 h-20 rounded-full bg-[var(--success-soft)] text-[var(--success)] flex items-center justify-center mx-auto">
          <CheckCircle2 size={48} />
        </div>

        <div className="space-y-2">
          <h1 className="font-display font-extrabold text-3xl text-[var(--text-primary)]">Order Confirmed!</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Thank you for shopping with AroBroMart. Your order has been placed successfully.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-[var(--bg-surface-1)] border border-[var(--border)] text-left space-y-3 font-mono text-sm">
          <div className="flex justify-between">
            <span className="text-[var(--text-muted)]">Order ID:</span>
            <span className="font-bold text-[var(--brand)]">{orderConfirmed.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--text-muted)]">Tracking ID:</span>
            <span className="font-bold text-[var(--text-primary)]">{orderConfirmed.trackingNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--text-muted)]">Payment Method:</span>
            <span className="font-bold text-[var(--accent)]">{orderConfirmed.paymentMethod}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--text-muted)]">Status:</span>
            <span className="font-bold text-[var(--success)]">{orderConfirmed.status}</span>
          </div>
        </div>

        <div className="flex gap-4 justify-center">
          <Link to="/account">
            <Button variant="secondary" size="md">
              View Order History
            </Button>
          </Link>
          <Link to="/products">
            <Button variant="primary" size="md" className="gap-2">
              Continue Shopping <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </motion.div>
    );
  }

  if (!items.length) {
    return (
      <div className="container pt-32 pb-20 text-center space-y-4 max-w-md mx-auto">
        <ShoppingBag size={40} className="mx-auto text-[var(--text-muted)]" />
        <h2 className="text-xl font-bold">No items to checkout</h2>
        <Link to="/products" className="text-[var(--brand)] font-bold">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="container pt-28 pb-16 min-h-[85vh]"
    >
      <h1 className="font-display font-extrabold text-3xl text-[var(--text-primary)] mb-8">
        Checkout & Payment
      </h1>
      {validationError && <div className="mb-5 p-3 rounded-xl bg-[var(--error-soft)] text-[var(--error)] text-sm">{validationError}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form & Payment Selector */}
        <div className="lg:col-span-7 space-y-8">
          <CheckoutForm shippingData={shippingData} onChange={handleShippingChange} />
          <PaymentMethodSelector
            selectedMethod={selectedPayment}
            onSelect={setSelectedPayment}
            formData={paymentFormData}
            onFormChange={handlePaymentFormChange}
          />
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-5">
          <OrderSummary
            items={items}
            onPlaceOrder={handlePlaceOrder}
            isSubmitting={isSubmitting}
          />
        </div>
      </div>
    </motion.div>
  );
}
