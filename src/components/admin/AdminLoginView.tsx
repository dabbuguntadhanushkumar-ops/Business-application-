import React, { useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Mail,
  ShieldCheck,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ThemeToggle } from '../ThemeToggle';

export const AdminLoginView: React.FC = () => {
  const { loginAdmin, setPortal, notify } = useApp();

  const [email, setEmail] = useState('owner@estatebridge.in');
  const [password, setPassword] = useState('••••••••••••');
  const [show2fa, setShow2fa] = useState(false);
  const [totp, setTotp] = useState('739204');

  const handleVerify = () => {
    if (totp.replace(/\D/g, '').length !== 6) {
      notify('Enter a valid 6-digit authenticator code.', 'warning');
      return;
    }
    loginAdmin();
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background">
      {/* Left Authority Panel */}
      <aside className="lg:col-span-5 bg-light-primary-container text-light-on-primary p-8 lg:p-12 flex flex-col justify-between gap-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-gold flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5 text-light-primary" aria-hidden="true" />
            </div>
            <span className="font-headline text-xl font-bold text-light-on-primary">
              EstateBridge Control
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPortal('marketplace')}
            className="inline-flex items-center gap-1 text-xs font-label text-light-on-primary-container hover:text-light-on-primary"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Marketplace</span>
          </button>
        </div>

        <div className="flex flex-col gap-4 max-w-md">
          <span className="inline-flex items-center gap-1.5 text-xs font-label font-bold text-gold">
            <ShieldAlert className="w-4 h-4" aria-hidden="true" />
            <span>2FA Enforced (AAL2)</span>
          </span>
          <h1 className="font-headline text-3xl lg:text-[40px] lg:leading-[48px] font-bold text-light-on-primary text-balance">
            Brokerage Operations &amp; Approval Console
          </h1>
          <p className="text-sm lg:text-base text-light-on-primary-container leading-relaxed">
            Verify seller title deeds, manage staff permissions, coordinate buyer visits, and audit every transaction from one secure console.
          </p>
        </div>

        <div className="flex items-center gap-2 text-light-on-primary-container text-xs font-label">
          <ShieldCheck className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
          <span>Row-Level Security &amp; Immutable Audit Active</span>
        </div>
      </aside>

      {/* Right Sign-In Card */}
      <main className="lg:col-span-7 flex flex-col items-center justify-center p-6 lg:p-12 relative">
        <div className="absolute top-6 right-6">
          <ThemeToggle />
        </div>

        <div className="w-full max-w-md rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-2xl font-bold text-light-on-surface dark:text-dark-on-surface">
              Owner &amp; Staff Sign In
            </h2>
            <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Two-factor authentication is mandatory for all administrative access.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setShow2fa(true);
            }}
            className="flex flex-col gap-4"
          >
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-label font-bold">Work email</span>
              <div className="relative flex items-center">
                <Mail
                  className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container pl-10 pr-4 py-2.5 text-sm"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-label font-bold">Password</span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-4 py-2.5 text-sm"
              />
            </label>

            {!show2fa && (
              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-light-primary-container hover:bg-light-primary text-light-on-primary font-label text-sm font-bold transition-colors"
              >
                Continue to 2FA
              </button>
            )}
          </form>

          {show2fa && (
            <div className="flex flex-col gap-4 pt-5 border-t border-light-outline-variant/70 dark:border-dark-outline-variant">
              <div className="flex items-center justify-between">
                <span className="font-title text-sm font-bold">
                  Authenticator Code (TOTP)
                </span>
                <span className="text-xs font-label font-bold text-success dark:text-emerald-400">
                  Required
                </span>
              </div>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                aria-label="6-digit TOTP authenticator code"
                value={totp}
                onChange={(e) => setTotp(e.target.value.replace(/\D/g, ''))}
                className="w-full text-center tracking-[0.4em] rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container py-3 font-mono text-2xl tabular-nums"
              />
              <button
                type="button"
                onClick={handleVerify}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-lg bg-light-primary-container hover:bg-light-primary text-light-on-primary font-label text-sm font-bold transition-colors"
              >
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Verify 2FA &amp; Enter Console</span>
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
