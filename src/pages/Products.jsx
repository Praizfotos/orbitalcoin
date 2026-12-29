import React from 'react';
import { Footer, Icon, PageHero } from '../components/shared.jsx';
import { PRODUCTS } from '../data.js';

export function Products() {
  return (
    <>
      <section className="pagehero dark"><div className="wrap"><span className="eyebrow">The platform</span><h1>Five products, <span className="pix">one ledger</span></h1><p>Payments, payouts, wallets, cards and treasury on a single ledger. Pick a product to see how it works, then try it in the demo console.</p></div></section><section className="cream"><div className="wrap pad"><div className="prodgrid">{Object.keys(PRODUCTS).map((k, i) => { const pr = PRODUCTS[k]; return <a key={k} className={"prod rv" + (i % 3 ? " d" + (i % 3) : "")} href={"#/products/" + k}><div className="ic"><Icon name={pr.icon} /></div><h3>{pr.name}</h3><p>{pr.p}</p><div className="go">{pr.tag} &rarr;</div></a>; })}
<a className="prod darkcard rv" href="#/developers" style={{"background": "var(--ink)", "color": "#fff"}}><div className="ic" style={{"background": "rgba(38,214,255,.15)"}}><Icon name="code" /></div><h3>Developers</h3><p style={{"color": "rgba(255,255,255,.62)"}}>REST API, webhooks and sandbox keys. Send your first test payout in an afternoon.</p><div className="go">Read The Docs &rarr;</div></a></div></div></section>
      <Footer />
    </>
  );
}

export function ProductDetail({ productKey }) {
  const pr = PRODUCTS[productKey];
  const others = Object.keys(PRODUCTS).filter((x) => x !== productKey).slice(0, 3);
  return (
    <>
      <PageHero eyebrow={pr.name} title={pr.h}>{pr.p}</PageHero>
      <section className="cream"><div className="wrap pad"><div className="detail">
        <div className="rv"><span className="eyebrow">How It Works</span><h2 className="big" style={{ fontSize: "clamp(32px,4vw,48px)", margin: "18px 0 10px" }}>Built For Platforms That Move Real Volume</h2>
          <ul className="checks">{pr.checks.map((c) => <li key={c}><Icon name="check" /><span>{c}</span></li>)}</ul>
          <p style={{ marginTop: "34px", display: "flex", gap: "14px", flexWrap: "wrap" }}><a className="btn" href="#/app">Try In Demo Console</a><a className="btn ghost" style={{ color: "#0e8fb5", borderColor: "rgba(14,143,181,.5)" }} href="#/pricing">See Pricing</a></p>
        </div>
        <div className="mock rv d1"><h4>Live Sample &middot; {pr.name}</h4>
          {pr.mock.map((m) => <div className="mrow" key={m[0]}><span>{m[0]}</span><span className="amt">{m[1]}</span><span className={"pillst" + (m[2] === "Settled" || m[2] === "Active" ? "" : " wait")}>{m[2]}</span></div>)}
          <p style={{ color: "rgba(255,255,255,.45)", fontSize: "12.5px", marginTop: "20px", lineHeight: "1.7" }}>Sample figures from the concept demo. No real money moves.</p>
        </div>
      </div>
      <h2 style={{ fontSize: "34px", margin: "90px 0 30px" }} className="rv">Keep Exploring</h2>
      <div className="prodgrid">{others.map((x) => <a key={x} className="prod" href={"#/products/" + x}><div className="ic"><Icon name={PRODUCTS[x].icon} /></div><h3>{PRODUCTS[x].name}</h3><p>{PRODUCTS[x].tag}</p><div className="go">Explore &rarr;</div></a>)}</div>
      </div></section>
      <Footer />
    </>
  );
}

