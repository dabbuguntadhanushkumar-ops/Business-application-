import React, { useState } from 'react';
import { CheckCircle2, Download, MapPin, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { BuyerOffer, PaymentReceipt } from '../../types/estate';
import { downloadTextFile, formatInrExact } from '../../utils/format';
import { Modal } from '../Modal';

export const EnquiriesView: React.FC = () => {
  const { visits, offers, receipts, payTokenForOffer, openPropertyDetail } =
    useApp();

  const [payingOffer, setPayingOffer] = useState<BuyerOffer | null>(null);
  const [selectedUpi, setSelectedUpi] = useState('arjun.mehta@okhdfcbank');

  const handleDownloadReceipt = (receipt: PaymentReceipt) => {
    const content = [
      'ESTATEBRIDGE BROKERAGE RECEIPT',
      '================================',
      `Receipt Number: ${receipt.receiptNo}`,
      `Razorpay Payment ID: ${receipt.paymentId}`,
      `Property: ${receipt.propertyTitle}`,
      `Type: ${receipt.type}`,
      `Amount Paid: ${formatInrExact(receipt.amount)}`,
      `Date: ${receipt.date}`,
      `Method: ${receipt.method}`,
      `Status: ${receipt.status}`,
      '',
      'Coordinated privately by EstateBridge Brokerage (DPDP Act 2023 Compliant).',
    ].join('\n');
    downloadTextFile(
      `EstateBridge_${receipt.receiptNo.replace('#', '')}.txt`,
      content,
      'text/plain;charset=utf-8'
    );
  };

  const handleConfirmRazorpay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payingOffer) return;
    payTokenForOffer(payingOffer.id);
    setPayingOffer(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 md:py-8 flex flex-col gap-6">
      <header className="border-b border-light-outline-variant/60 dark:border-dark-outline-variant pb-4">
        <h1 className="font-headline text-2xl md:text-3xl font-bold text-light-on-surface dark:text-dark-on-surface">
          Enquiries &amp; Deals
        </h1>
        <p className="text-xs md:text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Coordinated privately by EstateBridge Staff
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Confirmed Visits & Active Offers */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Confirmed Site Visits */}
          <section className="flex flex-col gap-3">
            <h2 className="font-title text-base font-bold text-light-on-surface dark:text-dark-on-surface">
              Confirmed Site Visits
            </h2>
            {visits.map((visit) => (
              <article
                key={visit.id}
                className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-success p-5 flex flex-col gap-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-label font-bold text-success dark:text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Confirmed · Location Unlocked</span>
                  </span>
                  <span className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {visit.dateLabel}, {visit.timeSlot}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => openPropertyDetail(visit.propertyId)}
                  className="text-left font-title text-base font-bold text-light-on-surface dark:text-dark-on-surface hover:underline"
                >
                  {visit.propertyTitle}
                </button>
                <p className="text-sm text-light-on-surface dark:text-dark-on-surface inline-flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Exact Pin: {visit.exactPin}</span>
                </p>
                <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Staff Coordinator: {visit.coordinatorName} ({visit.coordinatorPhone})
                </p>
              </article>
            ))}
          </section>

          {/* Active Offers & Token Payments */}
          <section className="flex flex-col gap-3">
            <h2 className="font-title text-base font-bold text-light-on-surface dark:text-dark-on-surface">
              Active Offers &amp; Token
            </h2>
            {offers.map((offer) => (
              <article
                key={offer.id}
                className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-5 flex flex-col gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {offer.status === 'Accepted'
                        ? 'Seller Accepted Offer'
                        : offer.status === 'Token Paid'
                        ? 'Token Verified'
                        : offer.status}{' '}
                      · {offer.propertyTitle}
                    </p>
                    <p className="font-headline text-2xl font-bold text-light-primary-container dark:text-dark-primary tabular-nums mt-0.5">
                      {formatInrExact(offer.amount)}
                    </p>
                  </div>
                  <span
                    className={`text-xs font-label font-bold shrink-0 ${
                      offer.status === 'Token Paid'
                        ? 'text-success dark:text-emerald-400'
                        : offer.status === 'Accepted'
                        ? 'text-light-secondary dark:text-gold'
                        : 'text-warning dark:text-amber-400'
                    }`}
                  >
                    {offer.status === 'Accepted' ? 'Token Due' : offer.status}
                  </span>
                </div>

                {offer.status === 'Accepted' && (
                  <button
                    type="button"
                    onClick={() => setPayingOffer(offer)}
                    className="w-full py-3 rounded-lg bg-light-primary-container hover:bg-light-primary text-light-on-primary font-label text-sm font-bold transition-colors"
                  >
                    Pay {formatInrExact(offer.tokenAmount)} Token via Razorpay
                  </button>
                )}

                {offer.status === 'Token Paid' && (
                  <div className="rounded-lg bg-success/10 px-3.5 py-2.5 text-xs font-label font-semibold text-success dark:text-emerald-400 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>
                      Token amount locked in escrow. Receipt available in Receipts &amp; Documents.
                    </span>
                  </div>
                )}
              </article>
            ))}
          </section>
        </div>

        {/* Right: Receipts & Documents */}
        <section className="lg:col-span-5 flex flex-col gap-3">
          <h2 className="font-title text-base font-bold text-light-on-surface dark:text-dark-on-surface">
            Receipts &amp; Documents
          </h2>
          <div className="flex flex-col gap-3">
            {receipts.map((receipt) => (
              <div
                key={receipt.id}
                className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="font-title text-sm font-bold text-light-on-surface dark:text-dark-on-surface truncate">
                    {receipt.type} Receipt {receipt.receiptNo}
                  </p>
                  <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {receipt.date} · {formatInrExact(receipt.amount)} · {receipt.method}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDownloadReceipt(receipt)}
                  aria-label={`Download receipt ${receipt.receiptNo}`}
                  className="w-10 h-10 rounded-lg inline-flex items-center justify-center bg-light-surface-container-low dark:bg-dark-surface-container text-light-primary-container dark:text-dark-primary hover:bg-light-surface-container shrink-0"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Simulated Razorpay Token Checkout Modal */}
      <Modal
        open={Boolean(payingOffer)}
        title="Razorpay Escrow Checkout"
        subtitle={
          payingOffer
            ? `Token deposit for ${payingOffer.propertyTitle}`
            : undefined
        }
        onClose={() => setPayingOffer(null)}
      >
        {payingOffer && (
          <form onSubmit={handleConfirmRazorpay} className="flex flex-col gap-4">
            <div className="rounded-lg bg-light-primary-container text-light-on-primary p-4 flex items-baseline justify-between">
              <span className="text-xs text-light-on-primary-container">
                Token Amount
              </span>
              <span className="font-mono text-2xl font-bold tabular-nums">
                {formatInrExact(payingOffer.tokenAmount)}
              </span>
            </div>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-label font-bold">UPI ID</span>
              <input
                type="text"
                required
                value={selectedUpi}
                onChange={(e) => setSelectedUpi(e.target.value)}
                className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2.5 font-mono text-sm"
              />
            </label>
            <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Simulated checkout records a verified webhook entry in the immutable Admin Audit Log and generates an instant downloadable receipt.
            </p>
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-success hover:bg-success/90 text-on-success font-label text-sm font-bold transition-colors"
            >
              Confirm Payment ({formatInrExact(payingOffer.tokenAmount)})
            </button>
          </form>
        )}
      </Modal>
    </div>
  );
};
