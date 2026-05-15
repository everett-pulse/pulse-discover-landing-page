/* global React */

// =====================================================================
// VERTICAL DATA — content for the 4 user-journey verticals
// =====================================================================
const VERTICALS = {
  beauty: {
    name: 'Beauty',
    dot: 'var(--accent)',
    merchant: 'Lumen & Co.',
    basket: [
      { emoji: '🧴', name: 'Hyaluronic serum', price: '$42' },
      { emoji: '🫧', name: 'Gentle cleanser', price: '$24' },
      { emoji: '💋', name: 'Tinted lip balm', price: '$18' },
    ],
    subtotal: '$84',
    shipping: '$5',
    total: '$89',
    orderId: 'LMN-48217',
    offers: [
      { brand: 'Sephora', bg: '#000000', initials: 'SP', title: '5% cash back at Sephora', desc: 'Skincare & cosmetics, up to $20', featured: true },
      { brand: 'Glossier',  bg: '#FF6B9D', initials: 'GL', title: '$10 off first Glossier order', desc: 'Welcome offer · 14 days' },
      { brand: 'Aesop',     bg: '#1F2A1A', initials: 'AE', title: 'Buy one, get one at Aesop', desc: 'Body care, in-store & online' },
    ],
    redemption: {
      brand: 'Sephora',
      bg: '#000000',
      initials: 'SP',
      emoji: '🌸',
      product: 'Rare Beauty Blush',
      cat: 'Liquid blush · Soft Pinch',
      price: '$25',
      discount: '−$1.25',
      total: '$23.75',
      offerTag: 'Pulse Discover',
      offerText: '5% cash back applied',
    },
  },

  parenthood: {
    name: 'Parenthood',
    dot: 'var(--secondary)',
    merchant: 'Bluebell Baby',
    basket: [
      { emoji: '🧸', name: 'Organic sleep suit', price: '$48' },
      { emoji: '🍼', name: 'Glass bottle set', price: '$36' },
      { emoji: '🛌', name: 'Muslin swaddle (3)', price: '$32' },
    ],
    subtotal: '$116',
    shipping: 'Free',
    total: '$116',
    orderId: 'BBL-91482',
    offers: [
      { brand: 'Lovevery', bg: '#1B4D3E', initials: 'LV', title: '$20 off first Lovevery box', desc: 'Play kits by age · 30 days', featured: true },
      { brand: 'Hatch',    bg: '#F4C2A1', initials: 'HC', title: '4% cash back at Hatch', desc: 'Sound machines & lights' },
      { brand: 'BabyList', bg: '#7B5BC4', initials: 'BL', title: 'Free registry concierge', desc: 'Pulse Discover members only' },
    ],
    redemption: {
      brand: 'Lovevery',
      bg: '#1B4D3E',
      initials: 'LV',
      emoji: '🧩',
      product: 'The Realist Play Kit',
      cat: '13–15 months · Play essentials',
      price: '$80',
      discount: '−$20.00',
      total: '$60.00',
      offerTag: 'Welcome offer',
      offerText: '$20 off applied',
    },
  },

  wellness: {
    name: 'Wellness',
    dot: 'var(--tertiary)',
    merchant: 'Stillpoint',
    basket: [
      { emoji: '🌿', name: 'Magnesium glycinate', price: '$32' },
      { emoji: '🍵', name: 'Adaptogen blend', price: '$28' },
      { emoji: '📔', name: 'Daily journal', price: '$26' },
    ],
    subtotal: '$86',
    shipping: '$6',
    total: '$92',
    orderId: 'STP-27331',
    offers: [
      { brand: 'AG1',  bg: '#0A2540', initials: 'AG', title: '$15 cash back at AG1', desc: 'Foundational nutrition, online', featured: true },
      { brand: 'Calm', bg: '#5DADE2', initials: 'CL', title: '3 months free of Calm', desc: 'Welcome offer for new users' },
      { brand: 'Erewhon', bg: '#2E5A3F', initials: 'EW', title: '10% off Erewhon tonic bundle', desc: 'In-store at LA locations' },
    ],
    redemption: {
      brand: 'AG1',
      bg: '#0A2540',
      initials: 'AG',
      emoji: '🥤',
      product: 'AG1 Travel Packs',
      cat: '30-day supply · Foundational nutrition',
      price: '$99',
      discount: '−$15.00',
      total: '$84.00',
      offerTag: 'Pulse Discover',
      offerText: '$15 cash back applied',
    },
  },

  fitness: {
    name: 'Fitness',
    dot: 'var(--pid-blue-400)',
    merchant: 'Northbound Athletic',
    basket: [
      { emoji: '🩳', name: 'Run shorts 5"', price: '$58' },
      { emoji: '👕', name: 'Performance tee', price: '$46' },
      { emoji: '🧦', name: 'Compression socks', price: '$22' },
    ],
    subtotal: '$126',
    shipping: '$8',
    total: '$134',
    orderId: 'NBA-55094',
    offers: [
      { brand: 'Whoop', bg: '#1F1F1F', initials: 'WH', title: '$30 off Whoop annual', desc: 'Welcome offer · new members', featured: true },
      { brand: 'Tracksmith', bg: '#7A1F2B', initials: 'TS', title: '8% cash back at Tracksmith', desc: 'Running apparel, online' },
      { brand: 'Strava', bg: '#FC4C02', initials: 'ST', title: '2 months free of Strava Premium', desc: 'Welcome offer for new athletes' },
    ],
    redemption: {
      brand: 'Whoop',
      bg: '#1F1F1F',
      initials: 'WH',
      emoji: '⌚',
      product: 'Whoop 4.0 Annual',
      cat: '12-month membership · Recovery & strain',
      price: '$239',
      discount: '−$30.00',
      total: '$209.00',
      offerTag: 'Welcome offer',
      offerText: '$30 off applied',
    },
  },
};

// =====================================================================
// PHONE — base device frame
// =====================================================================
function Phone({ children }) {
  return (
    <div className="phone">
      <div className="phone-notch"></div>
      <div className="phone-screen">
        <div className="phone-statusbar">
          <span>9:41</span>
          <span className="right">
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none"><path d="M0 7h2v2H0zM3 5h2v4H3zM6 3h2v6H6zM9 1h2v8H9zM12 -1h2v10h-2z" fill="currentColor"/></svg>
            <svg width="20" height="10" viewBox="0 0 20 10" fill="none"><rect x="0.5" y="1" width="16" height="8" rx="2" stroke="currentColor" fill="none"/><rect x="2" y="2.5" width="13" height="5" rx="1" fill="currentColor"/><rect x="17" y="3.5" width="1.5" height="3" rx="0.5" fill="currentColor"/></svg>
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

// =====================================================================
// SCREEN 1 — BASKET REVIEW
// =====================================================================
function BasketScreen({ v }) {
  return (
    <div className="phone-body">
      <div className="phone-merchant">{v.merchant}</div>
      <div className="phone-title">Your basket</div>
      <div>
        {v.basket.map((it, i) => (
          <div className="line-item" key={i}>
            <div className="thumb">{it.emoji}</div>
            <div className="name">{it.name}</div>
            <div className="price">{it.price}</div>
          </div>
        ))}
      </div>
      <div className="totals">
        <div className="row"><span>Subtotal</span><span>{v.subtotal}</span></div>
        <div className="row"><span>Shipping</span><span>{v.shipping}</span></div>
        <div className="row total"><span>Total</span><span>{v.total}</span></div>
      </div>
      <div className="phone-cta">Continue to payment</div>
    </div>
  );
}

// =====================================================================
// SCREEN 2 — PAYMENT
// =====================================================================
function PaymentScreen({ v }) {
  return (
    <div className="phone-body">
      <div className="phone-merchant">{v.merchant}</div>
      <div className="phone-title">Payment</div>
      <div className="pay-section-label">Payment method</div>
      <div className="pay-card">
        <div className="vmark">VISA</div>
        <div style={{ flex: 1 }}>
          <div className="pan">•••• 4242</div>
          <div className="exp">Exp 08 / 27</div>
        </div>
        <div style={{ color: 'var(--accent)', fontSize: 12, fontWeight: 700 }}>✓</div>
      </div>
      <div className="pay-section-label">Ship to</div>
      <div className="pay-ship">
        <strong>Alex Morgan</strong><br/>
        221B Baker St, Apt 4<br/>
        New York, NY 10014
      </div>
      <div className="totals" style={{ marginTop: 'auto' }}>
        <div className="row total"><span>Order total</span><span>{v.total}</span></div>
      </div>
      <div className="phone-cta accent">Pay {v.total}</div>
    </div>
  );
}

// =====================================================================
// SCREEN 3 — CONFIRMATION + OFFERS  (the key Pulse Discover surface)
// =====================================================================
function ConfirmScreen({ v }) {
  return (
    <div className="phone-body">
      <div className="phone-merchant">{v.merchant}</div>
      <div className="confirm-banner">
        <div className="check">✓</div>
        <div className="text">
          <div className="title">Order confirmed</div>
          <div className="order">#{v.orderId} · {v.total}</div>
        </div>
      </div>
      <div className="offers-label">Picked for you</div>
      {v.offers.map((o, i) => (
        <div className={'offer-card' + (o.featured ? ' featured' : '')} key={i}>
          <div className="offer-avatar" style={{ background: o.bg }}>{o.initials}</div>
          <div className="offer-meta">
            <div className="title">{o.title}</div>
            <div className="desc">{o.desc}</div>
          </div>
          <div className="offer-cta">→</div>
        </div>
      ))}
      <div style={{
        fontSize: 9, color: 'var(--fg-faint)', textAlign: 'center',
        marginTop: 4, letterSpacing: 0.05,
      }}>
        Powered by Pulse Discover
      </div>
    </div>
  );
}

// =====================================================================
// SCREEN 4 — REDEMPTION ON PARTNER SITE
// =====================================================================
function RedeemScreen({ v }) {
  const r = v.redemption;
  return (
    <div className="phone-body">
      <div className="redeem-header">
        <span className="pad-lock">🔒</span>
        <span>{r.brand.toLowerCase()}.com</span>
      </div>
      <div className="redeem-applied">
        <span className="tag">{r.offerTag}</span>
        <span style={{ flex: 1 }}>{r.offerText}</span>
      </div>
      <div className="redeem-hero">
        <div className="emoji">{r.emoji}</div>
        <div className="name">{r.product}</div>
        <div className="cat">{r.cat}</div>
      </div>
      <div className="redeem-pricing">
        <div className="row"><span>Price</span><span>{r.price}</span></div>
        <div className="row discount"><span>Offer</span><span>{r.discount}</span></div>
        <div className="row total"><span>Total</span><span>{r.total}</span></div>
      </div>
      <div className="phone-cta accent">Buy now</div>
    </div>
  );
}

// =====================================================================
// HERO PHONE — shows the confirmation+offers screen, larger
// =====================================================================
function HeroPhone({ v }) {
  return (
    <div style={{ transform: 'scale(1.18)', transformOrigin: 'center' }}>
      <Phone>
        <ConfirmScreen v={v} />
      </Phone>
    </div>
  );
}

// Export to window for use in other scripts
Object.assign(window, {
  VERTICALS, Phone, BasketScreen, PaymentScreen, ConfirmScreen, RedeemScreen, HeroPhone,
});
