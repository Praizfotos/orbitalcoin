import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

const ToastContext = createContext(() => {});
export function useToast() { return useContext(ToastContext); }
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timer = useRef(null);
  const show = useCallback((bold, text = '') => {
    setToast({ bold, text });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 3600);
  }, []);
  return (
    <ToastContext.Provider value={show}>
      {children}
      <div id="toast" className={"toast" + (toast ? " show" : "")} role="status">{toast ? <><b>{toast.bold}</b>{toast.text ? " " + toast.text : ""}</> : null}</div>
    </ToastContext.Provider>
  );
}
export function useCopy() {
  const toast = useToast();
  return useCallback((txt, label) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => toast('Copied.', label), () => toast(label + ': ' + txt));
    } else toast(label + ': ' + txt);
  }, [toast]);
}

const ICON_PATHS = {
  bolt: <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8z" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.7 2.6 4 5.7 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.7-4-9s1.3-6.4 4-9z" /></>,
  wallet: <><rect x="3" y="6" width="18" height="14" rx="3" /><path d="M3 10h18M16.5 15h.01" strokeLinecap="round" /></>,
  card: <><rect x="2.5" y="5" width="19" height="14" rx="3" /><path d="M2.5 10h19" /></>,
  layers: <><path d="M12 3 3 8l9 5 9-5-9-5z" /><path d="M3 13l9 5 9-5" /></>,
  send: <path d="M21 3 10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8 21 3z" />,
  shield: <><path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6l7-3z" /><path d="M9 12l2 2 4-4" /></>,
  code: <path d="M8 6 3 12l5 6M16 6l5 6-5 6" />,
  check: <path d="M4 12.5 9.5 18 20 6.5" />
};
export function Icon({ name }) {
  const check = name === 'check';
  return (
    <svg width={check ? 19 : 22} height={check ? 19 : 22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={check ? 2.2 : 1.8} strokeLinecap={check || name === 'code' ? 'round' : undefined} strokeLinejoin={['bolt','layers','send','shield','check'].includes(name) ? 'round' : undefined}>
      {ICON_PATHS[name]}
    </svg>
  );
}

export function Footer() {
  return (
    <footer><div className="wrap"><div className="top"><a className="logo" href="#/" style={{"color": "var(--ink)"}}><svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="8.5" stroke="#0e8fb5" strokeWidth="2.6" /><ellipse cx="20" cy="20" rx="17.5" ry="7" stroke="#121313" strokeWidth="2" transform="rotate(-22 20 20)" /><circle cx="33.5" cy="11.5" r="3" fill="#26d6ff" /></svg>Orbital</a><div className="tag">Send it like a message.<br />Settle like <span className="pix" style={{"color": "#0b6d8a"}}>cash</span>.</div></div><hr /><div className="fcols"><div><p className="copy">&copy; 2026 Orbital. A concept demo built to show the product experience. Figures are sample data, no real money moves, and nothing here is financial advice.</p><div className="socials"><a href="#/about" aria-label="X"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.2l7.3-8.3L1 2h6.5l4.4 5.9L18.9 2zm-1.1 18h1.7L7.6 3.9H5.7L17.8 20z" /></svg></a><a href="#/about" aria-label="Instagram"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".8" fill="currentColor" /></svg></a><a href="#/developers" aria-label="GitHub"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-4.9 0-1.1.4-2 1-2.7-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.8-2.4 4.7-4.6 4.9.4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z" /></svg></a><a href="#/contact" aria-label="LinkedIn"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.5c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z" /></svg></a></div></div><div><h4>Company</h4><a href="#/">Home</a><a href="#/about">About</a><a href="#/pricing">Pricing</a><a href="#/faq">FAQ</a><a href="#/contact">Contact</a></div><div><h4>Products</h4><a href="#/products/payments">Payments</a><a href="#/products/payouts">Payouts</a><a href="#/products/wallets">Wallets</a><a href="#/products/cards">Cards</a><a href="#/products/treasury">Treasury</a></div><div><h4>Use cases</h4><a href="#/products/payouts">Marketplaces</a><a href="#/products/payments">Platforms</a><a href="#/products/treasury">Fintech</a><a href="#/products/cards">Crypto</a></div><div><h4>Legal</h4><a href="#/privacy">Privacy Policy</a><a href="#/terms">Terms of Use</a><a href="#/developers">Developers</a><a href="#/app">Launch App</a></div></div></div></footer>
  );
}

export function FaqItems({ items }) {
  const [open, setOpen] = useState(0);
  const refs = useRef([]);
  useEffect(() => {
    refs.current.forEach((el, i) => { if (el) el.style.maxHeight = i === open ? el.scrollHeight + 'px' : '0px'; });
  }, [open]);
  return (
    <div className="acc">
      {items.map((f, i) => (
        <div className={"acc-item" + (i === open ? " open" : "")} key={f[1]}>
          <button className="acc-q" aria-expanded={i === open} onClick={() => setOpen(i === open ? -1 : i)}><span><small>{f[0]}</small>{f[1]}</span><span className="plus">+</span></button>
          <div className="acc-a" ref={el => { refs.current[i] = el; }}><p>{f[2]}</p></div>
        </div>
      ))}
    </div>
  );
}

export function PageHero({ eyebrow, title, pix, children }) {
  return (
    <section className="pagehero dark"><div className="wrap"><span className="eyebrow">{eyebrow}</span><h1>{title}{pix ? <> <span className="pix">{pix}</span></> : null}</h1><p>{children}</p></div></section>
  );
}
