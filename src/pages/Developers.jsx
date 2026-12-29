import React, { useEffect, useRef, useState } from 'react';
import { Footer, Icon, useCopy, useToast } from '../components/shared.jsx';
import { CODE } from '../data.js';

export default function Developers() {
  const [code, setCode] = useState('curl');
  const [log, setLog] = useState([]);
  const [cleared, setCleared] = useState(false);
  const timers = useRef([]);
  const logRef = useRef(null);
  const copy = useCopy();
  const toast = useToast();
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => { if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight; }, [log]);
  function fireHook() {
    setCleared(false);
    const id = 'pay_' + Math.random().toString(36).slice(2, 9);
    const events = ['payout.created', 'payout.screened', 'payout.converted', 'payout.settled'];
    events.forEach((ev, i) => {
      timers.current.push(setTimeout(() => {
        setLog((prev) => [...prev, { t: Math.floor(Date.now() / 1000), json: JSON.stringify({ id, type: ev, amount: 1250, asset: 'USDC', corridor: 'NGN_BANK', status: ev.split('.')[1] }) }]);
        if (i === events.length - 1) toast('Webhook delivered.', 'Four events fired for ' + id + '.');
      }, i * 650));
    });
  }
  function clearHook() { setLog([]); setCleared(true); }
  return (
    <>
      <section className="pagehero dark"><div className="wrap"><span className="eyebrow">For developers</span><h1>Ship payouts <span className="pix">this week</span></h1><p>A REST API with predictable resources, idempotency keys on every write, and webhooks that tell you the moment money lands.</p></div></section><section className="cream"><div className="wrap pad"><div className="detail" style={{"alignItems": "center"}}><div className="rv"><span className="eyebrow">Quickstart</span><h2 className="big" style={{"fontSize": "clamp(32px,4vw,48px)", "margin": "18px 0 20px"}}>Your First Payout In One Call</h2><p className="lede">Quote, send and reconcile with the same balance. Sandbox keys mirror production behaviour, including corridor timings and failure modes, so launch day holds no surprises.</p><ul className="checks"><li><Icon name="check" /><span>Idempotency keys make retries safe by default</span></li><li><Icon name="check" /><span>Signed webhooks with replay from the dashboard</span></li><li><Icon name="check" /><span>Sandbox corridors that settle in seconds</span></li></ul></div><div className="codebox rv d1"><div className="chead">{[['curl','cURL'],['js','JavaScript'],['py','Python']].map(([k,label]) => <button key={k} className={"ctab" + (code === k ? " on" : "")} data-code={k} onClick={() => setCode(k)}>{label}</button>)}<button className="copybtn" id="copycode" onClick={() => copy(CODE[code], 'Code sample copied to clipboard.')}>Copy</button></div><pre id="codepre">{CODE[code]}</pre></div></div><h2 style={{"fontSize": "34px", "margin": "96px 0 28px"}} className="rv">Core Endpoints</h2><div className="endpoints rv"><div className="ep"><span className="method post">POST</span><code>/v1/payouts</code><span>Create a payout to a bank account or card</span></div><div className="ep"><span className="method post">POST</span><code>/v1/quotes</code><span>Lock an FX and fee quote for 60 seconds</span></div><div className="ep"><span className="method">GET</span><code>/v1/balances</code><span>List stablecoin and fiat balances</span></div><div className="ep"><span className="method post">POST</span><code>/v1/conversions</code><span>Convert between stablecoins and fiat</span></div><div className="ep"><span className="method">GET</span><code>/v1/wallets</code><span>List embedded wallets and addresses</span></div><div className="ep"><span className="method post">POST</span><code>/v1/cards</code><span>Issue a virtual or physical card</span></div></div><div className="detail" style={{"marginTop": "96px", "alignItems": "start"}}><div className="rv"><span className="eyebrow">Webhooks</span><h2 style={{"fontSize": "38px", "margin": "18px 0 18px"}}>Watch Events Arrive</h2><p className="lede" style={{"marginBottom": "28px"}}>Fire sample events and see the payloads your endpoint would receive, in order, with the same signing header format as production.</p><p style={{"display": "flex", "gap": "12px", "flexWrap": "wrap"}}><button className="btn darkb" id="firehook" onClick={fireHook}>Fire Sample Payout</button><button className="btn ghost" style={{"color": "#0e8fb5", "borderColor": "rgba(14,143,181,.5)"}} id="clearhook" onClick={clearHook}>Clear Log</button></p></div><div className="log rv d1" id="hooklog" ref={logRef}>{log.length === 0 ? <span className="dim">{cleared ? '// Log cleared. Fire a sample payout to begin.' : '// Waiting for events. Fire a sample payout to begin.'}</span> : log.map((entry, i) => <React.Fragment key={i}>POST /webhooks/orbital  <span className="dim">orbital-signature: t={entry.t},v1=...</span>{"\n"}{entry.json}{"\n\n"}</React.Fragment>)}</div></div></div></section>
      <Footer />
    </>
  );
}
