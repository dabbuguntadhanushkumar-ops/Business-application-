import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ThemeToggle } from '../ThemeToggle';

export const AdminSettingsView: React.FC = () => {
  const { settings, updateSettings } = useApp();

  const [commissionPct, setCommissionPct] = useState(settings.commissionPct);
  const [defaultTokenAmount, setDefaultTokenAmount] = useState(
    settings.defaultTokenAmount
  );
  const [privacyShieldEnabled, setPrivacyShieldEnabled] = useState(
    settings.privacyShieldEnabled
  );
  const [requireOwnerApprovalForOffers, setRequireOwnerApprovalForOffers] =
    useState(settings.requireOwnerApprovalForOffers);
  const [dpdpRetentionDays, setDpdpRetentionDays] = useState(
    settings.dpdpRetentionDays
  );

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      commissionPct: Number(commissionPct),
      defaultTokenAmount: Number(defaultTokenAmount),
      privacyShieldEnabled,
      requireOwnerApprovalForOffers,
      dpdpRetentionDays: Number(dpdpRetentionDays),
    });
  };

  return (
    <div className="flex flex-col">
      <header className="px-4 md:px-8 py-4 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl font-bold">Brokerage Settings</h1>
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            No-code defaults for commissions, token deposits, and DPDP privacy guardrails.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <main className="p-4 md:p-8 max-w-3xl w-full">
        <form
          onSubmit={handleSave}
          className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-label font-bold">
                Default Commission (%)
              </span>
              <input
                type="number"
                step="0.1"
                min="0.5"
                max="5"
                value={commissionPct}
                onChange={(e) => setCommissionPct(Number(e.target.value))}
                className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2.5 font-mono text-sm tabular-nums"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-label font-bold">
                Token Amount (INR)
              </span>
              <input
                type="number"
                step="25000"
                min="25000"
                value={defaultTokenAmount}
                onChange={(e) => setDefaultTokenAmount(Number(e.target.value))}
                className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2.5 font-mono text-sm tabular-nums"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-label font-bold">
              DPDP Data Retention Period (Days)
            </span>
            <input
              type="number"
              min="90"
              max="3650"
              value={dpdpRetentionDays}
              onChange={(e) => setDpdpRetentionDays(Number(e.target.value))}
              className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2.5 font-mono text-sm tabular-nums max-w-xs"
            />
          </label>

          <div className="divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant border-t border-light-outline-variant/60 dark:border-dark-outline-variant">
            <label className="py-3.5 flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-sm font-label font-bold">
                  Brokerage Privacy Shield
                </p>
                <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Mask buyer and seller phone numbers across all listings and offers.
                </p>
              </div>
              <input
                type="checkbox"
                checked={privacyShieldEnabled}
                onChange={(e) => setPrivacyShieldEnabled(e.target.checked)}
                className="rounded border-light-outline-variant text-light-primary-container focus:ring-gold"
              />
            </label>

            <label className="py-3.5 flex items-center justify-between gap-4 cursor-pointer">
              <div>
                <p className="text-sm font-label font-bold">
                  Owner Approval Before Forwarding Offers
                </p>
                <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Queue new buyer offers on Owner Dashboard prior to seller release.
                </p>
              </div>
              <input
                type="checkbox"
                checked={requireOwnerApprovalForOffers}
                onChange={(e) =>
                  setRequireOwnerApprovalForOffers(e.target.checked)
                }
                className="rounded border-light-outline-variant text-light-primary-container focus:ring-gold"
              />
            </label>
          </div>

          <button
            type="submit"
            className="self-start px-6 py-2.5 rounded-lg bg-light-primary-container hover:bg-light-primary text-light-on-primary font-label text-sm font-bold transition-colors"
          >
            Save Settings
          </button>
        </form>
      </main>
    </div>
  );
};
