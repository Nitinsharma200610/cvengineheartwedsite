import { useState } from 'react';
import { ArrowRight, Download, Mail, MapPin, MessageCircle } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { APP_DOWNLOAD_URL } from '../data/siteContent.js';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const submit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`HeartMonitor website enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nName: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:info@cvengine.in?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return <>
<section id="contact" className="section contact-section section-anchor"><div className="container contact-grid">
        <div><div className="eyebrow"><span/> CONTACT CV ENGINE</div><h2>We'd love to<br/><span>hear from you.</span></h2><p className="body-large">Have a question about CVengine HeartMonitor, its features or how it can fit into your everyday routine? Send us a message.</p><div className="contact-detail"><span><Mail size={18}/></span><div><small>EMAIL</small><b>info@cvengine.in</b></div></div><div className="contact-detail"><span><MapPin size={18}/></span><div><small>WEBSITE</small><b>cvengine.in</b></div></div><div className="app-download">
          <div className="qr-box"><QRCodeSVG value={APP_DOWNLOAD_URL} size={132} level="M" fgColor="#1c2230" bgColor="#ffffff" /></div>
          <div className="app-download-text">
            <p>Scan the QR code or click here to download the app</p>
            <a className="btn btn-primary" href={APP_DOWNLOAD_URL} target="_blank" rel="noopener noreferrer"><Download size={18}/> Download App</a>
          </div>
        </div></div>
        <form className="contact-form" onSubmit={submit}><div className="form-title"><MessageCircle size={20}/><b>Send an enquiry</b></div><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your name"/></label><label>Email address<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label><label>How can we help?<textarea required rows="4" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell us what you'd like to know..."/></label><button className="btn btn-primary form-submit" type="submit">Send message <ArrowRight size={17}/></button>{sent&&<small className="form-hint">Your email app should open with your enquiry. If it doesn't, email info@cvengine.in directly.</small>}<small className="form-hint">This form opens your email application; it does not send data to a website server.</small></form>
      </div></section>
  </>;
}
