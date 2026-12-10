import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import test from 'node:test';
import {
  calculateCart,
  getPaymentReadiness,
  isStoreOriginAllowed,
  validateCustomer,
  verifyRazorpayPayment,
  verifyRazorpaySignature,
} from './razorpay.js';
import {
  createOrderHandler,
  isTrustedPaymentRequest,
  verifyPaymentHandler,
} from './paymentApi.js';
import { storeProducts } from '../shared/storeCatalog.js';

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
    'STORE_PUBLIC_ORIGIN',
    'PAYMENT_FIREWALL_CONFIGURED',
  ];
  const originalValues = new Map(names.map((name) => [name, process.env[name]]));

  try {
    process.env.RAZORPAY_PAYMENTS_ENABLED = 'true';
    process.env.STORE_CATALOG_CONFIRMED = 'true';
    process.env.RAZORPAY_KEY_ID = 'rzp_test_id';
    process.env.RAZORPAY_KEY_SECRET = 'test-secret';
    process.env.STORE_PUBLIC_ORIGIN = 'https://shop.example';
    process.env.PAYMENT_FIREWALL_CONFIGURED = 'true';
    assert.equal(getPaymentReadiness().enabled, false);
  } finally {
    for (const name of names) {
      const originalValue = originalValues.get(name);
      if (originalValue === undefined) delete process.env[name];
      else process.env[name] = originalValue;
    }
  }
});

test('payment mutation requests require the configured HTTPS origin and JSON', () => {
  const originalOrigin = process.env.STORE_PUBLIC_ORIGIN;
  const originalNodeEnv = process.env.NODE_ENV;

  try {
    process.env.STORE_PUBLIC_ORIGIN = 'https://shop.example';
    process.env.NODE_ENV = 'production';

    assert.equal(isStoreOriginAllowed('https://shop.example'), true);
    assert.equal(isStoreOriginAllowed('https://evil.example'), false);
    assert.equal(isStoreOriginAllowed('http://shop.example'), false);
    assert.equal(
      isTrustedPaymentRequest({
        headers: {
          origin: 'https://shop.example',
          'content-type': 'application/json; charset=utf-8',
        },
      }),
      true
    );
    assert.equal(
      isTrustedPaymentRequest({
        headers: {
          origin: 'https://evil.example',
          'content-type': 'application/json',
        },
      }),
      false
    );
    assert.equal(
      isTrustedPaymentRequest({
        headers: {
          origin: 'https://shop.example',
          'content-type': 'text/plain',
        },
      }),
      false
    );
  } finally {
    if (originalOrigin === undefined) delete process.env.STORE_PUBLIC_ORIGIN;
    else process.env.STORE_PUBLIC_ORIGIN = originalOrigin;
    if (originalNodeEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = originalNodeEnv;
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
  assert.equal(response.headers['Cache-Control'], 'no-store');
  assert.equal(response.headers['X-Content-Type-Options'], 'nosniff');
  assert.equal(response.headers['X-Frame-Options'], 'DENY');
  assert.match(response.headers['Content-Security-Policy'], /frame-ancestors 'none'/);
});

test('payment verification endpoint blocks requests while the catalog is reference-only', async () => {
  const response = createResponse();
  await verifyPaymentHandler(
    {
      method: 'POST',
      body: {
        razorpay_order_id: 'order_example123',
        razorpay_payment_id: 'pay_example456',
        razorpay_signature: '0'.repeat(64),
      },
    },
    response
  );

  assert.equal(response.statusCode, 503);
  assert.match(JSON.parse(response.body).error, /not available yet/i);
});

test('live order creation rejects foreign origins and enforces a request limit', async () => {
  const environmentNames = [
    'RAZORPAY_PAYMENTS_ENABLED',
    'STORE_CATALOG_CONFIRMED',
    'PAYMENT_FIREWALL_CONFIGURED',
    'RAZORPAY_KEY_ID',
    'RAZORPAY_KEY_SECRET',
    'STORE_PUBLIC_ORIGIN',
  ];
  const originalEnvironment = new Map(
    environmentNames.map((name) => [name, process.env[name]])
  );
  const originalReferenceOnly = storeProducts.map((product) => product.referenceOnly);
  const originalFetch = globalThis.fetch;
  const requestBody = {
    items: [{ productId: 'terracotta-planter-12', quantity: 1 }],
    customer: {
      name: 'Garden Customer',
      email: 'garden@example.com',
      phone: '+919876543210',
      address: '12 Garden Road, Kerala',
    },
  };
  let orderCount = 0;

  try {
    process.env.RAZORPAY_PAYMENTS_ENABLED = 'true';
    process.env.STORE_CATALOG_CONFIRMED = 'true';
    process.env.PAYMENT_FIREWALL_CONFIGURED = 'true';
    process.env.RAZORPAY_KEY_ID = 'rzp_test_id';
    process.env.RAZORPAY_KEY_SECRET = 'test-secret';
    process.env.STORE_PUBLIC_ORIGIN = 'https://shop.example';
    storeProducts.forEach((product) => {
      product.referenceOnly = false;
    });

    globalThis.fetch = async (_url, init) => {
      orderCount += 1;
      const requestOrder = JSON.parse(init.body);
      return {
        ok: true,
        json: async () => ({
          id: `order_example${orderCount}`,
          amount: requestOrder.amount,
          currency: requestOrder.currency,
          receipt: requestOrder.receipt,
        }),
      };
    };

    const foreignOriginResponse = createResponse();
    await createOrderHandler(
      {
        method: 'POST',
        headers: {
          origin: 'https://evil.example',
          'content-type': 'application/json',
        },
        ip: '198.51.100.77',
        body: requestBody,
      },
      foreignOriginResponse
    );
    assert.equal(foreignOriginResponse.statusCode, 403);
    assert.equal(orderCount, 0);

    for (let index = 0; index < 9; index += 1) {
      const response = createResponse();
      await createOrderHandler(
        {
          method: 'POST',
          headers: {
            origin: 'https://shop.example',
            'content-type': 'application/json',
          },
          ip: '198.51.100.77',
          body: requestBody,
        },
        response
      );
      assert.equal(response.statusCode, index < 8 ? 200 : 429);
    }
    assert.equal(orderCount, 8);
  } finally {
    globalThis.fetch = originalFetch;
    storeProducts.forEach((product, index) => {
      product.referenceOnly = originalReferenceOnly[index];
    });
    for (const name of environmentNames) {
      const originalValue = originalEnvironment.get(name);
      if (originalValue === undefined) delete process.env[name];
      else process.env[name] = originalValue;
    }
  }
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

test('payment verification requires a fully paid order created by this store', async () => {
  const environmentNames = [
    'RAZORPAY_PAYMENTS_ENABLED',
    'STORE_CATALOG_CONFIRMED',
    'PAYMENT_FIREWALL_CONFIGURED',
    'RAZORPAY_KEY_ID',
    'RAZORPAY_KEY_SECRET',
    'STORE_PUBLIC_ORIGIN',
  ];
  const originalEnvironment = new Map(
    environmentNames.map((name) => [name, process.env[name]])
  );
  const originalReferenceOnly = storeProducts.map((product) => product.referenceOnly);
  const originalFetch = globalThis.fetch;
  const orderId = 'order_example123';
  const paymentId = 'pay_example456';
  const secret = 'test-secret';
  const receipt = 'th-123e4567-e89b-12d3-a456-426614174000';
  const amount = 10000;
  const signature = createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');
  let orderReceipt = 'external-order';
  let amountPaid = amount;

  try {
    process.env.RAZORPAY_PAYMENTS_ENABLED = 'true';
    process.env.STORE_CATALOG_CONFIRMED = 'true';
    process.env.PAYMENT_FIREWALL_CONFIGURED = 'true';
    process.env.RAZORPAY_KEY_ID = 'rzp_test_id';
    process.env.RAZORPAY_KEY_SECRET = secret;
    process.env.STORE_PUBLIC_ORIGIN = 'https://shop.example';
    storeProducts.forEach((product) => {
      product.referenceOnly = false;
    });

    globalThis.fetch = async (url) => {
      const body = url.endsWith(`/payments/${paymentId}`)
        ? {
            id: paymentId,
            order_id: orderId,
            currency: 'INR',
            amount,
            status: 'captured',
          }
        : {
            id: orderId,
            receipt: orderReceipt,
            currency: 'INR',
            amount,
            amount_paid: amountPaid,
            status: 'paid',
          };
      return { ok: true, json: async () => body };
    };

    await assert.rejects(
      verifyRazorpayPayment({ orderId, paymentId, signature }),
      { status: 400 }
    );

    orderReceipt = receipt;
    amountPaid = 0;
    await assert.rejects(
      verifyRazorpayPayment({ orderId, paymentId, signature }),
      { status: 400 }
    );

    amountPaid = amount;
    assert.deepEqual(
      await verifyRazorpayPayment({ orderId, paymentId, signature }),
      { verified: true, orderId, paymentId }
    );
  } finally {
    globalThis.fetch = originalFetch;
    storeProducts.forEach((product, index) => {
      product.referenceOnly = originalReferenceOnly[index];
    });
    for (const name of environmentNames) {
      const originalValue = originalEnvironment.get(name);
      if (originalValue === undefined) delete process.env[name];
      else process.env[name] = originalValue;
    }
  }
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
