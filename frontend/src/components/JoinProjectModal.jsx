import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Check, HeartHandshake, Loader2, Mail, ShieldCheck, X } from 'lucide-react';
import { apiPost } from '../lib/api.js';
import './JoinProjectModal.css';

const ROLES = ['Software developer', 'Doctor or medical advisor', 'Tester', 'Researcher', 'Investor or partner', 'Other'];
const RESEND_SECONDS = 30;

export default function JoinProjectModal({ onClose }) {
  const [phone, setPhone] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [verified, setVerified] = useState(false);
  const [token, setToken] = useState('');
  const [busy, setBusy] = useState(''); // 'send' | 'verify' | 'submit' | ''
  const [cooldown, setCooldown] = useState(0);
  const [phoneMsg, setPhoneMsg] = useState('');
  const [otpMsg, setOtpMsg] = useState('');
  const [formMsg, setFormMsg] = useState('');
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', organisation: '', role: ROLES[0], message: '', consent: false });
  const otpRef = useRef(null);
  const nameRef = useRef(null);
  const phoneRef = useRef(null);

  const phoneValid = /^[6-9]\d{9}$/.test(phone);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  /* close on Esc, lock page scroll while open */
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    phoneRef.current?.focus();
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [onClose]);

  /* resend countdown */
  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const resetVerification = () => {
    setOtpSent(false); setOtp(''); setVerified(false); setToken(''); setPhoneMsg(''); setOtpMsg(''); setCooldown(0);
    setTimeout(() => phoneRef.current?.focus(), 0);
  };

  const sendOtp = async () => {
    setPhoneMsg(''); setOtpMsg('');
    if (!phoneValid) { setPhoneMsg('Enter a valid 10-digit mobile number.'); return; }
    setBusy('send');
    try {
      const r = await apiPost('/api/otp/send', { phone });
      setOtpSent(true); setOtp(''); setCooldown(r.cooldown || RESEND_SECONDS);
      setTimeout(() => otpRef.current?.focus(), 50);
    } catch (e) {
      setPhoneMsg(e.message);
      if (e.status === 429 && e.retryAfter) { setOtpSent(true); setCooldown(e.retryAfter); }
    } finally { setBusy(''); }
  };

  const verifyOtp = async () => {
    setOtpMsg('');
    if (!/^\d{4,8}$/.test(otp)) { setOtpMsg('Enter the OTP you received.'); return; }
    setBusy('verify');
    try {
      const r = await apiPost('/api/otp/verify', { phone, otp });
      setToken(r.token); setVerified(true); setOtpSent(false);
      setTimeout(() => nameRef.current?.focus(), 50);
    } catch (e) { setOtpMsg(e.message); }
    finally { setBusy(''); }
  };

  const submit = async (e) => {
    e.preventDefault();
    setFormMsg('');
    if (!verified) { setFormMsg('Verify your mobile number first.'); return; }
    if (form.name.trim().length < 2) { setFormMsg('Enter your full name.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) { setFormMsg('Enter a valid email address.'); return; }
    if (!form.consent) { setFormMsg('Please agree to be contacted about this project.'); return; }
    setBusy('submit');
    try {
      await apiPost('/api/join', { ...form, phone, verifyToken: token });
      setDone(true);
    } catch (err) {
      setFormMsg(err.message);
      if (err.status === 401) { setVerified(false); setToken(''); setOtp(''); }
    } finally { setBusy(''); }
  };

  return createPortal(
    <div className="jp-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="jp-modal" role="dialog" aria-modal="true" aria-labelledby="jp-title">
        <button type="button" className="jp-close" aria-label="Close" onClick={onClose}><X size={20} /></button>

        {done ? (
          <div className="jp-done">
            <span className="jp-done-icon"><Check size={30} strokeWidth={3} /></span>
            <h3 id="jp-title">Thank you, {form.name.trim().split(' ')[0]}!</h3>
            <p>We've received your details. A confirmation email is on its way to <b>{form.email.trim()}</b>, and our team will get in touch soon.</p>
            <button type="button" className="btn btn-primary" onClick={onClose}>Close</button>
          </div>
        ) : (
          <>
            <div className="jp-head">
              <span className="jp-head-icon"><HeartHandshake size={22} /></span>
              <div>
                <h3 id="jp-title">Become a part of our project</h3>
                <p>Verify your mobile number, then share a few details. Our team will get in touch.</p>
              </div>
            </div>

            <form onSubmit={submit} noValidate>
              {/* ---- step 1: phone + OTP ---- */}
              <div className="jp-field">
                <label htmlFor="jp-phone">Mobile number</label>
                <div className="jp-phone-row">
                  <span className="jp-prefix">+91</span>
                  <input id="jp-phone" ref={phoneRef} type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={10}
                    placeholder="9876543210" value={phone} readOnly={verified}
                    onChange={(e) => { setPhone(e.target.value.replace(/\D/g, '').slice(0, 10)); if (otpSent) resetVerification(); setPhoneMsg(''); }} />
                  {verified ? (
                    <button type="button" className="jp-btn-ghost" onClick={resetVerification}>Change</button>
                  ) : (
                    <button type="button" className="jp-btn-verify" onClick={sendOtp} disabled={busy === 'send' || (otpSent && cooldown > 0)}>
                      {busy === 'send' ? <Loader2 size={16} className="jp-spin" /> : null}
                      {otpSent ? (cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend OTP') : 'Verify number'}
                    </button>
                  )}
                </div>
                {phoneMsg && <p className="jp-error" role="alert">{phoneMsg}</p>}
                {verified && <p className="jp-ok"><ShieldCheck size={15} /> Number verified</p>}
              </div>

              {otpSent && !verified && (
                <div className="jp-field jp-otp">
                  <label htmlFor="jp-otp">Enter the OTP sent to +91 {phone}</label>
                  <div className="jp-phone-row">
                    <input id="jp-otp" ref={otpRef} type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={6}
                      placeholder="6-digit OTP" value={otp}
                      onChange={(e) => { setOtp(e.target.value.replace(/\D/g, '').slice(0, 6)); setOtpMsg(''); }}
                      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); verifyOtp(); } }} />
                    <button type="button" className="jp-btn-verify" onClick={verifyOtp} disabled={busy === 'verify'}>
                      {busy === 'verify' ? <Loader2 size={16} className="jp-spin" /> : null} Confirm OTP
                    </button>
                  </div>
                  {otpMsg && <p className="jp-error" role="alert">{otpMsg}</p>}
                </div>
              )}

              {/* ---- step 2: details (unlocked after OTP is confirmed) ---- */}
              <fieldset className="jp-details" disabled={!verified || busy === 'submit'}>
                {!verified && <p className="jp-lock"><ShieldCheck size={15} /> Verify your mobile number to fill in the rest.</p>}
                <div className="jp-field">
                  <label htmlFor="jp-name">Full name</label>
                  <input id="jp-name" ref={nameRef} type="text" autoComplete="name" maxLength={80} placeholder="Aarav Sharma" value={form.name} onChange={set('name')} />
                </div>
                <div className="jp-field">
                  <label htmlFor="jp-email">Email address</label>
                  <input id="jp-email" type="email" autoComplete="email" maxLength={120} placeholder="name@company.com" value={form.email} onChange={set('email')} />
                </div>
                <div className="jp-field">
                  <label htmlFor="jp-org">Organisation or profession <span>(optional)</span></label>
                  <input id="jp-org" type="text" maxLength={120} placeholder="City hospital, cardiologist" value={form.organisation} onChange={set('organisation')} />
                </div>
                <div className="jp-field">
                  <label htmlFor="jp-role">How would you like to join?</label>
                  <select id="jp-role" value={form.role} onChange={set('role')}>{ROLES.map((r) => <option key={r}>{r}</option>)}</select>
                </div>
                <div className="jp-field">
                  <label htmlFor="jp-msg">Message <span>(optional)</span></label>
                  <textarea id="jp-msg" rows={3} maxLength={1000} placeholder="Tell us how you'd like to contribute" value={form.message} onChange={set('message')} />
                </div>
                <label className="jp-check">
                  <input type="checkbox" checked={form.consent} onChange={set('consent')} />
                  <span>I agree to be contacted about this project.</span>
                </label>
              </fieldset>

              {formMsg && <p className="jp-error jp-form-error" role="alert">{formMsg}</p>}
              <button type="submit" className="btn btn-primary jp-submit" disabled={!verified || busy === 'submit'}>
                {busy === 'submit' ? <><Loader2 size={17} className="jp-spin" /> Submitting…</> : <>Submit details <ArrowRight size={17} /></>}
              </button>
              <p className="jp-foot"><Mail size={15} /> You'll get a confirmation email after you submit.</p>
            </form>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}
