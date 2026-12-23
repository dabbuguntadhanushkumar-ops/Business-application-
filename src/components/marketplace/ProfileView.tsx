import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Download,
  Lock,
  Shield,
  Trash2,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { downloadTextFile } from '../../utils/format';
import { Modal } from '../Modal';
import { ThemeToggle } from '../ThemeToggle';

export const ProfileView: React.FC = () => {
  const {
    user,
    workspaceRole,
    setWorkspaceRole,
    settings,
    savedIds,
    visits,
    offers,
    setMarketTab,
    setPortal,
    adminAuthenticated,
    signOutUser,
    notify,
  } = useApp();

  const [deleteOpen, setDeleteOpen] = useState(false);

  const handleDownloadData = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      compliance: 'India DPDP Act 2023',
      profile: user,
      privacyShieldEnabled: settings.privacyShieldEnabled,
      shortlistedListingCount: savedIds.length,
      coordinatedVisits: visits,
      submittedOffers: offers,
    };
    downloadTextFile(
      'EstateBridge_DPDP_Personal_Data.json',
      JSON.stringify(payload, null, 2),
      'application/json'
    );
    notify('DPDP personal data export downloaded.');
  };

  const handleDeleteRequest = () => {
    setDeleteOpen(false);
    notify(
      'Account deletion request submitted to our DPDP Grievance Officer.',
      'warning'
    );
  };

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-6 py-5 md:py-8 flex flex-col gap-6">
      <header className="flex items-center justify-between border-b border-light-outline-variant/60 dark:border-dark-outline-variant pb-4">
        <h1 className="font-headline text-2xl md:text-3xl font-bold text-light-on-surface dark:text-dark-on-surface">
          Profile &amp; Roles
        </h1>
        <ThemeToggle />
      </header>

      {/* Identity Card */}
      <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-12 h-12 rounded-full bg-light-primary-container text-light-on-primary flex items-center justify-center font-headline text-xl font-bold shrink-0">
            {user.initials}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-title text-base font-bold text-light-on-surface dark:text-dark-on-surface truncate">
              {user.name}
            </span>
            <span className="font-mono text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {user.phone}
            </span>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-label font-bold text-success dark:text-emerald-400 shrink-0">
          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
          <span>Verified</span>
        </span>
      </section>

      {/* Active Workspace Mode Switcher */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-title text-base font-bold text-light-on-surface dark:text-dark-on-surface">
            Active Workspace Mode
          </h2>
          <span className="text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
            1 Account, Both Roles
          </span>
        </div>

        <div
          role="tablist"
          aria-label="Account mode"
          className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-light-surface-container dark:bg-dark-surface-container"
        >
          <button
            role="tab"
            type="button"
            aria-selected={workspaceRole === 'buyer'}
            onClick={() => setWorkspaceRole('buyer')}
            className={`py-2.5 px-4 rounded-md font-label text-sm font-bold transition-colors ${
              workspaceRole === 'buyer'
                ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-primary-container dark:text-dark-primary shadow-sm'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }`}
          >
            Buyer Mode
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={workspaceRole === 'seller'}
            onClick={() => setWorkspaceRole('seller')}
            className={`py-2.5 px-4 rounded-md font-label text-sm font-bold transition-colors ${
              workspaceRole === 'seller'
                ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-primary-container dark:text-dark-primary shadow-sm'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }`}
          >
            Seller Mode
          </button>
        </div>

        <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {workspaceRole === 'buyer'
            ? 'Showing Buyer navigation: Home, Explore, Saved, Enquiries, and Profile.'
            : 'Showing Seller navigation: Properties, Apply, Offers, Updates, and Profile.'}
        </p>
      </section>

      {/* Privacy & Compliance (DPDP) */}
      <section className="flex flex-col gap-3">
        <h2 className="font-title text-base font-bold text-light-on-surface dark:text-dark-on-surface">
          Privacy &amp; Compliance (DPDP)
        </h2>
        <div className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant overflow-hidden">
          <div className="p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Shield
                className="w-5 h-5 text-light-primary-container dark:text-dark-primary shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="font-label text-sm font-bold text-light-on-surface dark:text-dark-on-surface">
                  Brokerage Privacy Shield
                </p>
                <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Your phone is hidden from buyers &amp; sellers
                </p>
              </div>
            </div>
            <span className="font-label text-xs font-bold text-success dark:text-emerald-400">
              {settings.privacyShieldEnabled ? 'ON' : 'OFF'}
            </span>
          </div>

          <button
            type="button"
            onClick={handleDownloadData}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
          >
            <span className="flex items-center gap-3 text-sm text-light-on-surface dark:text-dark-on-surface">
              <Download className="w-5 h-5 text-light-on-surface-variant dark:text-dark-on-surface-variant" />
              <span>Download my DPDP data</span>
            </span>
            <ChevronRight className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant" />
          </button>

          <button
            type="button"
            onClick={() => setDeleteOpen(true)}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
          >
            <span className="flex items-center gap-3 text-sm text-light-error dark:text-dark-error">
              <Trash2 className="w-5 h-5" />
              <span>Request account deletion</span>
            </span>
            <ChevronRight className="w-4 h-4 text-light-error dark:text-dark-error" />
          </button>
        </div>
      </section>

      {/* Portal Access */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <button
          type="button"
          onClick={() => setPortal(adminAuthenticated ? 'admin' : 'admin-login')}
          className="p-4 rounded-xl bg-light-primary-container text-light-on-primary flex items-center justify-between hover:bg-light-primary transition-colors text-left"
        >
          <span className="flex items-center gap-2.5 text-sm font-label font-bold">
            <Lock className="w-4 h-4 text-gold" aria-hidden="true" />
            <span>Owner &amp; Staff Control Panel</span>
          </span>
          <ChevronRight className="w-4 h-4 text-gold" />
        </button>

        <button
          type="button"
          onClick={() => {
            signOutUser();
            setMarketTab('signin');
          }}
          className="p-4 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-sm font-label font-bold text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors text-left"
        >
          Open Mobile Sign-In &amp; DPDP Consent
        </button>
      </section>

      <Modal
        open={deleteOpen}
        title="Request Account Deletion"
        subtitle="India DPDP Act 2023 Right to Erasure"
        onClose={() => setDeleteOpen(false)}
      >
        <div className="flex flex-col gap-4">
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Submitting this request notifies our Grievance Officer. Immutable payment receipts and statutory brokerage audit records are retained strictly as required by Indian law.
          </p>
          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setDeleteOpen(false)}
              className="px-4 py-2 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant text-sm font-label font-semibold"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDeleteRequest}
              className="px-4 py-2 rounded-lg bg-light-error text-light-on-error text-sm font-label font-bold"
            >
              Submit Deletion Request
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
