/* ============================================================
   AL MASHOOQ — Razorpay Payment Integration
   ============================================================
   SETUP: Replace YOUR_RAZORPAY_KEY_ID with your actual key.
   Get it from: https://dashboard.razorpay.com/app/keys
   Test Key starts with: rzp_test_
   Live Key starts with: rzp_live_
   ============================================================ */

const RAZORPAY_CONFIG = {
  key: 'rzp_test_1DP5mmOlF5G5ag', // Razorpay Official Public Test Key
  currency: 'INR',
  name: 'Al Mashooq',
  description: 'Premium Attars & Keffiyeh',
  image: 'Al Mashooq.jpeg',
  theme: { color: '#d4af37' }
};

function initRazorpay(orderData, onSuccess, onFailure) {
  if (typeof Razorpay === 'undefined') {
    showToast('Payment gateway loading failed. Please refresh.', 'error');
    return;
  }

  const options = {
    ...RAZORPAY_CONFIG,
    amount: orderData.amount * 100, // in paise
    order_id: undefined, // For real backend integration, pass server-side order_id
    prefill: {
      name:    orderData.name,
      contact: orderData.phone,
      email:   orderData.email || ''
    },
    notes: {
      address: orderData.address,
      pincode: orderData.pincode
    },
    handler: function (response) {
      // Payment successful
      const orderRecord = {
        paymentId:  response.razorpay_payment_id,
        orderId:    response.razorpay_order_id || ('ORD-' + Date.now()),
        amount:     orderData.amount,
        items:      orderData.items,
        customer:   orderData,
        timestamp:  new Date().toISOString()
      };

      // Save order to localStorage
      const orders = JSON.parse(localStorage.getItem('alm_orders') || '[]');
      orders.push(orderRecord);
      localStorage.setItem('alm_orders', JSON.stringify(orders));
      localStorage.setItem('alm_last_order', JSON.stringify(orderRecord));

      // Send order confirmation email via EmailJS
      sendOrderConfirmationEmail(orderRecord);

      // Clear cart
      localStorage.removeItem('alm_cart');

      if (onSuccess) onSuccess(orderRecord);
    },
    modal: {
      ondismiss: function () {
        showToast('Payment cancelled.', 'error');
        if (onFailure) onFailure();
      }
    }
  };

  try {
    const rzp = new Razorpay(options);
    rzp.on('payment.failed', function (response) {
      showToast('Payment failed: ' + response.error.description, 'error');
      if (onFailure) onFailure(response.error);
    });
    rzp.open();
  } catch (e) {
    console.error('Razorpay error:', e);
    showToast('Could not open payment. Check your Razorpay key.', 'error');
  }
}

function sendOrderConfirmationEmail(order) {
  if (typeof emailjs === 'undefined') return;

  const itemsList = order.items.map(i =>
    `${i.name} (${i.size}) x${i.qty} = ₹${i.price * i.qty}`
  ).join('\n');

  const params = {
    to_email:   'razia27sajad2003@gmail.com',
    customer_name: order.name,
    customer_phone: order.phone,
    customer_address: `${order.address}, ${order.pincode}`,
    order_id:   order.orderId,
    payment_id: order.paymentId,
    items_list: itemsList,
    total:      '₹' + order.amount,
    order_date: new Date(order.timestamp).toLocaleString('en-IN')
  };

  emailjs.send(
    window.EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
    window.EMAILJS_ORDER_TEMPLATE_ID || 'YOUR_ORDER_TEMPLATE_ID',
    params
  ).catch(err => console.warn('Order email failed:', err));
}
