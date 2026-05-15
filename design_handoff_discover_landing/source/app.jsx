/* global React, ReactDOM, VERTICALS, Phone, BasketScreen, PaymentScreen, ConfirmScreen, RedeemScreen, HeroPhone, TweaksPanel, useTweaks, TweakSection, TweakRadio, TweakSelect */

const { useState, useEffect, useMemo } = React;

// =====================================================================
// TWEAK DEFAULTS — persistent across reload via host
// =====================================================================
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "headlineVariant": "promise",
  "accent": "orange"
} /*EDITMODE-END*/;

const HEADLINES = {
  promise: {
    eyebrow: 'For ecommerce merchants',
    head: ['Turning\ncheckout confirmation\ninto ', 'new revenue', ' for merchants.'],
    accentIdx: 1,
    sub: 'Pulse Discover surfaces advertiser-funded offers at the post-purchase moment — without lifting a finger. You earn revenue on every redemption, your customers get something genuinely useful.'
  },
  attention: {
    eyebrow: 'Post-purchase, monetized',
    head: ['Your highest-attention page ', 'should earn its keep.'],
    accentIdx: 1,
    sub: '100% of customers see your order confirmation. Pulse Discover turns that moment into recurring, high-margin revenue with offers your customers actually want.'
  },
  revenue: {
    eyebrow: 'Hidden margin, found',
    head: ['Six figures of new margin, ', 'hiding in your thank-you page.'],
    accentIdx: 1,
    sub: 'Pulse Discover pays you a share of every advertiser bounty on offers redeemed from your confirmation page. Zero cost, zero ops, zero risk to the customer experience.'
  }
};

const ACCENT_MAP = {
  orange: { accent: '#FF8C23', soft: '#FCDEC2', hover: '#E87B14', press: '#C9690F', shadow: '0 12px 28px rgba(255,140,35,0.22)' },
  purple: { accent: '#7F32CE', soft: '#D0A8F8', hover: '#6B25B0', press: '#5A1F94', shadow: '0 12px 28px rgba(127,50,206,0.22)' },
  blue: { accent: '#494CFE', soft: '#BDBEFF', hover: '#3D3FE0', press: '#2F31B8', shadow: '0 12px 28px rgba(73,76,254,0.22)' }
};

// =====================================================================
// WAVE DIVIDER — section separator (currently rendered as a flat
// straight transition between section backgrounds)
// =====================================================================
function WaveDivider() {
  return null;
}

// =====================================================================
// NAV
// =====================================================================
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav className={'nav' + (scrolled ? ' is-scrolled' : '')}>
      <div className="container nav-row">
        <div className="nav-brand">
          <img src="assets/pulse-id-logo.svg" alt="Pulse iD" />
          <span className="divider"></span>
          <span className="product-name">Discover</span>
        </div>
        <div className="nav-links">
          <a href="#demo" className="btn btn-primary btn-sm" style={{ color: "rgb(255, 255, 255)" }}>Book a demo</a>
        </div>
      </div>
    </nav>);

}

// =====================================================================
// HERO — now with in-page vertical tabs that swap the phone content
// =====================================================================
function Hero({ tweaks }) {
  const [active, setActive] = useState('beauty');
  const v = VERTICALS[active];
  const h = HEADLINES[tweaks.headlineVariant] || HEADLINES.promise;
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div>
          <h1 className="hero-headline">
            {h.head.map((part, i) =>
            <React.Fragment key={i}>
                {i === h.accentIdx ? <span className="accent-word">{part}</span> : part}
              </React.Fragment>
            )}
          </h1>
          <p className="hero-sub">{h.sub}</p>
          <div className="hero-ctas">
            <a href="#demo" className="btn btn-primary btn-lg">
              Book a demo
              <svg className="btn-arrow" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <a href="#journey" className="btn btn-ghost btn-lg">See how it works</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-tabs-wrap">
            <div className="hero-tabs" role="tablist">
              {Object.entries(VERTICALS).map(([key, vert]) =>
              <button
                key={key}
                className={'hero-tab' + (active === key ? ' is-active' : '')}
                onClick={() => setActive(key)}
                role="tab"
                aria-selected={active === key}>
                {vert.name}
                </button>
              )}
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <div className="hero-chip c1">
              <div className="ico" style={{ background: v.offers[0].bg }}>{v.offers[0].initials}</div>
              <span>{v.offers[0].featured ? 'Offer unlocked' : 'Picked for you'}</span>
            </div>
            <div className="hero-chip c2">
              <div className="ico" style={{ background: 'var(--secondary)' }}>+</div>
              <span>Redemption tracked</span>
            </div>
            <div className="hero-chip c3">
              <div className="ico" style={{ background: 'var(--tertiary)' }}>↑</div>
              <span>Order #{v.orderId.slice(-5)} attached</span>
            </div>
            <HeroPhone v={v} key={active} />
          </div>
        </div>
      </div>
    </section>);

}

// =====================================================================
// OPPORTUNITY — 3 stats
// =====================================================================
function Opportunity() {
  return (
    <section className="section section-opportunity" id="opportunity">
      <div className="container">
        <div className="section-head center">
          <div className="overline">The opportunity</div>
          <h2 className="section-title">Everything you've built leads to this page.<br />Don't stop now.</h2>
          <p className="section-sub">Ecommerce merchants optimise for bounce, basket, conversion but not for what happens after the order. The customer is still engaged. The traffic is free. And it's usually worth nothing.



          </p>
        </div>
        <div className="stat-grid">
          <div className="stat-card">
            <div className="stat-figure">~100<span className="unit">%</span></div>
            <div className="stat-label">of customers see your<br />order confirmation</div>
            <div className="stat-foot">The single most-viewed page after checkout.</div>
          </div>
          <div className="stat-card purple">
            <div className="stat-figure">10<span className="unit">×</span></div>
            <div className="stat-label">engagement vs.<br />display advertising</div>
            <div className="stat-foot">Transaction-moment attention beats open-web display.</div>
          </div>
          <div className="stat-card blue">
            <div className="stat-figure"><span className="unit">$</span>0</div>
            <div className="stat-label">earned from this surface<br />at most ecommerce sites</div>
            <div className="stat-foot">A fully-paid placement, sold for nothing today.</div>
          </div>
        </div>
        <div className="stat-footnote">Industry benchmark: transaction-moment placement engagement vs. open-web display.</div>
      </div>
    </section>);

}

// =====================================================================
// JOURNEY — vertical tabs + 4-step phone flow
// =====================================================================
function Journey() {
  const [active, setActive] = useState('beauty');
  const v = VERTICALS[active];
  const steps = [
  { num: '01', title: 'Basket review', desc: 'Your customer reviews their order on your existing storefront. Zero interference with your UI.' },
  { num: '02', title: 'Payment', desc: 'Payment runs through your existing gateway. We never touch the transaction or the funds.' },
  { num: '03', title: 'Confirmation + offers', desc: 'Pulse Discover renders inside your confirmation page — natively, in your brand. Order details first, offers second.' },
  { num: '04', title: 'Redemption', desc: 'Customer redeems on the advertiser. You earn revenue when the purchase completes.' }];

  return (
    <section className="section section-journey" id="journey">
      <div className="container">
        <div className="section-head center">
          <div className="overline">Customer experience</div>
          <h2 className="section-title">From basket to redemption, in four taps.</h2>
          <p className="section-sub">
            Offers appear in flow — never as a popup, never blocking the path to pay.
            Tap a category to see how the experience adapts.
          </p>
        </div>
        <div className="tabs" role="tablist">
          {Object.entries(VERTICALS).map(([key, vert]) =>
          <button
            key={key}
            className={'tab' + (active === key ? ' is-active' : '')}
            onClick={() => setActive(key)}
            role="tab"
            aria-selected={active === key}>
            
              <span className="tab-dot" style={active === key ? { background: vert.dot } : null}></span>
              {vert.name}
            </button>
          )}
        </div>
        <div className="journey-strip" key={active}>
          {steps.map((s, i) =>
          <div className="journey-step" key={i}>
              <div className="phone-wrap">
                <Phone>
                  {i === 0 && <BasketScreen v={v} />}
                  {i === 1 && <PaymentScreen v={v} />}
                  {i === 2 && <ConfirmScreen v={v} />}
                  {i === 3 && <RedeemScreen v={v} />}
                </Phone>
              </div>
              <div className="journey-meta">
                <div className="step-num"><span className="num">{i + 1}</span>Step {s.num}</div>
                <div className="step-title">{s.title}</div>
                <div className="step-desc">{s.desc}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}

// =====================================================================
// PILLARS — 4 product principles
// =====================================================================
function Pillars() {
  const items = [
  { n: '01', title: 'Contextually relevant offers', body: 'Optimized for conversion based on basket, customer, category, and timing. Never generic, never recycled creative.' },
  { n: '02', title: 'Pure financial upside', body: 'You get paid a share of every redemption. Zero cost to you, zero cost to the customer. 100% margin.' },
  { n: '03', title: 'You keep control', body: 'Approve categories, block competitors, set frequency caps. Your brand, your rules — we just power the placement.' },
  { n: '04', title: 'Zero interruption', body: 'Drop-in components that respect your existing checkout flow. No popups, no redirects, no path-to-pay friction.' }];

  return (
    <section className="section section-pillars" id="product">
      <div className="container">
        <div className="section-head center">
          <div className="overline">The product</div>
          <h2 className="section-title">On-brand offers for shoppers,<br />extra income for you.</h2>
          <p className="section-sub">
            Pulse Discover lets you earn revenue every time a shopper redeems a curated
            third-party offer on your post-purchase page. Built to feel like part of your brand.
          </p>
        </div>
        <div className="pillar-grid">
          {items.map((it) =>
          <div className="pillar" key={it.n}>
              <div className="pillar-num">{it.n}</div>
              <div>
                <div className="pillar-title">{it.title}</div>
                <div className="pillar-body">{it.body}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}

// =====================================================================
// COMMERCIAL — dark section, 4 highlights
// =====================================================================
function Commercial() {
  const items = [
  { label: 'Revenue retention', figure: '80–85%', body: 'of every advertiser bounty. Paid monthly with detailed attribution by offer and category.' },
  { label: 'Time to revenue', figure: '2–4 wks', body: 'from contract to live. SDK, server postback, or single-tag deployment — your choice.' },
  { label: 'Engineering effort', figure: '1 sprint', body: 'to integrate. No checkout changes, no ongoing maintenance, no monthly platform fee.' },
  { label: 'Customer experience', figure: 'Lift, not drag', body: 'Confirmation flow stays intact. Offers appear after order details. Skippable in a single tap.' }];

  return (
    <section className="section section-commercial" id="commercial">
      <div className="container">
        <div className="section-head center">
          <div className="overline">Commercial case</div>
          <h2 className="section-title">Live in weeks. No money left on the table.</h2>
          <p className="section-sub">Revenue share on every offer redeemed. 100% margin to you.</p>
        </div>
        <div className="commercial-grid">
          {items.map((it) =>
          <div className="commercial-card" key={it.label}>
              <div className="label">{it.label}</div>
              <div className="figure">{it.figure}</div>
              <div className="body">{it.body}</div>
            </div>
          )}
        </div>
      </div>
    </section>);

}

// =====================================================================
// BOOKING — calendar + form  (replaces the old FinalCTA)
// =====================================================================
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// Available slots per weekday (0=Sun ... 6=Sat). Empty arrays = no availability.
const SLOTS_BY_WEEKDAY = {
  0: [],
  1: ['9:00', '9:30', '10:30', '11:00', '14:00', '14:30', '15:00', '15:30', '16:30'],
  2: ['9:00', '10:00', '10:30', '11:00', '11:30', '14:00', '15:00', '15:30'],
  3: ['9:30', '10:00', '11:00', '13:30', '14:30', '15:00', '16:00', '16:30'],
  4: ['9:00', '9:30', '10:30', '11:30', '13:30', '14:00', '15:30', '16:00', '16:30'],
  5: ['9:00', '10:00', '10:30', '11:00', '13:30', '14:00'],
  6: []
};

function fmtDate(d) {
  const opts = { weekday: 'long', month: 'long', day: 'numeric' };
  return d.toLocaleDateString('en-US', opts);
}

function Calendar({ selectedDate, onSelect }) {
  const today = useMemo(() => {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    return t;
  }, []);
  const [view, setView] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));

  // Cannot go before current month
  const canPrev = view > new Date(today.getFullYear(), today.getMonth(), 1);
  // Allow up to 3 months ahead
  const maxView = new Date(today.getFullYear(), today.getMonth() + 3, 1);
  const canNext = view < maxView;

  const year = view.getFullYear();
  const month = view.getMonth();
  const firstDow = (new Date(year, month, 1).getDay() + 6) % 7; // Mon=0
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const isSameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  const maxDate = new Date(today);
  maxDate.setDate(maxDate.getDate() + 60);

  return (
    <div>
      <div className="cal-nav">
        <div className="cal-month">{MONTH_NAMES[month]} {year}</div>
        <div className="cal-nav-btns">
          <button
            className="cal-nav-btn"
            disabled={!canPrev}
            onClick={() => setView(new Date(year, month - 1, 1))}
            aria-label="Previous month">
            
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button
            className="cal-nav-btn"
            disabled={!canNext}
            onClick={() => setView(new Date(year, month + 1, 1))}
            aria-label="Next month">
            
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
      </div>
      <div className="cal-grid">
        {DOW.map((d) => <div className="cal-dow" key={d}>{d}</div>)}
        {cells.map((d, i) => {
          if (d === null) return <div className="cal-cell is-empty" key={'e' + i}></div>;
          const dateObj = new Date(year, month, d);
          const dow = dateObj.getDay();
          const isPast = dateObj < today;
          const isFuture = dateObj > maxDate;
          const hasSlots = (SLOTS_BY_WEEKDAY[dow] || []).length > 0;
          const disabled = isPast || isFuture || !hasSlots;
          const isToday = isSameDay(dateObj, today);
          const isSelected = isSameDay(dateObj, selectedDate);
          return (
            <button
              key={d}
              className={
              'cal-cell' + (
              isToday ? ' is-today' : '') + (
              isSelected ? ' is-selected' : '') + (
              !disabled ? ' is-available' : '')
              }
              disabled={disabled}
              onClick={() => onSelect(dateObj)}
              aria-pressed={isSelected}>
              
              {d}
            </button>);

        })}
      </div>
    </div>);

}

function CATEGORIES() {
  return [
  'Beauty & cosmetics',
  'Parenthood & baby',
  'Wellness & nutrition',
  'Fitness & athletic',
  'Fashion & apparel',
  'Food & beverage',
  'Home & lifestyle',
  'Pets',
  'Electronics & gadgets',
  'Other'];

}

function Booking() {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', company: '', type: 'merchant', category: '' });
  const [submitted, setSubmitted] = useState(false);

  const slots = selectedDate ? SLOTS_BY_WEEKDAY[selectedDate.getDay()] || [] : [];

  const canSubmit = selectedDate && selectedSlot && form.name && form.email && form.company && form.type && form.category;

  function handleSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;
    setSubmitted(true);
  }

  function handleDateSelect(d) {
    setSelectedDate(d);
    setSelectedSlot(null);
  }

  return (
    <section className="section-cta-booking" id="demo">
      <div className="container">
        <div className="booking-head">
          <div className="overline" style={{ justifyContent: 'center', display: 'inline-flex' }}>Next steps</div>
          <h2 className="section-title">Three weeks from here to live revenue.</h2>
          <p className="section-sub">Pick a 30-minute discovery slot. We'll come prepared with a revenue model for your traffic.</p>
        </div>

        <div className="booking-grid">
          {/* LEFT — Calendar + slots */}
          <div className="booking-panel">
            <div className="panel-head">
              <div className="title">Pick a time</div>
              <div className="sub">All times shown in your local timezone · 30 minutes</div>
            </div>

            <Calendar selectedDate={selectedDate} onSelect={handleDateSelect} />

            <div className="slots-head">
              <div className="label">
                {selectedDate ? fmtDate(selectedDate) : 'Available time slots'}
              </div>
              <div className="tz">
                {Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local time'}
              </div>
            </div>

            {!selectedDate &&
            <div className="slots-empty">Select a date to see available 30-minute slots.</div>
            }

            {selectedDate && slots.length === 0 &&
            <div className="slots-empty">No availability that day. Try another date.</div>
            }

            {selectedDate && slots.length > 0 &&
            <div className="slot-grid">
                {slots.map((s) =>
              <button
                type="button"
                key={s}
                className={'slot' + (selectedSlot === s ? ' is-selected' : '')}
                onClick={() => setSelectedSlot(s)}>
                {s}</button>
              )}
              </div>
            }
          </div>

          {/* RIGHT — Form  OR  Success */}
          <div className="booking-panel">
            {submitted ?
            <div className="booking-success">
                <div className="check">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5 9-11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
                <div className="head">You're booked.</div>
                <div className="body">
                  We'll send a calendar invite to <strong>{form.email}</strong> for{' '}
                  <strong>{fmtDate(selectedDate)} at {selectedSlot}</strong>.
                  Reply to that email with anything you'd like us to prepare.
                </div>
              </div> :

            <form className="form-grid" onSubmit={handleSubmit}>
                <div className="panel-head">
                  <div className="title">Your details</div>
                  <div className="sub">A few quick details and we'll lock in the call.</div>
                </div>

                <div className={'form-summary' + (selectedDate && selectedSlot ? '' : ' is-pending')}>
                  <div className="ico">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" /><path d="M3 9h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                  </div>
                  <div className="text">
                    <div className="label">Discovery call · 30 min</div>
                    <div className="value">
                      {selectedDate && selectedSlot ?
                    `${fmtDate(selectedDate)} · ${selectedSlot}` :
                    'Pick a date and time on the left'}
                    </div>
                  </div>
                </div>

                <div className="form-row two">
                  <div className="form-row">
                    <label className="form-label" htmlFor="bf-name">Full name</label>
                    <input id="bf-name" className="form-input" type="text" placeholder="Alex Morgan"
                  value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div className="form-row">
                    <label className="form-label" htmlFor="bf-email">Work email</label>
                    <input id="bf-email" className="form-input" type="email" placeholder="alex@brand.com"
                  value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                  </div>
                </div>

                <div className="form-row">
                  <label className="form-label" htmlFor="bf-company">Company</label>
                  <input id="bf-company" className="form-input" type="text" placeholder="Your brand"
                value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} required />
                </div>

                <div className="form-row">
                  <label className="form-label">I'm a…</label>
                  <div className="form-radio-row">
                    {[
                  { v: 'merchant', l: 'Merchant' },
                  { v: 'partner', l: 'Partner' },
                  { v: 'other', l: 'Other' }].
                  map((o) =>
                  <button
                    key={o.v}
                    type="button"
                    className={'form-radio' + (form.type === o.v ? ' is-selected' : '')}
                    onClick={() => setForm({ ...form, type: o.v })}>
                    {o.l}</button>
                  )}
                  </div>
                </div>

                <div className="form-row">
                  <label className="form-label" htmlFor="bf-cat">Ecommerce category</label>
                  <select id="bf-cat" className="form-select"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                required>
                    <option value="">Select a category…</option>
                    {CATEGORIES().map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <button type="submit" className="btn btn-primary form-submit" disabled={!canSubmit}>
                  Confirm booking
                  <svg className="btn-arrow" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                <div className="form-fine">By submitting, you agree we may email you to confirm the call. No marketing list.</div>
              </form>
            }
          </div>
        </div>
      </div>
    </section>);

}

// =====================================================================
// FOOTER
// =====================================================================
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-row">
        <div className="brand-line">
          <img src="assets/pulse-id-logo.svg" alt="Pulse iD" />
          <span>© Pulse iD · pulseid.com / discover</span>
        </div>
        <div className="links">
          <a href="#">Privacy policy</a>
          <a href="#">Terms of service</a>
        </div>
        <div className="meta">Confidential · Beta</div>
      </div>
    </footer>);

}

// =====================================================================
// APP
// =====================================================================
function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply accent override
  useEffect(() => {
    const root = document.documentElement;
    const a = ACCENT_MAP[tweaks.accent] || ACCENT_MAP.orange;
    root.style.setProperty('--accent', a.accent);
    root.style.setProperty('--accent-soft', a.soft);
    root.style.setProperty('--accent-hover', a.hover);
    root.style.setProperty('--accent-press', a.press);
    root.style.setProperty('--shadow-accent', a.shadow);
  }, [tweaks.accent]);

  return (
    <div className="page">
      <Nav />
      <Hero tweaks={tweaks} />
      <WaveDivider from="var(--hero-end)" to="var(--bg-opp)" />
      <Opportunity />
      <WaveDivider from="var(--bg-opp)" to="var(--bg-jour)" flip />
      <Journey />
      <WaveDivider from="var(--bg-jour)" to="var(--bg-pill)" />
      <Pillars />
      <WaveDivider from="var(--bg-pill)" to="var(--fg)" flip />
      <Commercial />
      <WaveDivider from="var(--fg)" to="var(--bg-book)" />
      <Booking />
      <Footer />

      <TweaksPanel title="Tweaks">
        <TweakSection label="Hero">
          <TweakSelect
            label="Headline variant"
            value={tweaks.headlineVariant}
            onChange={(val) => setTweak('headlineVariant', val)}
            options={[
            { value: 'promise', label: 'Promise — new revenue line' },
            { value: 'attention', label: 'Attention — high-attention page' },
            { value: 'revenue', label: 'Revenue — six figures of margin' }]
            } />
          
        </TweakSection>
        <TweakSection label="Brand">
          <TweakRadio
            label="Accent color"
            value={tweaks.accent}
            onChange={(val) => setTweak('accent', val)}
            options={[
            { value: 'orange', label: 'Orange' },
            { value: 'purple', label: 'Purple' },
            { value: 'blue', label: 'Blue' }]
            } />
          
        </TweakSection>
      </TweaksPanel>
    </div>);

}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);