import React, {
  FormEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CircleHelp,
  Flower2,
  Pause,
  Play,
  Minus,
  Package,
  Plus,
  ShoppingCart,
  Sprout,
  Trash2,
  X,
} from 'lucide-react';
import { storeCategories, storeProducts } from '../../shared/storeCatalog.js';
import './products.css';

type StoreCategory = (typeof storeCategories)[number]['id'];
type StoreProduct = (typeof storeProducts)[number];
type CartLine = { productId: string; quantity: number };
type PaymentStatus = { enabled: boolean; message: string };
type CheckoutDetails = {
  name: string;
  email: string;
  phone: string;
  address: string;
};
type RazorpayPaymentResponse = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

const categoryIcons = {
  pots: Flower2,
  grass: Sprout,
};

const referencePrice = (pricePaise: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(pricePaise / 100);

const fetchJson = async <T,>(url: string, init?: RequestInit): Promise<T> => {
  const response = await fetch(url, init);
  const body: unknown = await response.json();
  if (!response.ok) {
    const message =
      body && typeof body === 'object' && 'error' in body && typeof body.error === 'string'
        ? body.error
        : 'The request could not be completed. Please try again.';
    throw new Error(message);
  }
  return body as T;
};

function loadRazorpayCheckout(): Promise<void> {
  if (window.Razorpay) return Promise.resolve();

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Secure checkout could not be loaded.'));
    document.body.appendChild(script);
  });
}

export const ProductsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<StoreCategory>('all');
  const [cart, setCart] = useState<CartLine[]>([]);
  const [activeDialog, setActiveDialog] = useState<'cart' | 'checkout' | null>(null);
  const [cartNotice, setCartNotice] = useState('');
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [isCarouselHovered, setIsCarouselHovered] = useState(false);
  const [isCarouselFocused, setIsCarouselFocused] = useState(false);
  const [isCarouselInView, setIsCarouselInView] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [checkoutError, setCheckoutError] = useState('');
  const [paymentMessage, setPaymentMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>({
    enabled: false,
    message: 'Checking online payment availability…',
  });
  const [checkoutDetails, setCheckoutDetails] = useState<CheckoutDetails>({
    name: '',
    email: '',
    phone: '',
    address: '',
  });
  const dialogRef = useRef<HTMLElement>(null);
  const productsCarouselRef = useRef<HTMLDivElement>(null);

  const visibleProducts = useMemo(
    () =>
      activeCategory === 'all'
        ? storeProducts
        : storeProducts.filter((product) => product.categoryId === activeCategory),
    [activeCategory]
  );
  const cartDetails = useMemo(
    () =>
      cart.flatMap((line) => {
        const product = storeProducts.find((item) => item.id === line.productId);
        return product ? [{ product, quantity: line.quantity }] : [];
      }),
    [cart]
  );
  const cartCount = cart.reduce((total, line) => total + line.quantity, 0);
  const hasReferencePrices = storeProducts.some((product) => product.referenceOnly);
  const subtotalPaise = cartDetails.reduce(
    (total, line) => total + line.product.pricePaise * line.quantity,
    0
  );
  const scrollProducts = useCallback(
    (direction: -1 | 1) => {
      const carousel = productsCarouselRef.current;
      const firstCard = carousel?.querySelector<HTMLElement>('.product-card');
      if (!carousel || !firstCard) return;

      const maxScroll = carousel.scrollWidth - carousel.clientWidth;
      if (maxScroll <= 1) return;

      const gap = Number.parseFloat(window.getComputedStyle(carousel).gap) || 16;
      const distance = firstCard.getBoundingClientRect().width + gap;
      const nextPosition = carousel.scrollLeft + distance * direction;
      const behavior = prefersReducedMotion ? 'auto' : 'smooth';

      if (direction > 0) {
        carousel.scrollTo({
          left: nextPosition > maxScroll ? (carousel.scrollLeft >= maxScroll - 1 ? 0 : maxScroll) : nextPosition,
          behavior,
        });
      } else {
        carousel.scrollTo({
          left: nextPosition < 0 ? maxScroll : nextPosition,
          behavior,
        });
      }
    },
    [prefersReducedMotion]
  );

  useEffect(() => {
    let isMounted = true;
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]'
    );
    const previousDescription = description?.content;

    document.title = 'Garden Products & Materials | Thanal Landscapes';
    if (description) {
      description.content =
        'Browse sample pots, planters and lawn grass products from Thanal Landscapes. Sample prices are for reference only.';
    }

    void fetchJson<PaymentStatus>('/api/payments/status', { cache: 'no-store' })
      .then((status) => {
        if (isMounted) setPaymentStatus(status);
      })
      .catch((error: unknown) => {
        console.error('Could not check online payment availability', error);
        if (isMounted) {
          setPaymentStatus({
            enabled: false,
            message: 'Online payment status could not be checked. Please contact our team to order.',
          });
        }
      });

    return () => {
      isMounted = false;
      document.title = previousTitle;
      if (description && previousDescription !== undefined) {
        description.content = previousDescription;
      }
    };
  }, []);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    productsCarouselRef.current?.scrollTo({ left: 0, behavior: 'auto' });
  }, [activeCategory]);

  useEffect(() => {
    const carousel = productsCarouselRef.current;
    if (!carousel) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsCarouselInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(carousel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const carousel = productsCarouselRef.current;
    if (
      isCarouselPaused ||
      isCarouselHovered ||
      isCarouselFocused ||
      prefersReducedMotion ||
      !isCarouselInView ||
      !carousel ||
      carousel.scrollWidth <= carousel.clientWidth + 1
    ) {
      return;
    }

    const intervalId = window.setInterval(() => scrollProducts(1), 4200);
    return () => window.clearInterval(intervalId);
  }, [
    activeCategory,
    isCarouselFocused,
    isCarouselHovered,
    isCarouselInView,
    isCarouselPaused,
    prefersReducedMotion,
    scrollProducts,
    visibleProducts.length,
  ]);

  useEffect(() => {
    if (!activeDialog) return;
    const previouslyFocused = document.activeElement;
    const getFocusableElements = () =>
      Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled])'
        ) ?? []
      );
    getFocusableElements()[0]?.focus();

    const handleDialogKeys = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveDialog(null);
        return;
      }
      if (event.key !== 'Tab') return;

      const focusableElements = getFocusableElements();
      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener('keydown', handleDialogKeys);
    return () => {
      window.removeEventListener('keydown', handleDialogKeys);
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [activeDialog]);

  const addToCart = (product: StoreProduct) => {
    setCart((current) => {
      const existing = current.find((line) => line.productId === product.id);
      if (existing) {
        return current.map((line) =>
          line.productId === product.id
            ? { ...line, quantity: Math.min(line.quantity + 1, 50) }
            : line
        );
      }
      return [...current, { productId: product.id, quantity: 1 }];
    });
    setCartNotice(`${product.name} added to cart.`);
  };

  const setQuantity = (productId: string, quantity: number) => {
    if (quantity < 1) {
      setCart((current) => current.filter((line) => line.productId !== productId));
      return;
    }
    setCart((current) =>
      current.map((line) =>
        line.productId === productId
          ? { ...line, quantity: Math.min(quantity, 50) }
          : line
      )
    );
  };

  const handleCheckout = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCheckoutError('');
    setPaymentMessage('');
    if (!paymentStatus.enabled) return;

    setIsSubmitting(true);
    try {
      const order = await fetchJson<{
        orderId: string;
        amount: number;
        currency: string;
        keyId: string;
      }>('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart.map(({ productId, quantity }) => ({ productId, quantity })),
          customer: checkoutDetails,
        }),
      });

      await loadRazorpayCheckout();
      if (!window.Razorpay) {
        throw new Error('Secure checkout could not be started.');
      }

      const checkout = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'Thanal Landscapes',
        description: 'Garden products',
        order_id: order.orderId,
        prefill: {
          name: checkoutDetails.name,
          email: checkoutDetails.email,
          contact: checkoutDetails.phone,
        },
        theme: { color: '#1f3a2c' },
        handler: async (result: RazorpayPaymentResponse) => {
          setIsSubmitting(true);
          setCheckoutError('');
          try {
            await fetchJson('/api/payments/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(result),
            });
            setCart([]);
            setPaymentMessage('Payment captured and verified. Thank you for your order.');
          } catch (error) {
            setCheckoutError(
              error instanceof Error
                ? error.message
                : 'We could not verify the payment. Please contact our team before trying again.'
            );
          } finally {
            setIsSubmitting(false);
          }
        },
        modal: {
          ondismiss: () => setIsSubmitting(false),
        },
      });
      checkout.on('payment.failed', () => {
        setCheckoutError('Payment was not completed. You can try again or contact our team.');
        setIsSubmitting(false);
      });
      checkout.open();
    } catch (error) {
      setCheckoutError(
        error instanceof Error
          ? error.message
          : 'Checkout could not be started. Please contact our team.'
      );
      setIsSubmitting(false);
    }
  };

  return (
    <div className="products-page">
      <header className="products-header">
        <div className="products-header-inner">
          <a className="products-back-link" href="/">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Thanal</span>
          </a>
          <div className="products-header-actions">
            <a className="products-header-contact" href="/contact">
              Plan a project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              className="products-cart-trigger"
              onClick={() => setActiveDialog('cart')}
              aria-label={`Open cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
            >
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              <span>Cart</span>
              <span className="products-cart-count">{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="products-intro" aria-labelledby="products-title">
          <p className="products-eyebrow">Materials for meaningful outdoor spaces</p>
          <h1 id="products-title">Pots, plants and grass for your garden.</h1>
          <p className="products-lead">
            Find a starting point for your outdoor space. Browse our sample
            collection and ask Thanal about current options and availability.
          </p>
          <a className="products-primary-link" href="#product-categories">
            Explore categories
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>

        <section
          id="product-categories"
          className="products-catalog"
          aria-labelledby="products-catalog-title"
        >
          <div className="products-section-heading">
            <div>
              <p className="products-eyebrow">Browse our range</p>
              <h2 id="products-catalog-title">Garden products</h2>
            </div>
            <button
              type="button"
              className="products-cart-inline"
              onClick={() => setActiveDialog('cart')}
            >
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              View cart ({cartCount})
            </button>
          </div>

          <div className="products-category-tabs" aria-label="Product categories">
            {storeCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                className={activeCategory === category.id ? 'is-active' : ''}
                aria-pressed={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>

          {hasReferencePrices && (
            <p className="products-sample-banner">
              <CircleHelp className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                These are sample products and reference prices only. Availability,
                delivery and final pricing must be confirmed by Thanal.
              </span>
            </p>
          )}

          <p className="sr-only" aria-live="polite">
            {cartNotice}
          </p>

          <div
            className="products-carousel-shell"
            onMouseEnter={() => setIsCarouselHovered(true)}
            onMouseLeave={() => setIsCarouselHovered(false)}
            onTouchStart={() => setIsCarouselHovered(true)}
            onTouchEnd={() => setIsCarouselHovered(false)}
            onFocusCapture={() => setIsCarouselFocused(true)}
            onBlurCapture={(event) => {
              const nextTarget = event.relatedTarget;
              if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) {
                setIsCarouselFocused(false);
              }
            }}
          >
            <div
              className="products-carousel-controls"
              role="group"
              aria-label="Product carousel controls"
            >
              <p>
                {prefersReducedMotion
                  ? 'Automatic movement is paused by your motion preference.'
                  : 'Products move automatically. Hover or focus to pause.'}
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => scrollProducts(-1)}
                  aria-label="Show previous products"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsCarouselPaused((paused) => !paused)}
                  aria-label={isCarouselPaused ? 'Resume product carousel' : 'Pause product carousel'}
                  aria-pressed={isCarouselPaused}
                >
                  {isCarouselPaused ? (
                    <Play className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Pause className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => scrollProducts(1)}
                  aria-label="Show next products"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div
              className="products-grid products-carousel"
              ref={productsCarouselRef}
              role="region"
              aria-label="Garden products"
              aria-roledescription="carousel"
              tabIndex={0}
            >
            {visibleProducts.map((product) => {
              const Icon = categoryIcons[product.categoryId];
              return (
                <article className="product-card" key={product.id}>
                  <div className="product-card-image">
                    <img src={product.image} alt="" loading="lazy" />
                    <span className="product-card-icon">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="product-card-content">
                    <p className="product-card-category">{product.categoryLabel}</p>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <p className="product-reference-price">
                      {referencePrice(product.pricePaise)}{' '}
                      <span>
                        / {product.unitLabel}{product.referenceOnly ? '*' : ''}
                      </span>
                    </p>
                    <button
                      type="button"
                      className="product-add-button"
                      onClick={() => addToCart(product)}
                    >
                      <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                      Add to cart
                    </button>
                  </div>
                </article>
              );
            })}
            </div>
          </div>
          {hasReferencePrices && (
            <p className="products-note">
              *Sample prices are illustrative only and cannot be used to place a
              paid order. Contact our team for current product specifications,
              availability and pricing.
            </p>
          )}
        </section>

        <section className="products-contact">
          <div>
            <p className="products-eyebrow">Need help choosing?</p>
            <h2>Let’s find the right fit for your space.</h2>
            <p>
              Tell us about your garden and our team can help you choose
              materials and products that work beautifully together.
            </p>
          </div>
          <a
            className="products-contact-link"
            href="https://wa.me/919446394165?text=Hello%20Thanal%20Landscapes%2C%20I%20would%20like%20help%20choosing%20garden%20products%20and%20materials."
            target="_blank"
            rel="noopener noreferrer"
          >
            Talk to our team
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </section>
      </main>
      <footer className="products-footer">
        <span>© {new Date().getFullYear()} Thanal Landscapes</span>
        <a href="/">Return to thanaltvm.com</a>
      </footer>

      {activeDialog && (
        <div
          className="store-dialog-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveDialog(null);
          }}
        >
          <section
            className="store-dialog"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="store-dialog-title"
          >
            <header className="store-dialog-header">
              <div>
                <p className="products-eyebrow">
                  {activeDialog === 'cart' ? 'Your selection' : 'Secure checkout'}
                </p>
                <h2 id="store-dialog-title">
                  {activeDialog === 'cart' ? 'Shopping cart' : 'Delivery details'}
                </h2>
              </div>
              <button
                type="button"
                className="store-dialog-close"
                onClick={() => setActiveDialog(null)}
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </header>

            {paymentMessage ? (
              <div className="store-payment-success" role="status">
                <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                <p>{paymentMessage}</p>
                <button type="button" onClick={() => setActiveDialog(null)}>
                  Continue shopping
                </button>
              </div>
            ) : activeDialog === 'cart' ? (
              <div className="store-cart-content">
                {cartDetails.length === 0 ? (
                  <div className="store-cart-empty">
                    <Package className="h-8 w-8" aria-hidden="true" />
                    <p>Your cart is empty.</p>
                    <button type="button" onClick={() => setActiveDialog(null)}>
                      Browse products
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="store-cart-lines">
                      {cartDetails.map(({ product, quantity }) => (
                        <article className="store-cart-line" key={product.id}>
                          <img src={product.image} alt="" />
                          <div className="store-cart-product">
                            <h3>{product.name}</h3>
                            <p>
                              {referencePrice(product.pricePaise)} / {product.unitLabel}
                              {product.referenceOnly ? '*' : ''}
                            </p>
                            <div className="store-quantity-control" aria-label={`Quantity for ${product.name}`}>
                              <button
                                type="button"
                                onClick={() => setQuantity(product.id, quantity - 1)}
                                aria-label={`Decrease ${product.name} quantity`}
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span>{quantity}</span>
                              <button
                                type="button"
                                onClick={() => setQuantity(product.id, quantity + 1)}
                                disabled={quantity >= 50}
                                aria-label={`Increase ${product.name} quantity`}
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                          <button
                            type="button"
                            className="store-remove-item"
                            onClick={() => setQuantity(product.id, 0)}
                            aria-label={`Remove ${product.name} from cart`}
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </article>
                      ))}
                    </div>
                    <div className="store-cart-summary">
                      <p>
                        <span>{hasReferencePrices ? 'Reference subtotal' : 'Subtotal'}</span>
                        <strong>{referencePrice(subtotalPaise)}</strong>
                      </p>
                      {hasReferencePrices && (
                        <p className="store-reference-note">
                          Sample total only. Shipping, taxes and final prices are not included.
                        </p>
                      )}
                      <button
                        type="button"
                        className="store-primary-button"
                        onClick={() => {
                          setCheckoutError('');
                          setActiveDialog('checkout');
                        }}
                      >
                        Continue to checkout
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <form className="store-checkout-form" onSubmit={handleCheckout}>
                <div className="store-checkout-summary">
                  <span>
                    {cartCount} {cartCount === 1 ? 'item' : 'items'} ·{' '}
                    {hasReferencePrices ? 'reference total' : 'order total'}
                  </span>
                  <strong>{referencePrice(subtotalPaise)}</strong>
                </div>
                <label>
                  Full name
                  <input
                    autoComplete="name"
                    maxLength={100}
                    required
                    value={checkoutDetails.name}
                    onChange={(event) =>
                      setCheckoutDetails((details) => ({ ...details, name: event.target.value }))
                    }
                  />
                </label>
                <div className="store-checkout-two-fields">
                  <label>
                    Email
                    <input
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                      required
                      value={checkoutDetails.email}
                      onChange={(event) =>
                        setCheckoutDetails((details) => ({ ...details, email: event.target.value }))
                      }
                    />
                  </label>
                  <label>
                    Phone
                    <input
                      type="tel"
                      autoComplete="tel"
                      maxLength={20}
                      required
                      value={checkoutDetails.phone}
                      onChange={(event) =>
                        setCheckoutDetails((details) => ({ ...details, phone: event.target.value }))
                      }
                    />
                  </label>
                </div>
                <label>
                  Delivery address
                  <textarea
                    autoComplete="street-address"
                    maxLength={240}
                    minLength={8}
                    required
                    rows={3}
                    value={checkoutDetails.address}
                    onChange={(event) =>
                      setCheckoutDetails((details) => ({ ...details, address: event.target.value }))
                    }
                  />
                </label>
                <p className="store-payment-status" role="status">
                  <CircleHelp className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{paymentStatus.message}</span>
                </p>
                {checkoutError && (
                  <p className="store-checkout-error" role="alert">{checkoutError}</p>
                )}
                <button
                  className="store-primary-button"
                  type="submit"
                  disabled={!paymentStatus.enabled || isSubmitting || cartDetails.length === 0}
                >
                  {isSubmitting ? 'Preparing secure checkout…' : 'Pay securely with Razorpay'}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <p className="store-security-note">
                  Card and UPI details are entered only in Razorpay Checkout. Thanal does not
                  receive or store your payment credentials. Delivery details are shared with
                  Razorpay for order records.
                </p>
              </form>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
