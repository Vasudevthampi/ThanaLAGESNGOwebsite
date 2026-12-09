import { isIP } from 'node:net';
import {
  createRazorpayOrder,
  getPaymentReadiness,
  isStoreOriginAllowed,
  verifyRazorpayPayment,
} from './razorpay.js';

const maxRequestBodyBytes = 16 * 1024;
const maxRateLimitBuckets = 10_000;
const rateLimitBuckets = new Map();

function sendJson(response, status, body) {
  response.statusCode = status;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('X-Frame-Options', 'DENY');
  response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.setHeader(
    'Content-Security-Policy',
    "base-uri 'self'; object-src 'none'; frame-ancestors 'none'"
  );
  response.end(JSON.stringify(body));
}

function getHeader(request, name) {
  const header = request.headers?.[name.toLowerCase()];
  if (typeof header === 'string') return header;
  return typeof request.get === 'function' ? request.get(name) : undefined;
}

function requestBodySize(request) {
  const contentLength = Number(getHeader(request, 'content-length'));
  if (Number.isFinite(contentLength) && contentLength > maxRequestBodyBytes) {
    return contentLength;
  }

  if (typeof request.body === 'string') {
    return Buffer.byteLength(request.body, 'utf8');
  }
  if (Buffer.isBuffer(request.body)) return request.body.length;
  if (request.body === undefined) return 0;

  try {
    return Buffer.byteLength(JSON.stringify(request.body) ?? '', 'utf8');
  } catch {
    return maxRequestBodyBytes + 1;
  }
}

export function isTrustedPaymentRequest(request) {
  const origin = getHeader(request, 'origin');
  const contentType = getHeader(request, 'content-type');
  return (
    isStoreOriginAllowed(origin) &&
    typeof contentType === 'string' &&
    /^application\/json(?:\s*;|$)/i.test(contentType)
  );
}

function readBody(request) {
  if (requestBodySize(request) > maxRequestBodyBytes) {
    throw Object.assign(new Error('The checkout request is too large.'), { status: 413 });
  }
  if (typeof request.body === 'string') {
    return JSON.parse(request.body);
  }
  if (Buffer.isBuffer(request.body)) {
    return JSON.parse(request.body.toString('utf8'));
  }
  return request.body;
}

function sendFailure(response, error) {
  const candidateStatus =
    error && typeof error === 'object' && 'status' in error ? error.status : 500;
  const status =
    Number.isInteger(candidateStatus) && candidateStatus >= 400 && candidateStatus <= 599
      ? candidateStatus
      : 500;
  if (status >= 500) {
    console.error('Store payment request failed:', error instanceof Error ? error.message : error);
  }
  return sendJson(response, status, {
    error:
      status >= 500
        ? 'The payment request could not be processed.'
        : error instanceof Error
          ? error.message
          : 'The payment request could not be processed.',
  });
}

function getClientIp(request) {
  if (typeof request.ip === 'string' && isIP(request.ip)) return request.ip;

  const forwardedFor = getHeader(request, 'x-forwarded-for');
  const forwardedIp =
    typeof forwardedFor === 'string' ? forwardedFor.split(',')[0].trim() : '';
  if (isIP(forwardedIp)) return forwardedIp;

  const remoteAddress = request.socket?.remoteAddress;
  return typeof remoteAddress === 'string' && isIP(remoteAddress)
    ? remoteAddress
    : 'unknown';
}

function consumeRateLimit(request, key, limit, windowMs) {
  const now = Date.now();
  if (rateLimitBuckets.size >= maxRateLimitBuckets) {
    for (const [bucketKey, bucket] of rateLimitBuckets) {
      if (bucket.resetAt <= now) rateLimitBuckets.delete(bucketKey);
    }
    if (rateLimitBuckets.size >= maxRateLimitBuckets) {
      return { limited: true, retryAfter: Math.ceil(windowMs / 1000) };
    }
  }

  const bucketKey = `${key}:${getClientIp(request)}`;
  let bucket = rateLimitBuckets.get(bucketKey);
  if (!bucket || bucket.resetAt <= now) {
    bucket = { count: 0, resetAt: now + windowMs };
    rateLimitBuckets.set(bucketKey, bucket);
  }
  if (bucket.count >= limit) {
    return {
      limited: true,
      retryAfter: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)),
    };
  }

  bucket.count += 1;
  return { limited: false, retryAfter: 0 };
}

function enforceRateLimit(request, response, key, limit) {
  const result = consumeRateLimit(request, key, limit, 60_000);
  if (!result.limited) return false;
  response.setHeader('Retry-After', String(result.retryAfter));
  sendJson(response, 429, {
    error: 'You have made several requests. Please wait a moment and try again.',
  });
  return true;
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

  if (!getPaymentReadiness().enabled) {
    return sendJson(response, 503, { error: 'Online checkout is not available yet.' });
  }
  if (!isTrustedPaymentRequest(request)) {
    return sendJson(response, 403, { error: 'This request could not be verified.' });
  }
  if (enforceRateLimit(request, response, 'create-order', 8)) return;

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

  if (!getPaymentReadiness().enabled) {
    return sendJson(response, 503, { error: 'Online checkout is not available yet.' });
  }
  if (!isTrustedPaymentRequest(request)) {
    return sendJson(response, 403, { error: 'This request could not be verified.' });
  }
  if (enforceRateLimit(request, response, 'verify-payment', 12)) return;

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
