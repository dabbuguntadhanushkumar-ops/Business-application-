import React, { useState } from 'react';
import {
  CheckCircle2,
  Lock,
  MapPin,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatInrCompact, formatInrExact } from '../../utils/format';

export const SellerApplyView: React.FC = () => {
  const {
    marketTab,
    applications,
    offers,
    auditLogs,
    user,
    settings,
    submitSellerApplication,
    setMarketTab,
    setPortal,
    adminAuthenticated,
  } = useApp();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [propertyType, setPropertyType] = useState('Residential Plot');
  const [title, setTitle] = useState('2,400 sq ft Corner Plot, Sarjapur');
  const [city, setCity] = useState('Bengaluru');
  const [locality, setLocality] = useState('Sarjapur Road');
  const [areaValue, setAreaValue] = useState(2400);
  const [areaUnit, setAreaUnit] = useState('sq ft');
  const [expectedPrice, setExpectedPrice] = useState('14500000');
  const [negotiable, setNegotiable] = useState(true);
  const [facing, setFacing] = useState('East');
  const [roadWidthFt, setRoadWidthFt] = useState(40);
  const [exactPin, setExactPin] = useState('Plot 42, Sarjapur Road (Hidden until visit)');
  const [docs, setDocs] = useState({
    saleDeed: true,
    ec15Yr: true,
    taxPlan: false,
    ownerId: true,
  });
  const [agreed, setAgreed] = useState(true);

  if (marketTab === 'seller-properties') {
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-5 md:py-8 flex flex-col gap-5">
        <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant/60 dark:border-dark-outline-variant pb-4">
          <div>
            <h1 className="font-headline text-2xl md:text-3xl font-bold">
              My Properties
            </h1>
            <p className="text-xs md:text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Seller applications and Owner verification status
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMarketTab('seller-apply')}
            className="px-4 py-2 rounded-lg bg-light-primary-container text-light-on-primary text-xs font-label font-bold"
          >
            New Application
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {applications.map((app) => (
            <article
              key={app.id}
              className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  #{app.id} · {app.submittedAt}
                </span>
                <span
                  className={`text-xs font-label font-bold ${
                    app.status === 'Approved'
                      ? 'text-success dark:text-emerald-400'
                      : app.status === 'Rejected'
                      ? 'text-light-error dark:text-dark-error'
                      : 'text-warning dark:text-amber-400'
                  }`}
                >
                  {app.status}
                </span>
              </div>
              <h2 className="font-title text-lg font-bold">{app.title}</h2>
              <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {app.areaValue.toLocaleString('en-IN')} {app.areaUnit} · Expected {formatInrCompact(app.expectedPrice)} · {app.commissionPct.toFixed(1)}% Commission
              </p>
            </article>
          ))}
        </div>
      </div>
    );
  }

  if (marketTab === 'seller-offers') {
    const sellerOffers = offers.filter(
      (o) =>
        o.status === 'Forwarded to Seller' ||
        o.status === 'Accepted' ||
        o.status === 'Token Paid'
    );
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-5 md:py-8 flex flex-col gap-5">
        <header className="border-b border-light-outline-variant/60 dark:border-dark-outline-variant pb-4">
          <h1 className="font-headline text-2xl md:text-3xl font-bold">
            Offers Received
          </h1>
          <p className="text-xs md:text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Only Owner-screened offers appear here; buyer contact stays private.
          </p>
        </header>
        <div className="flex flex-col gap-4">
          {sellerOffers.map((offer) => (
            <article
              key={offer.id}
              className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-5 flex items-center justify-between gap-4"
            >
              <div>
                <p className="font-title text-base font-bold">{offer.propertyTitle}</p>
                <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Screened Buyer ({offer.screenedBy}) · {offer.createdAt}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-mono text-lg font-bold text-light-primary-container dark:text-dark-primary tabular-nums">
                  {formatInrExact(offer.amount)}
                </p>
                <p className="text-xs font-label font-semibold text-success dark:text-emerald-400">
                  {offer.status}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  if (marketTab === 'seller-updates') {
    return (
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-5 md:py-8 flex flex-col gap-5">
        <header className="border-b border-light-outline-variant/60 dark:border-dark-outline-variant pb-4">
          <h1 className="font-headline text-2xl md:text-3xl font-bold">
            Seller Updates
          </h1>
          <p className="text-xs md:text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Verification milestones and offer forwarding notices
          </p>
        </header>
        <div className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant">
          {auditLogs.slice(0, 6).map((log) => (
            <div
              key={log.id}
              className="p-4 flex flex-wrap items-center justify-between gap-2 text-sm"
            >
              <span>
                <strong>{log.actor}</strong> {log.action}{' '}
                {log.reference && <span className="font-mono text-xs">{log.reference}</span>}
              </span>
              <span className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {log.timestamp}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const handleSubmit = () => {
    if (!agreed) return;
    const numericPrice = Number(expectedPrice.replace(/[^\d]/g, '')) || 14500000;
    submitSellerApplication({
      title: title.trim() || `${areaValue.toLocaleString('en-IN')} ${areaUnit} ${propertyType}`,
      propertyType,
      city,
      locality,
      sellerName: user.name,
      sellerPhone: user.phone,
      areaValue: Number(areaValue) || 2400,
      areaUnit,
      expectedPrice: numericPrice,
      negotiable,
      facing,
      roadWidthFt: Number(roadWidthFt) || 40,
      exactPin,
      commissionPct: settings.commissionPct,
      docs,
    });
    setMarketTab('seller-properties');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-6 py-5 md:py-8 flex flex-col gap-5">
      <header className="flex items-center justify-between gap-4 border-b border-light-outline-variant/60 dark:border-dark-outline-variant pb-4">
        <div>
          <h1 className="font-headline text-2xl md:text-3xl font-bold text-light-on-surface dark:text-dark-on-surface">
            List Property
          </h1>
          <p className="text-xs md:text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Published only after Owner verification
          </p>
        </div>
        <button
          type="button"
          onClick={() => setPortal(adminAuthenticated ? 'admin' : 'admin-login')}
          className="hidden sm:inline-flex items-center gap-1.5 text-xs font-label font-semibold text-light-primary-container dark:text-dark-primary hover:underline"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Review in Admin</span>
        </button>
      </header>

      {/* 3-Step Interactive Stepper */}
      <div
        role="tablist"
        aria-label="Application steps"
        className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-light-surface-container dark:bg-dark-surface-container"
      >
        {[
          { num: 1 as const, label: '1. Details' },
          { num: 2 as const, label: '2. Documents' },
          { num: 3 as const, label: '3. Agreement' },
        ].map((item) => (
          <button
            key={item.num}
            type="button"
            role="tab"
            aria-selected={step === item.num}
            onClick={() => setStep(item.num)}
            className={`py-2.5 px-2 rounded-md text-xs font-label font-bold transition-colors ${
              step === item.num
                ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-primary-container dark:text-dark-primary shadow-sm'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Step 1: Details */}
      {step === 1 && (
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-label font-bold">Property Type</span>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2.5 text-sm"
              >
                <option>Residential Plot</option>
                <option>Agricultural Land</option>
                <option>Commercial Land</option>
                <option>Flat / Apartment</option>
                <option>Villa</option>
                <option>Independent House</option>
                <option>Commercial Building</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-label font-bold">Listing Headline</span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2.5 text-sm"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-label font-bold">Area</span>
              <input
                type="number"
                value={areaValue}
                onChange={(e) => setAreaValue(Number(e.target.value))}
                className="w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2.5 font-mono text-sm tabular-nums"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-label font-bold">Unit</span>
              <select
                value={areaUnit}
                onChange={(e) => setAreaUnit(e.target.value)}
                className="w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2.5 text-sm"
              >
                <option>sq ft</option>
                <option>sq yd</option>
                <option>acre</option>
                <option>cent</option>
                <option>gunta</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-label font-bold">City</span>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2.5 text-sm"
              >
                <option>Bengaluru</option>
                <option>Hyderabad</option>
                <option>Pune</option>
                <option>Kodagu</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-label font-bold">Locality</span>
              <input
                type="text"
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2.5 text-sm"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-label font-bold">Expected Price (INR)</span>
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                inputMode="numeric"
                value={expectedPrice}
                onChange={(e) => setExpectedPrice(e.target.value)}
                className="flex-1 min-w-[180px] rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2.5 font-mono text-sm tabular-nums"
              />
              <label className="inline-flex items-center gap-2 text-xs font-label font-bold cursor-pointer">
                <input
                  type="checkbox"
                  checked={negotiable}
                  onChange={(e) => setNegotiable(e.target.checked)}
                  className="rounded border-light-outline-variant text-light-primary-container"
                />
                <span>Negotiable</span>
              </label>
            </div>
          </label>

          <div className="grid grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-label font-bold">Facing</span>
              <select
                value={facing}
                onChange={(e) => setFacing(e.target.value)}
                className="w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2.5 text-sm"
              >
                <option>East</option>
                <option>North</option>
                <option>West</option>
                <option>South</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-label font-bold">Road Width (ft)</span>
              <input
                type="number"
                value={roadWidthFt}
                onChange={(e) => setRoadWidthFt(Number(e.target.value))}
                className="w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2.5 font-mono text-sm tabular-nums"
              />
            </label>
          </div>

          <div className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <MapPin
                className="w-5 h-5 text-light-primary-container dark:text-dark-primary shrink-0"
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-label font-bold">Map Pin &amp; Exact Address</p>
                <input
                  type="text"
                  value={exactPin}
                  onChange={(e) => setExactPin(e.target.value)}
                  className="w-full bg-transparent text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant border-0 p-0 focus:ring-0"
                />
              </div>
            </div>
            <CheckCircle2 className="w-5 h-5 text-success shrink-0" aria-hidden="true" />
          </div>

          <button
            type="button"
            onClick={() => setStep(2)}
            className="w-full py-3 rounded-lg bg-light-primary-container hover:bg-light-primary text-light-on-primary font-label text-sm font-bold transition-colors"
          >
            Continue to Private Documents
          </button>
        </section>
      )}

      {/* Step 2: Private Documents */}
      {step === 2 && (
        <section className="flex flex-col gap-4">
          <div className="rounded-xl bg-light-secondary-container/40 dark:bg-dark-secondary-container/25 border border-gold p-3.5 flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-light-secondary dark:text-dark-secondary shrink-0" />
            <span className="text-xs font-label font-semibold">
              Stored in private encrypted storage. Never visible to buyers.
            </span>
          </div>

          <div className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant">
            {[
              {
                key: 'saleDeed' as const,
                title: 'Sale Deed',
                file: 'sale_deed_2021.pdf uploaded',
              },
              {
                key: 'ec15Yr' as const,
                title: 'Encumbrance Certificate (EC)',
                file: 'ec_15yrs.pdf uploaded',
              },
              {
                key: 'taxPlan' as const,
                title: 'Tax Receipts & Approved Plan',
                file: 'tax_receipt_2026.pdf uploaded',
              },
              {
                key: 'ownerId' as const,
                title: 'Owner ID Proof',
                file: 'aadhaar_masked.pdf uploaded',
              },
            ].map((item) => {
              const uploaded = docs[item.key];
              return (
                <div
                  key={item.key}
                  className="p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-title text-sm font-bold">{item.title}</p>
                    <p
                      className={`text-xs font-label ${
                        uploaded
                          ? 'text-success dark:text-emerald-400'
                          : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                      }`}
                    >
                      {uploaded ? item.file : 'PDF or clear photo'}
                    </p>
                  </div>
                  {uploaded ? (
                    <button
                      type="button"
                      onClick={() =>
                        setDocs((prev) => ({ ...prev, [item.key]: false }))
                      }
                      aria-label={`Replace ${item.title}`}
                      className="text-success inline-flex items-center gap-1 text-xs font-label font-semibold"
                    >
                      <CheckCircle2 className="w-5 h-5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setDocs((prev) => ({ ...prev, [item.key]: true }))
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant text-xs font-label font-bold text-light-primary-container dark:text-dark-primary"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setStep(3)}
            className="w-full py-3 rounded-lg bg-light-primary-container hover:bg-light-primary text-light-on-primary font-label text-sm font-bold transition-colors"
          >
            Review Commission Agreement
          </button>
        </section>
      )}

      {/* Step 3: Commission Agreement */}
      {step === 3 && (
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-title text-lg font-bold">Commission Agreement</h2>
            <span className="font-mono text-sm font-bold text-light-primary-container dark:text-dark-primary tabular-nums">
              {settings.commissionPct.toFixed(1)}% Fee
            </span>
          </div>
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
            EstateBridge acts as your exclusive brokerage intermediary, handling buyer screening, site visits, offer negotiation, and closing coordination. Commission is payable only upon successful closing. Any post-approval edit, price change, pause, or withdrawal requires Owner review.
          </p>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 rounded border-light-outline-variant text-light-primary-container focus:ring-gold"
            />
            <span className="text-xs font-label font-semibold">
              I accept the {settings.commissionPct.toFixed(1)}% commission agreement and Seller Terms &amp; Conditions.
            </span>
          </label>
          <button
            type="button"
            disabled={!agreed}
            onClick={handleSubmit}
            className="w-full py-3 rounded-lg bg-light-primary-container hover:bg-light-primary disabled:opacity-45 text-light-on-primary font-label text-sm font-bold transition-colors"
          >
            Submit Application for Review
          </button>
        </section>
      )}
    </div>
  );
};
