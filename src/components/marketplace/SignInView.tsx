import React, { useState } from 'react';
import { Building2, Lock, ShieldCheck, UserCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ThemeToggle } from '../ThemeToggle';

export const SignInView: React.FC = () => {
  const { signInUser, setPortal, setMarketTab, adminAuthenticated, notify } =
    useApp();

  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('9845021904');
  const [dpdpConsent, setDpdpConsent] = useState(true);
  const [otp, setOtp] = useState(['4', '8', '2', '9', '1', '5']);

  const handleSendOtp = () => {
    if (!dpdpConsent) {
      notify('Please accept India DPDP Act consent to continue.', 'warning');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      notify('Enter a valid 10-digit Indian mobile number.', 'warning');
      return;
    }
    setStep('otp');
  };

  const handleOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background px-4 md:px-6 py-6">
      <header className="max-w-md md:max-w-5xl w-full mx-auto flex items-center justify-between">
        <button
          type="button"
          onClick={() => setMarketTab('home')}
          className="flex items-center gap-2.5"
        >
          <div className="w-9 h-9 rounded bg-light-primary-container flex items-center justify-center">
            <Building2 className="w-5 h-5 text-gold" aria-hidden="true" />
          </div>
          <span className="font-headline text-xl font-bold text-light-on-surface dark:text-dark-on-surface">
            EstateBridge
          </span>
        </button>
        <ThemeToggle />
      </header>

      <main className="max-w-md w-full mx-auto my-auto py-8 flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-label font-bold text-light-secondary dark:text-gold">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Verified Brokerage</span>
          </span>
          <h1 className="font-headline text-3xl font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
            Buy or sell property with complete privacy
          </h1>
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            One account lets you browse verified listings or apply to sell. We coordinate every visit and offer—your contact details are never exposed.
          </p>
        </div>

        {step === 'phone' ? (
          <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-label font-bold">Mobile number</span>
              <div className="relative flex items-center">
                <span className="font-mono text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3 pointer-events-none">
                  +91
                </span>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  placeholder="98450 21904"
                  className="w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container pl-12 pr-4 py-2.5 font-mono text-sm tabular-nums"
                />
              </div>
              <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                We will send a 6-digit verification code via SMS
              </span>
            </label>

            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={dpdpConsent}
                onChange={(e) => setDpdpConsent(e.target.checked)}
                className="mt-0.5 rounded border-light-outline-variant text-light-primary-container focus:ring-gold"
              />
              <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
                I consent to EstateBridge processing my phone and property data under India&apos;s DPDP Act, and accept the Terms &amp; Privacy Policy.
              </span>
            </label>

            <button
              type="button"
              onClick={handleSendOtp}
              className="w-full py-3 rounded-lg bg-light-primary-container hover:bg-light-primary text-light-on-primary font-label text-sm font-bold transition-colors"
            >
              Send OTP
            </button>

            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-light-outline-variant/60 dark:bg-dark-outline-variant" />
              <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                or
              </span>
              <div className="h-px flex-1 bg-light-outline-variant/60 dark:bg-dark-outline-variant" />
            </div>

            <button
              type="button"
              onClick={() => signInUser(phone)}
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-primary-container dark:text-dark-primary font-label text-sm font-bold hover:bg-light-surface-container-low transition-colors"
            >
              <UserCircle2 className="w-4 h-4" />
              <span>Continue with Google</span>
            </button>

            <button
              type="button"
              onClick={() => setPortal(adminAuthenticated ? 'admin' : 'admin-login')}
              className="text-xs font-label font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary-container dark:hover:text-gold text-center pt-1"
            >
              Owner or Staff? Open 2FA Control Panel
            </button>
          </section>
        ) : (
          <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-lg font-bold">Enter 6-digit OTP</h2>
              <button
                type="button"
                onClick={() => setStep('phone')}
                className="text-xs font-label font-bold text-light-primary-container dark:text-dark-primary underline"
              >
                Change
              </button>
            </div>
            <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Sent to <span className="font-mono font-semibold text-light-on-surface dark:text-dark-on-surface">+91 {phone}</span>
            </p>
            <div className="grid grid-cols-6 gap-2">
              {otp.map((val, idx) => (
                <input
                  key={idx}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  aria-label={`OTP digit ${idx + 1}`}
                  value={val}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  className="text-center rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container py-3 font-mono text-lg font-bold tabular-nums"
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => signInUser(phone)}
              className="w-full py-3 rounded-lg bg-light-primary-container hover:bg-light-primary text-light-on-primary font-label text-sm font-bold transition-colors"
            >
              Verify &amp; Sign In
            </button>
          </section>
        )}
      </main>

      <footer className="flex items-center justify-center gap-1.5 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
        <Lock className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
        <span>Encrypted &amp; DPDP Act 2023 Compliant</span>
      </footer>
    </div>
  );
};
