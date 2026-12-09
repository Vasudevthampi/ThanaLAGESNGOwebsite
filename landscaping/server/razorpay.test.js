import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import test from 'node:test';
import {
  calculateCart,
  getPaymentReadiness,
  validateCustomer,
  verifyRazorpaySignature,
} from './razorpay.js';
import { createOrderHandler } from './paymentApi.js';

function createResponse() {
  return {
    statusCode: 0,
    headers: {},
    body: '',
    setHeader(name, value) {
      this.headers[name] = value;
    },
    end(body) {
      this.body = body;
    },
  };
}

test('cart totals are calculated from server catalog prices', () => {
  const cart = calculateCart([
    { productId: 'terracotta-planter-12', quantity: 2 },
    { productId: 'carpet-grass', quantity: 10 },
  ]);

  assert.equal(cart.amountPaise, 45000 * 2 + 2500 * 10);
  assert.deepEqual(
    cart.lines.map(({ productId, totalPaise }) => [productId, totalPaise]),
    [
      ['terracotta-planter-12', 90000],
      ['carpet-grass', 25000],
    ]
  );
});

test('cart validation rejects unknown products, duplicate lines and invalid quantities', () => {
  assert.throws(
    () => calculateCart([{ productId: 'not-a-product', quantity: 1 }]),
    { status: 400 }
  );
  assert.throws(
    () => calculateCart([{ productId: 'carpet-grass', quantity: 0 }]),
    { status: 400 }
  );
  assert.throws(() =>
    calculateCart([
      { productId: 'carpet-grass', quantity: 1 },
      { productId: 'carpet-grass', quantity: 2 },
    ]),
    { status: 400 }
  );
});

test('reference catalog keeps payment disabled even when gateway flags are set', () => {
  const names = [
    'RAZORPAY_PAYMENTS_ENABLED',
    'STORE_CATALOG_CONFIRMED',
    'RAZORPAY_KEY_ID',
    'RAZORPAY_KEY_SECRET',
  ];
  const originalValues = new Map(names.map((name) => [name, process.env[name]]));

  try {
    process.env.RAZORPAY_PAYMENTS_ENABLED = 'true';
    process.env.STORE_CATALOG_CONFIRMED = 'true';
    process.env.RAZORPAY_KEY_ID = 'rzp_test_id';
    process.env.RAZORPAY_KEY_SECRET = 'test-secret';
    assert.equal(getPaymentReadiness().enabled, false);
  } finally {
    for (const name of names) {
      const originalValue = originalValues.get(name);
      if (originalValue === undefined) delete process.env[name];
      else process.env[name] = originalValue;
    }
  }
});

test('create-order endpoint blocks payments for the reference catalog', async () => {
  const response = createResponse();
  await createOrderHandler(
    {
      method: 'POST',
      body: {
        items: [{ productId: 'terracotta-planter-12', quantity: 1 }],
        customer: {
          name: 'Garden Customer',
          email: 'garden@example.com',
          phone: '+919876543210',
          address: '12 Garden Road, Kerala',
        },
      },
    },
    response
  );

  assert.equal(response.statusCode, 503);
  assert.match(JSON.parse(response.body).error, /not available yet/i);
});

test('Razorpay signature verification rejects tampered payment details', () => {
  const orderId = 'order_example123';
  const paymentId = 'pay_example456';
  const secret = 'test-secret';
  const signature = createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  assert.equal(verifyRazorpaySignature(orderId, paymentId, signature, secret), true);
  assert.equal(verifyRazorpaySignature(orderId, paymentId, `${signature.slice(0, -1)}0`, secret), false);
  assert.equal(verifyRazorpaySignature(orderId, 'pay_other', signature, secret), false);
});

test('checkout details require a bounded address and valid contact data', () => {
  assert.deepEqual(
    validateCustomer({
      name: 'Garden Customer',
      email: 'garden@example.com',
      phone: '+919876543210',
      address: '12 Garden Road, Thiruvananthapuram',
    }),
    {
      name: 'Garden Customer',
      email: 'garden@example.com',
      phone: '+919876543210',
      address: '12 Garden Road, Thiruvananthapuram',
    }
  );
  assert.throws(() =>
    validateCustomer({
      name: 'Garden Customer',
      email: 'invalid',
      phone: '123',
      address: '',
    })
  );
});
