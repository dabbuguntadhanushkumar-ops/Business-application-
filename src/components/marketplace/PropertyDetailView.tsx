import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { computeEmi, formatInrCompact, formatInrExact } from '../../utils/format';
import { Modal } from '../Modal';
import { PropertyImage } from '../PropertyImage';

export const PropertyDetailView: React.FC = () => {
  const {
    listings,
    selectedPropertyId,
    setMarketTab,
    savedIds,
    toggleSaved,
    bookSiteVisit,
    submitOffer,
    notify,
    settings,
  } = useApp();

  const listing =
    listings.find((l) => l.id === selectedPropertyId) ?? listings[0];

  const [tenureYears, setTenureYears] = useState(20);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(8.5);

  const [visitOpen, setVisitOpen] = useState(false);
  const [visitDate, setVisitDate] = useState('26 Dec');
  const [visitSlot, setVisitSlot] = useState('11:00 AM');

  const [offerOpen, setOfferOpen] = useState(false);
  const [offerAmount, setOfferAmount] = useState(
    String(Math.round(listing.price * 0.96))
  );

  const [enquireOpen, setEnquireOpen] = useState(false);
  const [enquiryNote, setEnquiryNote] = useState('');

  const isSaved = savedIds.includes(listing.id);
  const principal = Math.round(listing.price * (1 - downPaymentPct / 100));

  const emi = useMemo(
    () => computeEmi(principal, interestRate, tenureYears),
    [principal, interestRate, tenureYears]
  );

  const principalShare = emi.totalPayable > 0
    ? Math.round((principal / emi.totalPayable) * 100)
    : 80;

  const handleBookVisit = (e: React.FormEvent) => {
    e.preventDefault();
    bookSiteVisit({
      propertyId: listing.id,
      dateLabel: visitDate,
      timeSlot: visitSlot,
    });
    setVisitOpen(false);
    setMarketTab('enquiries');
  };

  const handleMakeOffer = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(offerAmount.replace(/[^\d]/g, ''));
    if (!numeric || numeric < 100000) {
      notify('Please enter a valid offer amount in INR.', 'warning');
      return;
    }
    submitOffer({ propertyId: listing.id, amount: numeric });
    setOfferOpen(false);
    setMarketTab('enquiries');
  };

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    notify('Enquiry routed privately to EstateBridge staff coordinator.');
    setEnquiryNote('');
    setEnquireOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-8 pb-24 md:pb-8 flex flex-col gap-6">
      {/* Contextual Header */}
      <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant/60 dark:border-dark-outline-variant pb-3">
        <button
          type="button"
          onClick={() => setMarketTab('home')}
          className="inline-flex items-center gap-1.5 font-label text-sm font-bold text-light-on-surface dark:text-dark-on-surface hover:text-light-primary-container dark:hover:text-gold transition-colors min-h-[40px]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={() => toggleSaved(listing.id)}
          aria-label={isSaved ? 'Remove from saved' : 'Save property'}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-label font-bold border transition-colors ${
            isSaved
              ? 'bg-gold/20 border-gold text-light-primary dark:text-gold'
              : 'bg-light-surface-container-low dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
          }`}
        >
          <Bookmark className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} />
          <span>{isSaved ? 'Saved' : 'Save'}</span>
        </button>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left: Photo + Title + Verification Checklist + Specs */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="rounded-xl overflow-hidden border border-light-outline-variant/70 dark:border-dark-outline-variant">
            <PropertyImage
              src={listing.image}
              alt={listing.title}
              className="w-full h-64 sm:h-80 lg:h-[400px] object-cover"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-mono text-3xl font-semibold text-light-primary-container dark:text-dark-primary tabular-nums">
                {formatInrCompact(listing.price)}
              </span>
              <span className="text-xs font-label font-bold text-light-secondary dark:text-dark-secondary">
                {listing.negotiable ? 'Negotiable' : 'Fixed Price'} · {listing.saleType}
              </span>
            </div>
            <h1 className="font-headline text-2xl md:text-3xl font-bold text-light-on-surface dark:text-dark-on-surface text-balance">
              {listing.title}
            </h1>
            <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Approx. Zone: {listing.approxZone}
              {listing.reraId ? ` · RERA: ${listing.reraId}` : ''}
            </p>
          </div>

          {/* EstateBridge Verified Checklist */}
          <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-gold p-5 flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
              <h2 className="font-title text-base font-bold text-light-on-surface dark:text-dark-on-surface">
                EstateBridge Verified Checklist
              </h2>
            </div>
            <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Private seller title deeds are inspected internally and never exposed publicly.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {listing.verifiedChecks.map((check) => (
                <div
                  key={check}
                  className="inline-flex items-center gap-2 text-xs font-label font-semibold text-success dark:text-emerald-400"
                >
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{check}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Key Specs */}
          <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-5 grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Area
              </p>
              <p className="font-title text-base font-bold tabular-nums mt-0.5">
                {listing.areaValue.toLocaleString('en-IN')} {listing.areaUnit}
              </p>
            </div>
            <div className="border-x border-light-outline-variant/60 dark:border-dark-outline-variant">
              <p className="text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Facing
              </p>
              <p className="font-title text-base font-bold mt-0.5">
                {listing.facing}
              </p>
            </div>
            <div>
              <p className="text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Road
              </p>
              <p className="font-title text-base font-bold tabular-nums mt-0.5">
                {listing.roadWidthFt} ft
              </p>
            </div>
          </section>
        </div>

        {/* Right: Sticky EMI Calculator + Action Panel */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-5">
          <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-5">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-title text-base font-bold text-light-on-surface dark:text-dark-on-surface">
                EMI Calculator
              </h2>
              <span className="font-mono text-lg font-semibold text-light-primary-container dark:text-dark-primary tabular-nums">
                {formatInrExact(emi.monthlyEmi)} / mo
              </span>
            </div>

            {/* Tenure Slider */}
            <label className="flex flex-col gap-1.5">
              <div className="flex justify-between text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                <span>Loan Tenure</span>
                <span>
                  {tenureYears} Years @ {interestRate.toFixed(1)}%
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={30}
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="w-full accent-light-primary-container dark:accent-gold"
              />
            </label>

            {/* Down Payment Slider */}
            <label className="flex flex-col gap-1.5">
              <div className="flex justify-between text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                <span>Down Payment ({downPaymentPct}%)</span>
                <span>{formatInrCompact(listing.price - principal)}</span>
              </div>
              <input
                type="range"
                min={10}
                max={50}
                step={5}
                value={downPaymentPct}
                onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                className="w-full accent-light-primary-container dark:accent-gold"
              />
            </label>

            {/* Interest Rate Slider */}
            <label className="flex flex-col gap-1.5">
              <div className="flex justify-between text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                <span>Interest Rate</span>
                <span>{interestRate.toFixed(2)}% p.a.</span>
              </div>
              <input
                type="range"
                min={7}
                max={12}
                step={0.25}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full accent-light-primary-container dark:accent-gold"
              />
            </label>

            {/* Breakdown Bar */}
            <div className="flex flex-col gap-2 pt-2 border-t border-light-outline-variant/60 dark:border-dark-outline-variant">
              <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-light-surface-container dark:bg-dark-surface-container-high">
                <div
                  className="bg-light-primary-container dark:bg-dark-primary"
                  style={{ width: `${principalShare}%` }}
                />
                <div
                  className="bg-gold"
                  style={{ width: `${100 - principalShare}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs tabular-nums">
                <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Principal: <strong className="text-light-on-surface dark:text-dark-on-surface">{formatInrCompact(principal)}</strong>
                </span>
                <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Interest: <strong className="text-light-on-surface dark:text-dark-on-surface">{formatInrCompact(emi.totalInterest)}</strong>
                </span>
              </div>
            </div>
          </section>

          {/* Desktop Action Dock */}
          <section className="hidden md:flex flex-col gap-3 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-5">
            <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              All contact is routed privately through EstateBridge staff. Token booking starts at {formatInrExact(settings.defaultTokenAmount)}.
            </p>
            <button
              type="button"
              onClick={() => {
                setOfferAmount(String(Math.round(listing.price * 0.96)));
                setOfferOpen(true);
              }}
              className="w-full py-3 rounded-lg bg-light-primary-container hover:bg-light-primary text-light-on-primary font-label text-sm font-bold transition-colors"
            >
              Make Offer
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setVisitOpen(true)}
                className="py-2.5 rounded-lg border border-light-primary-container dark:border-dark-primary text-light-primary-container dark:text-dark-primary font-label text-sm font-bold hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
              >
                Book Visit
              </button>
              <button
                type="button"
                onClick={() => setEnquireOpen(true)}
                className="py-2.5 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-sm font-bold hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors"
              >
                Enquire
              </button>
            </div>
          </section>
        </aside>
      </div>

      {/* Mobile Sticky Action Dock */}
      <div className="md:hidden fixed bottom-16 left-0 right-0 z-20 bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-md border-t border-light-outline-variant dark:border-dark-outline-variant px-4 py-2.5 grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setEnquireOpen(true)}
          className="py-2.5 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant font-label text-xs font-bold text-light-primary-container dark:text-dark-primary"
        >
          Enquire
        </button>
        <button
          type="button"
          onClick={() => setVisitOpen(true)}
          className="py-2.5 rounded-lg border border-light-primary-container dark:border-dark-primary font-label text-xs font-bold text-light-primary-container dark:text-dark-primary"
        >
          Book Visit
        </button>
        <button
          type="button"
          onClick={() => {
            setOfferAmount(String(Math.round(listing.price * 0.96)));
            setOfferOpen(true);
          }}
          className="py-2.5 rounded-lg bg-light-primary-container text-light-on-primary font-label text-xs font-bold"
        >
          Make Offer
        </button>
      </div>

      {/* Book Visit Modal */}
      <Modal
        open={visitOpen}
        title="Schedule Coordinated Site Visit"
        subtitle="Exact property pin unlocks immediately upon confirmation"
        onClose={() => setVisitOpen(false)}
      >
        <form onSubmit={handleBookVisit} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-label font-bold">Date</span>
              <select
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2.5 text-sm"
              >
                <option>24 Dec</option>
                <option>25 Dec</option>
                <option>26 Dec</option>
                <option>27 Dec</option>
                <option>28 Dec</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-label font-bold">Time Slot</span>
              <select
                value={visitSlot}
                onChange={(e) => setVisitSlot(e.target.value)}
                className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2.5 text-sm"
              >
                <option>10:00 AM</option>
                <option>11:00 AM</option>
                <option>02:30 PM</option>
                <option>04:30 PM</option>
              </select>
            </label>
          </div>
          <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Coordinator: Kavya Reddy (+91 80 4120 8890). Your phone number remains masked from the seller.
          </p>
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-light-primary-container text-light-on-primary font-label text-sm font-bold hover:bg-light-primary transition-colors"
          >
            Confirm Site Visit
          </button>
        </form>
      </Modal>

      {/* Make Offer Modal */}
      <Modal
        open={offerOpen}
        title="Submit Private Offer"
        subtitle={`Listing ask: ${formatInrExact(listing.price)} · Reviewed by Owner before forwarding`}
        onClose={() => setOfferOpen(false)}
      >
        <form onSubmit={handleMakeOffer} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-label font-bold">Your Offer Amount (INR)</span>
            <input
              type="text"
              inputMode="numeric"
              value={offerAmount}
              onChange={(e) => setOfferAmount(e.target.value)}
              className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2.5 font-mono text-base tabular-nums"
            />
            <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              Formatted: {formatInrExact(Number(offerAmount.replace(/[^\d]/g, '')) || 0)}
            </span>
          </label>
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-light-primary-container text-light-on-primary font-label text-sm font-bold hover:bg-light-primary transition-colors"
          >
            Submit Offer for Review
          </button>
        </form>
      </Modal>

      {/* Enquire Modal */}
      <Modal
        open={enquireOpen}
        title="Private Staff Enquiry"
        subtitle={listing.shortTitle}
        onClose={() => setEnquireOpen(false)}
      >
        <form onSubmit={handleEnquiry} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-label font-bold">Your question</span>
            <textarea
              required
              rows={3}
              value={enquiryNote}
              onChange={(e) => setEnquiryNote(e.target.value)}
              placeholder="Ask about title chain summary, bank loan pre-approval, or road width..."
              className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2.5 text-sm"
            />
          </label>
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-light-primary-container text-light-on-primary font-label text-sm font-bold"
          >
            Send to Coordinator
          </button>
        </form>
      </Modal>
    </div>
  );
};
