import {
  createRazorpayOrder,
  getPaymentReadiness,
  verifyRazorpayPayment,
} from './razorpay.js';

function sendJson(response, status, body) {
  response.statusCode = status;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.setHeader('Cache-Control', 'no-store');
  response.end(JSON.stringify(body));
}

function readBody(request) {
  if (typeof request.body === 'string') {
    return JSON.parse(request.body);
  }
  if (Buffer.isBuffer(request.body)) {
    return JSON.parse(request.body.toString('utf8'));
  }
  return request.body;
}

function sendFailure(response, error) {
  const status = error && typeof error === 'object' && 'status' in error
    ? error.status
    : 500;
  if (status >= 500) {
    console.error('Store payment request failed:', error instanceof Error ? error.message : error);
  }
  return sendJson(response, status, {
    error:
      error instanceof Error
        ? error.message
        : 'The payment request could not be processed.',
  });
}

export function paymentStatusHandler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    return sendJson(response, 405, { error: 'Method not allowed.' });
  }
  return sendJson(response, 200, getPaymentReadiness());
}

export async function createOrderHandler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return sendJson(response, 405, { error: 'Method not allowed.' });
  }

  try {
    const body = readBody(request);
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return sendJson(response, 400, { error: 'Please provide valid checkout details.' });
    }
    const order = await createRazorpayOrder(body.items, body.customer);
    return sendJson(response, 200, order);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return sendJson(response, 400, { error: 'Please provide valid checkout details.' });
    }
    return sendFailure(response, error);
  }
}

export async function verifyPaymentHandler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return sendJson(response, 405, { error: 'Method not allowed.' });
  }

  try {
    const body = readBody(request);
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return sendJson(response, 400, { error: 'Please provide valid payment details.' });
    }
    const result = await verifyRazorpayPayment({
      orderId: body.razorpay_order_id,
      paymentId: body.razorpay_payment_id,
      signature: body.razorpay_signature,
    });
    return sendJson(response, 200, result);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return sendJson(response, 400, { error: 'Please provide valid payment details.' });
    }
    return sendFailure(response, error);
  }
}
