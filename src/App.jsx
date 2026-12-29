import React, { useEffect, useState } from 'react';
import { HashRouter, Routes, Route, useLocation, useParams } from 'react-router-dom';
import { ToastProvider } from './components/shared.jsx';
import { PRODUCTS } from './data.js';
import Home from './pages/Home.jsx';
import { Products, ProductDetail } from './pages/Products.jsx';
import Developers from './pages/Developers.jsx';
import Pricing from './pages/Pricing.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Console from './pages/Console.jsx';
import { Faq, Legal, NotFound } from './pages/Misc.jsx';

const NAV = [
  ['/', 'home', 'Home'],
  ['/products', 'products', 'Products'],
  ['/developers', 'developers', 'Developers'],
  ['/pricing', 'pricing', 'Pricing'],
  ['/about', 'about', 'About'],
  ['/contact', 'contact', 'Contact']
];

function navKeyFor(pathname) {
  if (pathname === '/') return 'home';
  if (pathname.startsWith('/products')) return 'products';
  const key = pathname.slice(1);
  return ['developers', 'pricing', 'about', 'contact'].includes(key) ? key : '';
}

function titleFor(pathname) {
  if (pathname === '/') return 'Orbital. Stablecoin infrastructure for global money movement';
  const product = pathname.match(/^\/products\/(.+)$/);
  if (product && PRODUCTS[product[1]]) return PRODUCTS[product[1]].name + ' | Orbital';
  const titles = {
    '/products': 'Products | Orbital',
    '/developers': 'Developers | Orbital',
    '/pricing': 'Pricing | Orbital',
    '/about': 'About | Orbital',
    '/contact': 'Contact | Orbital',
    '/faq': 'FAQ | Orbital',
    '/privacy': 'Privacy Policy | Orbital',
    '/terms': 'Terms of Use | Orbital',
    '/app': 'Demo Console | Orbital'
  };
  return titles[pathname] || 'Not Found | Orbital';
}

function useCommonEffects(pathname) {
  useEffect(() => {
    document.title = titleFor(pathname);
    window.scrollTo(0, 0);
    const cleanups = [];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px 240px 0px' });
    document.querySelectorAll('.rv').forEach((el) => io.observe(el));
    const revealTimer = setTimeout(() => {
      document.querySelectorAll('.rv').forEach((el) => el.classList.add('in'));
    }, 500);
    cleanups.push(() => { io.disconnect(); clearTimeout(revealTimer); });

    document.querySelectorAll('.count').forEach((el) => {
      const io2 = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io2.disconnect();
          const to = +el.dataset.to;
          const t0 = performance.now();
          const tick = (now) => {
            const p = Math.min((now - t0) / 1400, 1);
            el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      }, { threshold: .4 });
      io2.observe(el);
      cleanups.push(() => io2.disconnect());
    });

    if (window.matchMedia('(hover:hover) and (pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.magnetic').forEach((el) => {
        const move = (e) => {
          const r = el.getBoundingClientRect();
          el.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .07).toFixed(1) + 'px,' + ((e.clientY - r.top - r.height / 2) * .1 - 2).toFixed(1) + 'px)';
        };
        const leave = () => { el.style.transform = ''; };
        el.addEventListener('mousemove', move);
        el.addEventListener('mouseleave', leave);
        cleanups.push(() => { el.removeEventListener('mousemove', move); el.removeEventListener('mouseleave', leave); });
      });
      const hero = document.querySelector('.hero');
      const globe = document.querySelector('.globebox');
      if (hero && globe) {
        let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
        const step = () => {
          cx += (tx - cx) * .06;
          cy += (ty - cy) * .06;
          globe.style.setProperty('--px', cx.toFixed(2) + 'px');
          globe.style.setProperty('--py', cy.toFixed(2) + 'px');
          raf = Math.abs(tx - cx) > .05 || Math.abs(ty - cy) > .05 ? requestAnimationFrame(step) : null;
        };
        const kick = () => { if (!raf) raf = requestAnimationFrame(step); };
        const move = (e) => {
          const r = hero.getBoundingClientRect();
          tx = Math.max(-7, Math.min(7, ((e.clientX - r.left) / r.width - .5) * 14));
          ty = Math.max(-4, Math.min(4, ((e.clientY - r.top) / r.height - .5) * 8));
          kick();
        };
        const leave = () => { tx = 0; ty = 0; kick(); };
        hero.addEventListener('mousemove', move);
        hero.addEventListener('mouseleave', leave);
        cleanups.push(() => {
          hero.removeEventListener('mousemove', move);
          hero.removeEventListener('mouseleave', leave);
          if (raf) cancelAnimationFrame(raf);
        });
      }
    }
    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);
}

function ProductRoute() {
  const { key } = useParams();
  return PRODUCTS[key] ? <ProductDetail productKey={key} /> : <NotFound />;
}

function Shell() {
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useCommonEffects(location.pathname);

  useEffect(() => { setDrawerOpen(false); }, [location.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onKey = (e) => { if (e.key === 'Escape') setDrawerOpen(false); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const navKey = navKeyFor(location.pathname);
  const headerClass = [location.pathname === '/app' ? 'onlight' : '', scrolled ? 'scrolled' : ''].filter(Boolean).join(' ');

  return (
    <>
      <header id="hdr" className={headerClass || undefined}><div className="bar">
        <a className="logo" href="#/" aria-label="Orbital home"><svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="8.5" stroke="#26d6ff" strokeWidth="2.6" /><ellipse cx="20" cy="20" rx="17.5" ry="7" stroke="currentColor" strokeWidth="2" transform="rotate(-22 20 20)" /><circle cx="33.5" cy="11.5" r="3" fill="#26d6ff" /></svg>Orbital</a>
        <nav className="pill" id="mainnav">
          {NAV.map(([path, key, label]) => (
            <a key={key} href={'#' + path} data-r={key} className={navKey === key ? 'on' : undefined}>{label}</a>
          ))}
        </nav>
        <a className="launch" href="#/app">Launch App</a>
        <button className="burger" id="burger" aria-label="Open menu" onClick={() => setDrawerOpen(true)}>&#9776;</button>
      </div></header>
      <div className={'drawer' + (drawerOpen ? ' open' : '')} id="drawer">
        <button className="x" id="drawerx" aria-label="Close menu" onClick={() => setDrawerOpen(false)}>&#10005;</button>
        {NAV.map(([path, key, label]) => (
          <a key={key} href={'#' + path} onClick={() => setDrawerOpen(false)}>{label}</a>
        ))}
        <a href="#/app" style={{ color: 'var(--cyan)' }} onClick={() => setDrawerOpen(false)}>Launch App</a>
      </div>
      <main id="app">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:key" element={<ProductRoute />} />
          <Route path="/developers" element={<Developers />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/privacy" element={<Legal kind="privacy" />} />
          <Route path="/terms" element={<Legal kind="terms" />} />
          <Route path="/app" element={<Console />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ToastProvider>
        <Shell />
      </ToastProvider>
    </HashRouter>
  );
}
