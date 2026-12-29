import React, { useEffect, useRef, useState } from 'react';
import { Footer, useCopy, useToast } from '../components/shared.jsx';
import { CORRIDORS, USDVAL, SYM, INITIAL_BALANCES, INITIAL_ACTIVITY, fmt } from '../data.js';

export default function Console() {
  const [tab, setTab] = useState('send');
  const [bal, setBal] = useState(INITIAL_BALANCES);
  const [activity, setActivity] = useState(INITIAL_ACTIVITY);
  const [sname, setSname] = useState('Amara Osei');
  const [sasset, setSasset] = useState('USDC');
  const [scorr, setScorr] = useState('NGN');
  const [samt, setSamt] = useState('1250');
  const [sendBad, setSendBad] = useState({});
  const [sending, setSending] = useState(false);
  const [timeline, setTimeline] = useState(false);
  const [steps, setSteps] = useState([]);
  const [cfrom, setCfrom] = useState('USDC');
  const [cto, setCto] = useState('EURC');
  const [camt, setCamt] = useState('5000');
  const [convBad, setConvBad] = useState(false);
  const [secret, setSecret] = useState('orb_secret_test_51H7exampleSecretForDemoOnly');
  const [keyShown, setKeyShown] = useState(false);
  const timers = useRef([]);
  const toast = useToast();
  const copy = useCopy();
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const sendCorr = CORRIDORS[scorr];
  const sendAmt = parseFloat(samt) || 0;
  const sendFee = sendAmt * sendCorr.fee;
  const sendRecv = (sendAmt - sendFee) * USDVAL[sasset] * sendCorr.rate;
  const convAmt = parseFloat(camt) || 0;
  const convOut = convAmt * USDVAL[cfrom] / USDVAL[cto] * 0.999;
  const totalUSD = Object.keys(bal).reduce((sum, k) => sum + bal[k] * USDVAL[k], 0);

  function submitSend(e) {
    e.preventDefault();
    if (sending) return;
    const name = sname.trim();
    const badAmt = !(sendAmt > 0) || sendAmt + sendFee > bal[sasset];
    setSendBad({ name: !name, amt: badAmt });
    if (!name || badAmt) { toast('Check the highlighted fields and try again.'); return; }
    const q = { asset: sasset, corr: sendCorr, amt: sendAmt, fee: sendFee, recv: sendRecv };
    setSending(true);
    setTimeline(true);
    setSteps([]);
    [0, 1, 2, 3].forEach((i) => {
      timers.current.push(setTimeout(() => setSteps((prev) => { const next = [...prev]; next[i] = 'act'; return next; }), i * 750));
      timers.current.push(setTimeout(() => setSteps((prev) => { const next = [...prev]; next[i] = 'done'; return next; }), i * 750 + 700));
    });
    timers.current.push(setTimeout(() => {
      setBal((prev) => ({ ...prev, [q.asset]: prev[q.asset] - (q.amt + q.fee) }));
      setActivity((prev) => [{ t: 'Payout to ' + name, s: q.corr.label, amt: '-' + q.corr.sym + fmt(q.recv), st: 'Settled' }, ...prev]);
      setSending(false);
      toast('Settled.', q.corr.sym + fmt(q.recv) + ' delivered to ' + name + '. Balance updated.');
    }, 4 * 750 + 350));
  }

  function submitConvert(e) {
    e.preventDefault();
    const bad = !(convAmt > 0) || convAmt > bal[cfrom] || cfrom === cto;
    setConvBad(bad);
    if (bad) { toast('Pick two different assets and an amount within your balance.'); return; }
    const out = convOut;
    setBal((prev) => ({ ...prev, [cfrom]: prev[cfrom] - convAmt, [cto]: prev[cto] + out }));
    setActivity((prev) => [{ t: 'Conversion ' + cfrom + ' to ' + cto, s: 'Treasury rebalance', amt: '+' + SYM[cto] + fmt(out), st: 'Settled' }, ...prev]);
    toast('Converted.', SYM[cto] + fmt(out) + ' ' + cto + ' added to your balance.');
  }

  function toggleKey() {
    const next = !keyShown;
    setKeyShown(next);
    if (next) copy(secret, 'Secret key revealed and copied.');
  }
  function rollKey() {
    setSecret('orb_secret_test_' + Math.random().toString(36).slice(2, 14));
    setKeyShown(true);
    toast('Key rolled.', 'The old secret stops working immediately.');
  }

  return (
    <>
      <section className="appwrap"><div className="wrap"><div className="apphead"><div><span className="eyebrow">Demo console</span><h1 style={{"marginTop": "14px"}}>Good evening, Amara</h1><p className="lede" style={{"marginTop": "10px"}}>Send a payment, convert balances and watch the ledger reconcile.</p></div><span className="demo-tag">Concept demo &middot; Sample data &middot; No real money</span></div><div className="balances" id="balances">{Object.keys(bal).map((k) => <div className="bal" key={k}><small>{k} Balance</small><b>{SYM[k]}{fmt(bal[k])}</b><span>Approx ${fmt(bal[k] * USDVAL[k], 0)} USD</span></div>)}</div><div className="apptabs">{[['send','Send Payment'],['convert','Convert'],['wallets','Wallets'],['keys','API Keys'],['settings','Settings']].map(([k,label]) => <button key={k} className={"tab" + (tab === k ? " on" : "")} data-atab={k} onClick={() => setTab(k)}>{label}</button>)}</div><div className="appgrid"><div><div className="card apanel" id="panel-send" style={{ display: tab === "send" ? "block" : "none" }}><h2>Send Payment</h2><p className="hint">Fee and FX update live as you type. Confirming deducts the amount plus fee from the selected balance.</p><form id="sendform" noValidate onSubmit={submitSend}><div className="fgrid"><div className={"field" + (sendBad.name ? " bad" : "")}><label className="fl" htmlFor="sname">Recipient name</label><input type="text" id="sname" placeholder="Amara Osei" value={sname} onChange={(e) => setSname(e.target.value)} /><p className="err">Enter the recipient name.</p></div><div className="field"><label className="fl" htmlFor="sasset">Pay from</label><select id="sasset" value={sasset} onChange={(e) => setSasset(e.target.value)}><option value="USDC">USDC</option><option value="USDT">USDT</option><option value="EURC">EURC</option><option value="GBP">GBP</option></select></div><div className="field"><label className="fl" htmlFor="scorr">Corridor</label><select id="scorr" value={scorr} onChange={(e) => setScorr(e.target.value)}><option value="NGN">Nigeria, NGN bank</option><option value="EUR">Eurozone, SEPA</option><option value="GBP">United Kingdom, Faster Payments</option><option value="BRL">Brazil, PIX</option><option value="INR">India, UPI</option><option value="USD">United States, FedNow</option></select></div><div className={"field" + (sendBad.amt ? " bad" : "")}><label className="fl" htmlFor="samt">Amount</label><input type="number" id="samt" min="1" step="any" value={samt} onChange={(e) => setSamt(e.target.value)} /><p className="err" id="samterr">Enter an amount within your balance.</p></div></div><div className="quote" id="squote">Recipient receives <b>{sendCorr.sym}{fmt(sendRecv)}</b> {sendCorr.cur}<br />Fee <b>{SYM[sasset]}{fmt(sendFee)}</b> ({(sendCorr.fee * 100).toFixed(2)}%) &middot; Rate 1 USD = {fmt(sendCorr.rate, sendCorr.rate < 2 ? 3 : 2)} {sendCorr.cur}<br />Total deducted <b>{SYM[sasset]}{fmt(sendAmt + sendFee)}</b> from {sasset} balance ({SYM[sasset]}{fmt(bal[sasset])} available)</div><div className={"timeline" + (timeline ? " show" : "")} id="stl">{['Payment created and screened','Stablecoin leg confirmed on chain','Converted and paid out locally','Settled and reconciled'].map((label, i) => <div key={label} className={"tl" + (steps[i] === 'act' ? " act" : steps[i] === 'done' ? " done" : "")} data-step={i}><span className="pt">{steps[i] === 'done' ? "✓" : i + 1}</span>{label}</div>)}</div><button className="btn" type="submit" id="sendbtn" disabled={sending} style={{"width": "100%", "justifyContent": "center"}}>{sending ? "Sending..." : "Review And Send"}</button></form></div><div className="card apanel" id="panel-convert" style={{ display: tab === "convert" ? "block" : "none" }}><h2>Convert</h2><p className="hint">Move between stablecoins and fiat at sample rates. Both balances update instantly.</p><form id="convform" noValidate onSubmit={submitConvert}><div className="fgrid"><div className="field"><label className="fl" htmlFor="cfrom">From</label><select id="cfrom" value={cfrom} onChange={(e) => setCfrom(e.target.value)}><option value="USDC">USDC</option><option value="USDT">USDT</option><option value="EURC">EURC</option><option value="GBP">GBP</option></select></div><div className="field"><label className="fl" htmlFor="cto">To</label><select id="cto" value={cto} onChange={(e) => setCto(e.target.value)}><option value="USDC">USDC</option><option value="USDT">USDT</option><option value="EURC">EURC</option><option value="GBP">GBP</option></select></div><div className={"field full" + (convBad ? " bad" : "")}><label className="fl" htmlFor="camt">Amount</label><input type="number" id="camt" min="1" step="any" value={camt} onChange={(e) => setCamt(e.target.value)} /><p className="err" id="camterr">Enter an amount within your balance, and pick two different assets.</p></div></div><div className="quote" id="cquote">You receive <b>{SYM[cto]}{fmt(convOut)}</b> {cto}<br />Rate 1 {cfrom} = {fmt(USDVAL[cfrom] / USDVAL[cto], 4)} {cto} &middot; includes 0.10% conversion fee</div><button className="btn" type="submit" style={{"width": "100%", "justifyContent": "center"}}>Convert Now</button></form></div><div className="card apanel" id="panel-wallets" style={{ display: tab === "wallets" ? "block" : "none" }}><h2>Embedded Wallets</h2><p className="hint">Customer wallets issued under your platform account.</p><div className="act-row"><div><b>Wallet usr_8812</b><small>Deposit address 0x7f3a...9c21</small></div><div className="amt">$2,410.18</div></div><div className="act-row"><div><b>Wallet usr_8813</b><small>Deposit address 0x7f3a...9c21</small></div><div className="amt">$940.00</div></div><div className="act-row"><div><b>Wallet usr_8814</b><small>Deposit address 0x7f3a...9c21</small></div><div className="amt">€1,205.66</div></div><div className="act-row"><div><b>Wallet usr_8815</b><small>Deposit address 0x7f3a...9c21</small></div><div className="amt">$318.42</div></div><button className="smallbtn" id="newwallet" onClick={() => toast('Wallet created.', 'Deposit addresses are ready in the sandbox.')} style={{"marginTop": "22px"}}>Create Wallet</button></div><div className="card apanel" id="panel-keys" style={{ display: tab === "keys" ? "block" : "none" }}><h2>API Keys</h2><p className="hint">Sandbox keys for the demo environment. Reveal, copy or roll the secret.</p><label className="fl">Publishable key</label><div className="keyrow" style={{"marginBottom": "22px"}}><code>orb_pub_test_51H7exampleKeyForDemoOnly</code><button className="smallbtn light" data-copy="orb_pub_test_51H7exampleKeyForDemoOnly" onClick={() => copy('orb_pub_test_51H7exampleKeyForDemoOnly', 'Publishable key copied to clipboard.')}>Copy</button></div><label className="fl">Secret key</label><div className="keyrow"><code id="secretkey">{keyShown ? secret : "orb_secret_test_" + "•".repeat(16)}</code><button className="smallbtn light" id="revealkey" onClick={toggleKey}>{keyShown ? "Hide" : "Reveal"}</button><button className="smallbtn" id="rollkey" onClick={rollKey}>Roll Key</button></div></div><div className="card apanel" id="panel-settings" style={{ display: tab === "settings" ? "block" : "none" }}><h2>Settings</h2><p className="hint">Controls apply to this demo session immediately.</p><div className="act-row"><div><b>Auto-convert receipts</b><small>Convert incoming stablecoins to USD on arrival</small></div><label className="toggle"><input type="checkbox" className="settoggle" data-name="Auto-convert receipts" defaultChecked={true} onChange={(e) => toast("Auto-convert receipts", "turned " + (e.target.checked ? "on" : "off") + ".")} /><i></i></label></div><div className="act-row"><div><b>Payout approvals</b><small>Require a second approver above $10,000</small></div><label className="toggle"><input type="checkbox" className="settoggle" data-name="Payout approvals" defaultChecked={true} onChange={(e) => toast("Payout approvals", "turned " + (e.target.checked ? "on" : "off") + ".")} /><i></i></label></div><div className="act-row"><div><b>Webhook retries</b><small>Retry failed deliveries for up to 72 hours</small></div><label className="toggle"><input type="checkbox" className="settoggle" data-name="Webhook retries" defaultChecked={false} onChange={(e) => toast("Webhook retries", "turned " + (e.target.checked ? "on" : "off") + ".")} /><i></i></label></div><div className="act-row"><div><b>Weekly treasury report</b><small>Email a reconciliation summary every Monday</small></div><label className="toggle"><input type="checkbox" className="settoggle" data-name="Weekly treasury report" defaultChecked={true} onChange={(e) => toast("Weekly treasury report", "turned " + (e.target.checked ? "on" : "off") + ".")} /><i></i></label></div></div></div><div><div className="card"><h2>Activity</h2><p className="hint">Latest movements across every balance.</p><div id="activity">{activity.map((a, i) => <div className="act-row" key={a.t + i}><div><b>{a.t}</b><small>{a.s}</small></div><div><div className="amt">{a.amt}</div><span className={"pillst" + (a.st === "Settled" ? "" : " wait")}>{a.st}</span></div></div>)}</div></div><div className="card" style={{"background": "var(--ink)", "color": "#fff", "borderColor": "var(--ink)"}}><h2 style={{"color": "#fff"}}>Total Treasury</h2><p className="hint" style={{"color": "rgba(255,255,255,.6)"}}>All balances converted at sample rates.</p><div style={{"fontFamily": "var(--disp)", "fontSize": "46px"}} id="totalusd">${fmt(totalUSD, 0)}</div><p style={{"color": "var(--cyan)", "fontFamily": "var(--mono)", "fontSize": "11px", "letterSpacing": ".22em", "marginTop": "12px"}}>RECONCILED &middot; LEDGER IN SYNC</p></div></div></div></div></section>
      <Footer />
    </>
  );
}
