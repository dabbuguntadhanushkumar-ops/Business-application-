import React from 'react';
import { useApp } from '../../context/AppContext';
import { downloadTextFile, formatInrCompact, formatInrExact } from '../../utils/format';
import { ThemeToggle } from '../ThemeToggle';

export const AdminDashboardView: React.FC = () => {
  const {
    applications,
    listings,
    pipeline,
    visits,
    offers,
    requirements,
    receipts,
    forwardOfferToSeller,
    sendRequirementMatch,
    setAdminSection,
    notify,
  } = useApp();

  const pendingApps = applications.filter((a) => a.status === 'Under Verification').length;
  const liveListings = listings.filter((l) => l.status === 'Live').length;
  const tokenDeals = pipeline.filter((p) => p.stage === 'Token Paid').length;
  const commissionTotal = receipts
    .filter((r) => r.type === 'Commission')
    .reduce((sum, r) => sum + r.amount, 0) + 1604000;

  const awaitingOffers = offers.filter((o) => o.status === 'Awaiting Approval');
  const openRequirements = requirements.filter((r) => r.status === 'Open');

  const kpis = [
    {
      label: 'Pending Apps',
      value: String(pendingApps + 10),
      accent: 'text-warning dark:text-amber-400',
      highlight: false,
      onClick: () => setAdminSection('applications'),
    },
    {
      label: 'Live Listings',
      value: String(liveListings + 79),
      accent: 'text-light-primary-container dark:text-dark-primary',
      highlight: false,
      onClick: () => setAdminSection('listings'),
    },
    {
      label: 'Active Leads',
      value: String(pipeline.length + 142),
      accent: 'text-light-on-surface dark:text-dark-on-surface',
      highlight: false,
      onClick: () => setAdminSection('pipeline'),
    },
    {
      label: 'Visits Today',
      value: String(visits.length + 8),
      accent: 'text-light-on-surface dark:text-dark-on-surface',
      highlight: false,
      onClick: () => setAdminSection('pipeline'),
    },
    {
      label: 'Deals in Token',
      value: String(tokenDeals + 5),
      accent: 'text-success dark:text-emerald-400',
      highlight: false,
      onClick: () => setAdminSection('payments'),
    },
    {
      label: 'Commission MTD',
      value: formatInrCompact(commissionTotal),
      accent: 'text-light-primary-container dark:text-dark-primary',
      highlight: true,
      onClick: () => setAdminSection('payments'),
    },
  ];

  const handleExportCsv = () => {
    const rows = [
      ['Metric', 'Value'],
      ...kpis.map((k) => [k.label, k.value]),
      [],
      ['Listing', 'City', 'Price (INR)', 'Status'],
      ...listings.map((l) => [l.shortTitle, l.city, String(l.price), l.status]),
    ];
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    downloadTextFile('EstateBridge_Operations_Report.csv', csv, 'text/csv;charset=utf-8');
    notify('CSV operations report exported.');
  };

  // Monthly commission bars (visual summary)
  const monthlyData = [
    { month: 'Jul', val: 9.2 },
    { month: 'Aug', val: 11.4 },
    { month: 'Sep', val: 10.6 },
    { month: 'Oct', val: 14.8 },
    { month: 'Nov', val: 16.1 },
    { month: 'Dec', val: Number((commissionTotal / 100000).toFixed(1)) },
  ];
  const maxVal = Math.max(...monthlyData.map((d) => d.val), 20);

  return (
    <div className="flex flex-col">
      <header className="px-4 md:px-8 py-4 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl font-bold text-light-on-surface dark:text-dark-on-surface">
            Owner Dashboard
          </h1>
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Live brokerage operations, pending approvals, and commission revenue.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <ThemeToggle />
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-4 py-2 rounded-lg bg-light-primary-container hover:bg-light-primary text-light-on-primary font-label text-sm font-bold whitespace-nowrap transition-colors"
          >
            Export CSV Report
          </button>
        </div>
      </header>

      <main className="p-4 md:p-8 flex flex-col gap-6 max-w-6xl w-full">
        {/* 6 KPI Cards */}
        <section className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          {kpis.map((kpi) => (
            <button
              key={kpi.label}
              type="button"
              onClick={kpi.onClick}
              className={`text-left rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border p-4 transition-colors hover:border-gold ${
                kpi.highlight
                  ? 'border-gold'
                  : 'border-light-outline-variant dark:border-dark-outline-variant'
              }`}
            >
              <p className="text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {kpi.label}
              </p>
              <p className={`font-headline text-2xl font-bold tabular-nums mt-1 ${kpi.accent}`}>
                {kpi.value}
              </p>
            </button>
          ))}
        </section>

        {/* Action Queues */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-4">
            <h2 className="font-title text-lg font-bold">
              Offers Awaiting Approval to Forward
            </h2>
            {awaitingOffers.length === 0 ? (
              <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                All buyer offers have been screened and forwarded.
              </p>
            ) : (
              awaitingOffers.map((offer) => (
                <div
                  key={offer.id}
                  className="p-3.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-title text-sm font-bold tabular-nums">
                      {formatInrExact(offer.amount)} · {offer.propertyTitle}
                    </p>
                    <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Buyer: {offer.buyerName} (Screened by {offer.screenedBy})
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => forwardOfferToSeller(offer.id)}
                    className="px-3.5 py-1.5 rounded-lg bg-light-primary-container hover:bg-light-primary text-light-on-primary font-label text-xs font-bold whitespace-nowrap transition-colors"
                  >
                    Forward to Seller
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-4">
            <h2 className="font-title text-lg font-bold">
              Buyer Requirement Matches
            </h2>
            {openRequirements.length === 0 ? (
              <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No open buyer briefs awaiting matches right now.
              </p>
            ) : (
              openRequirements.map((req) => (
                <div
                  key={req.id}
                  className="p-3.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-title text-sm font-bold">{req.brief}</p>
                    <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Matches: {req.matchedProperty}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => sendRequirementMatch(req.id)}
                    className="px-3.5 py-1.5 rounded-lg border border-light-primary-container dark:border-dark-primary text-light-primary-container dark:text-dark-primary font-label text-xs font-bold whitespace-nowrap hover:bg-light-surface-container transition-colors"
                  >
                    Send Match
                  </button>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Commission Revenue Chart */}
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-title text-lg font-bold">
              Monthly Commission Revenue (₹ Lakhs)
            </h2>
            <span className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
              H2 2026 Brokerage Realized
            </span>
          </div>
          <div className="grid grid-cols-6 gap-3 sm:gap-5 items-end h-44 pt-4">
            {monthlyData.map((d, idx) => {
              const heightPct = Math.round((d.val / maxVal) * 100);
              const isCurrent = idx === monthlyData.length - 1;
              return (
                <div
                  key={d.month}
                  className="flex flex-col items-center justify-end gap-2 h-full"
                >
                  <span className="font-mono text-xs tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {d.val}L
                  </span>
                  <div className="w-full max-w-[56px] flex-1 flex items-end">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-t-md transition-all duration-300 ${
                        isCurrent
                          ? 'bg-gold'
                          : 'bg-light-primary-container dark:bg-dark-primary/70'
                      }`}
                    />
                  </div>
                  <span className="text-xs font-label font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {d.month}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};
