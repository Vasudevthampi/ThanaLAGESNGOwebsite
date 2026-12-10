import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { storeProducts } from '../shared/storeCatalog.js';

const razorpayApiUrl = 'https://api.razorpay.com/v1';

function invalidInput(message) {
  return Object.assign(new Error(message), { status: 400 });
}

function getConfiguredStoreOrigin() {
  const configuredOrigin = process.env.STORE_PUBLIC_ORIGIN;
  if (!configuredOrigin) return null;

  let url;
  try {
    url = new URL(configuredOrigin);
  } catch {
    return null;
  }

  const isLocalHttpOrigin =
    process.env.NODE_ENV !== 'production' &&
    url.protocol === 'http:' &&
    ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if (
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash ||
    (url.protocol !== 'https:' && !isLocalHttpOrigin) ||
    (configuredOrigin !== url.origin && configuredOrigin !== `${url.origin}/`)
  ) {
    return null;
  }

  return url.origin;
}

export function isStoreOriginAllowed(origin) {
  const configuredOrigin = getConfiguredStoreOrigin();
  return Boolean(configuredOrigin && origin === configuredOrigin);
}

export function getPaymentReadiness() {
  const catalogIsConfirmed =
    storeProducts.length > 0 &&
    storeProducts.every(
      (product) => product.referenceOnly === false
    );
  const enabled =
    process.env.RAZORPAY_PAYMENTS_ENABLED === 'true' &&
    process.env.STORE_CATALOG_CONFIRMED === 'true' &&
    process.env.PAYMENT_FIREWALL_CONFIGURED === 'true' &&
    Boolean(process.env.RAZORPAY_KEY_ID) &&
    Boolean(process.env.RAZORPAY_KEY_SECRET) &&
    Boolean(getConfiguredStoreOrigin()) &&
    catalogIsConfirmed;

  return {
    enabled,
    message: enabled
      ? 'Checkout is ready. Payments are securely processed by Razorpay.'
      : catalogIsConfirmed
        ? 'Online payment setup is not complete. Please contact our team to place an order.'
        : 'Sample products and prices are for reference only. Online payment is disabled until products, prices and payment setup are confirmed.',
  };
}

export function calculateCart(items) {
  if (!Array.isArray(items) || items.length === 0 || items.length > storeProducts.length) {
    throw invalidInput('Your cart is empty or contains too many products.');
  }

  const productById = new Map(storeProducts.map((product) => [product.id, product]));
  const seen = new Set();
  const lines = items.map((item) => {
    if (
      !item ||
      typeof item.productId !== 'string' ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > 50 ||
      seen.has(item.productId)
    ) {
      throw invalidInput('Please review the products and quantities in your cart.');
    }

    const product = productById.get(item.productId);
    if (!product || !Number.isSafeInteger(product.pricePaise) || product.pricePaise <= 0) {
      throw invalidInput('A product in your cart is no longer available.');
    }

    seen.add(item.productId);
    return {
      productId: product.id,
      name: product.name,
      quantity: item.quantity,
      unitPricePaise: product.pricePaise,
      totalPaise: product.pricePaise * item.quantity,
    };
  });

  const amountPaise = lines.reduce((total, line) => total + line.totalPaise, 0);
  if (!Number.isSafeInteger(amountPaise) || amountPaise <= 0) {
    throw invalidInput('The cart total is invalid.');
  }

  return { lines, amountPaise };
}

export function validateCustomer(customer) {
  if (!customer || typeof customer !== 'object') {
    throw invalidInput('Please provide your contact and delivery details.');
  }

  const name = typeof customer.name === 'string' ? customer.name.trim() : '';
  const email = typeof customer.email === 'string' ? customer.email.trim() : '';
  const phone = typeof customer.phone === 'string' ? customer.phone.trim() : '';
  const address = typeof customer.address === 'string' ? customer.address.trim() : '';

  if (
    name.length < 2 ||
    name.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    !/^[+()\d\s-]{8,20}$/.test(phone) ||
    address.length < 8 ||
    address.length > 240
  ) {
    throw invalidInput('Please enter a valid name, email, phone number and delivery address.');
  }

  return { name, email, phone, address };
}

export function verifyRazorpaySignature(orderId, paymentId, signature, secret) {
  if (
    typeof orderId !== 'string' ||
    typeof paymentId !== 'string' ||
    typeof signature !== 'string' ||
    typeof secret !== 'string' ||
    !/^order_[A-Za-z0-9]+$/.test(orderId) ||
    !/^pay_[A-Za-z0-9]+$/.test(paymentId) ||
    !/^[a-f\d]{64}$/i.test(signature)
  ) {
    return false;
  }

  const expected = createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest();
  const received = Buffer.from(signature, 'hex');
  return received.length === expected.length && timingSafeEqual(received, expected);
}

function razorpayAuthorization() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    throw Object.assign(new Error('Online payments are not configured.'), { status: 503 });
  }
  return `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString('base64')}`;
}

async function razorpayRequest(path, init = {}) {
  const response = await fetch(`${razorpayApiUrl}${path}`, {
    ...init,
    headers: {
      Authorization: razorpayAuthorization(),
      'Content-Type': 'application/json',
      ...init.headers,
    },
    signal: AbortSignal.timeout(20_000),
  });

  let result;
  try {
    result = await response.json();
  } catch {
    throw Object.assign(new Error('The payment provider returned an invalid response.'), {
      status: 502,
    });
  }

  if (!response.ok) {
    console.error('Razorpay request failed with status', response.status);
    throw Object.assign(new Error('The payment provider could not process the request.'), {
      status: 502,
    });
  }

  return result;
}

export async function createRazorpayOrder(items, customer) {
  if (!getPaymentReadiness().enabled) {
    throw Object.assign(new Error('Online checkout is not available yet.'), { status: 503 });
  }

  const { lines, amountPaise } = calculateCart(items);
  const deliveryDetails = validateCustomer(customer);
  const receipt = `th-${randomUUID()}`;
  const order = await razorpayRequest('/orders', {
    method: 'POST',
    body: JSON.stringify({
      amount: amountPaise,
      currency: 'INR',
      receipt,
      notes: {
        customer_name: deliveryDetails.name,
        customer_email: deliveryDetails.email,
        customer_phone: deliveryDetails.phone,
        delivery_address: deliveryDetails.address,
        items: lines.map((line) => `${line.productId} x${line.quantity}`).join(', '),
      },
    }),
  });

  if (
    typeof order.id !== 'string' ||
    order.amount !== amountPaise ||
    order.currency !== 'INR' ||
    order.receipt !== receipt
  ) {
    console.error('Razorpay returned an order that did not match the requested total.');
    throw Object.assign(new Error('The payment order could not be verified.'), { status: 502 });
  }

  return {
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    keyId: process.env.RAZORPAY_KEY_ID,
  };
}

export async function verifyRazorpayPayment({ orderId, paymentId, signature }) {
  if (!getPaymentReadiness().enabled) {
    throw Object.assign(new Error('Online checkout is not available yet.'), { status: 503 });
  }
  if (!verifyRazorpaySignature(orderId, paymentId, signature, process.env.RAZORPAY_KEY_SECRET)) {
    throw Object.assign(new Error('The payment signature could not be verified.'), {
      status: 400,
    });
  }

  const [payment, order] = await Promise.all([
    razorpayRequest(`/payments/${encodeURIComponent(paymentId)}`),
    razorpayRequest(`/orders/${encodeURIComponent(orderId)}`),
  ]);
  if (
    payment.id !== paymentId ||
    payment.order_id !== orderId ||
    order.id !== orderId ||
    payment.currency !== 'INR' ||
    payment.amount !== order.amount ||
    order.currency !== 'INR' ||
    order.amount_paid !== order.amount ||
    !/^th-[a-f\d]{8}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{12}$/i.test(
      order.receipt
    )
  ) {
    throw Object.assign(new Error('The payment details do not match this order.'), {
      status: 400,
    });
  }
  if (payment.status !== 'captured' || order.status !== 'paid') {
    throw Object.assign(new Error('The payment has not been captured yet.'), { status: 409 });
  }

  return { verified: true, orderId, paymentId };
}
