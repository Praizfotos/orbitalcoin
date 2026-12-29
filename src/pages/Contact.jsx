import React, { useState } from 'react';
import { Footer, useToast } from '../components/shared.jsx';

export default function Contact() {
  const [bad, setBad] = useState({});
  const [notice, setNotice] = useState(null);
  const toast = useToast();
  function submit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const v = (id) => form.elements[id].value;
    const checks = [
      ['cname', v('cname').trim().length > 1],
      ['cemail', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('cemail'))],
      ['ccompany', v('ccompany').trim().length > 1],
      ['cvol', !!v('cvol')],
      ['cmsg', v('cmsg').trim().length >= 20]
    ];
    const nextBad = {};
    let first = null;
    checks.forEach(([id, good]) => { nextBad[id] = !good; if (!good && !first) first = id; });
    setBad(nextBad);
    if (first) { form.elements[first].focus(); toast('A few fields need attention before sending.'); return; }
    setNotice({ name: v('cname').trim().split(' ')[0], company: v('ccompany').trim() });
    form.reset();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toast('Validated.', 'Your message passed every check.');
  }
  return (
    <>
      <section className="pagehero dark"><div className="wrap"><span className="eyebrow">Contact</span><h1>Tell us your <span className="pix">corridors</span></h1><p>Tell us about your corridors and volumes. We reply within one business day with pricing for your exact routes.</p></div></section><section className="cream"><div className="wrap pad"><div className="formcard rv">{notice ? <div className="notice show" id="cnotice"><b>Message received, {notice.name}.</b> In a live product this would route to our sales team with corridor pricing for {notice.company}. In this concept demo nothing was sent.</div> : <div className="notice" id="cnotice"></div>}<form id="cform" noValidate onSubmit={submit}><div className="fgrid"><div className={"field" + (bad.cname ? " bad" : "")}><label className="fl" htmlFor="cname">Full name</label><input type="text" id="cname" name="cname" autoComplete="name" placeholder="Amara Osei" /><p className="err">Please enter your name.</p></div><div className={"field" + (bad.cemail ? " bad" : "")}><label className="fl" htmlFor="cemail">Work email</label><input type="email" id="cemail" name="cemail" autoComplete="email" placeholder="amara@company.com" /><p className="err">Enter a valid email address.</p></div><div className={"field" + (bad.ccompany ? " bad" : "")}><label className="fl" htmlFor="ccompany">Company</label><input type="text" id="ccompany" name="ccompany" placeholder="Company Ltd" /><p className="err">Please enter your company.</p></div><div className={"field" + (bad.cvol ? " bad" : "")}><label className="fl" htmlFor="cvol">Monthly volume</label><select id="cvol" name="cvol"><option value="">Select a range</option><option>Under $50k</option><option>$50k to $500k</option><option>$500k to $5M</option><option>Over $5M</option></select><p className="err">Select your monthly volume.</p></div><div className={"field full" + (bad.cmsg ? " bad" : "")}><label className="fl" htmlFor="cmsg">What are you building?</label><textarea id="cmsg" name="cmsg" rows="5" placeholder="We pay 4,000 sellers across Nigeria, Brazil and India every week..."></textarea><p className="err">Tell us a little more, at least 20 characters.</p></div></div><button className="btn" type="submit" style={{"marginTop": "28px", "width": "100%", "justifyContent": "center"}}>Send Message</button><p className="lede" style={{"fontSize": "13px", "marginTop": "18px", "textAlign": "center"}}>Concept demo form. Your message is validated in the browser and not sent anywhere.</p></form></div></div></section>
      <Footer />
    </>
  );
}
