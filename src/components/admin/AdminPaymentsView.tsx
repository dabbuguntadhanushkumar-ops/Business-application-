import React from 'react';
import { Download } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { downloadTextFile, formatInrExact } from '../../utils/format';
import { ThemeToggle } from '../ThemeToggle';

export const AdminPaymentsView: React.FC = () => {
  const { receipts, notify } = useApp();

  const handleExport = () => {
    const rows = [
      ['Receipt', 'Payment ID', 'Property', 'Type', 'Amount (INR)', 'Date', 'Status'],
      ...receipts.map((r) => [
        r.receiptNo,
        r.paymentId,
        r.propertyTitle,
        r.type,
        String(r.amount),
        r.date,
        r.status,
      ]),
    ];
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    downloadTextFile('EstateBridge_Payments_Ledger.csv', csv, 'text/csv;charset=utf-8');
    notify('Payments ledger exported.');
  };

  return (
    <div className="flex flex-col">
      <header className="px-4 md:px-8 py-4 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl font-bold">Payments &amp; Ledger</h1>
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Verified Razorpay webhooks, token escrow receipts, and commission settlements.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-light-primary-container text-light-on-primary text-xs font-label font-bold"
          >
            <Download className="w-4 h-4" />
            <span>Export Ledger</span>
          </button>
        </div>
      </header>

      <main className="p-4 md:p-8 max-w-6xl w-full">
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant overflow-x-auto">
          <table className="w-full min-w-[720px] text-left border-collapse text-sm">
            <thead>
              <tr className="bg-light-surface-container-low dark:bg-dark-surface-container border-b border-light-outline-variant dark:border-dark-outline-variant font-label text-xs">
                <th className="px-4 py-3">Receipt</th>
                <th className="px-4 py-3">Razorpay ID</th>
                <th className="px-4 py-3">Property</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant">
              {receipts.map((r) => (
                <tr key={r.id}>
                  <td className="px-4 py-3 font-mono font-semibold">{r.receiptNo}</td>
                  <td className="px-4 py-3 font-mono text-xs">{r.paymentId}</td>
                  <td className="px-4 py-3 font-title font-semibold">{r.propertyTitle}</td>
                  <td className="px-4 py-3">{r.type}</td>
                  <td className="px-4 py-3 font-mono font-bold tabular-nums">
                    {formatInrExact(r.amount)}
                  </td>
                  <td className="px-4 py-3 tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {r.date}
                  </td>
                  <td className="px-4 py-3 text-xs font-label font-bold text-success dark:text-emerald-400">
                    {r.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
};
