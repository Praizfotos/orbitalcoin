import React from 'react';
import { Footer, FaqItems } from '../components/shared.jsx';
import { HOME_FAQS, FAQ_EXTRA } from '../data.js';

export function Faq() {
  return (
    <>
      <section className="pagehero dark"><div className="wrap"><span className="eyebrow">FAQ</span><h1>Asked often, <span className="pix">answered plainly</span></h1><p>Rails, stablecoins, pricing and compliance, in plain language.</p></div></section><section className="cream"><div className="wrap pad"><div style={{"maxWidth": "860px", "margin": "0 auto"}} className="rv"><FaqItems items={[...HOME_FAQS, ...FAQ_EXTRA]} /></div></div></section>
      <Footer />
    </>
  );
}

export function Legal({ kind }) {
  return kind === 'privacy' ? (
    <>
      <section className="pagehero dark"><div className="wrap"><span className="eyebrow">Privacy</span><h1>Privacy <span className="pix">Policy</span></h1><p>How Orbital would handle your data in a live product. This concept demo stores nothing and sends nothing.</p></div></section><section className="cream"><div className="wrap pad"><div className="prose rv"><h2>What we collect</h2><p>Account details you provide, transaction records required by law, and technical logs that keep the platform secure. In this demo, form input is validated in your browser and never transmitted.</p><h2>How we use it</h2><ul><li>To operate accounts, payments and compliance screening</li><li>To prevent fraud and meet regulatory obligations</li><li>To improve corridor routing and reliability</li></ul><h2>Your rights</h2><p>You can request access, correction or deletion of your personal data at any time, subject to records we must retain by law.</p><h2>Contact</h2><p>Questions about privacy can be sent through the contact page.</p></div></div></section>
      <Footer />
    </>
  ) : (
    <>
      <section className="pagehero dark"><div className="wrap"><span className="eyebrow">Terms</span><h1>Terms Of <span className="pix">Use</span></h1><p>The terms that would govern a live Orbital account, summarised for this concept demo.</p></div></section><section className="cream"><div className="wrap pad"><div className="prose rv"><h2>The service</h2><p>Orbital provides stablecoin settlement, conversion and payout infrastructure. This website is a concept demo with sample data; no real money moves and no account is created.</p><h2>Your responsibilities</h2><ul><li>Provide accurate recipient and compliance information</li><li>Keep API keys secret and rotate them on suspicion of exposure</li><li>Use corridors only for lawful payments</li></ul><h2>Fees and quotes</h2><p>Fees and FX rates are quoted before each payment and locked for the stated window. Sample rates in this demo are illustrative only.</p><h2>Liability</h2><p>Nothing on this site is financial advice. A live service would operate under the appropriate permissions in each market it serves.</p></div></div></section>
      <Footer />
    </>
  );
}

export function NotFound() {
  return (
    <>
      <section className="pagehero dark" style={{"padding": "230px 0 170px"}}><div className="wrap"><span className="eyebrow">404</span><h1>Off <span className="pix">Orbit</span></h1><p>This page drifted out of range. Head back to the homepage or open the demo console.</p><p style={{"marginTop": "38px", "display": "flex", "gap": "14px", "justifyContent": "center", "flexWrap": "wrap"}}><a className="btn" href="#/">Back Home</a><a className="btn ghost" href="#/app">Launch App</a></p></div></section>
      <Footer />
    </>
  );
}
