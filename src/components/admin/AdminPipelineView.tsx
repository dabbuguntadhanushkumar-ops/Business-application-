import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PipelineStage } from '../../types/estate';
import { downloadTextFile } from '../../utils/format';
import { ThemeToggle } from '../ThemeToggle';

const STAGES: PipelineStage[] = [
  'Visit Scheduled',
  'Negotiation',
  'Token Paid',
  'Registration / Closed',
];

export const AdminPipelineView: React.FC = () => {
  const { pipeline, auditLogs, movePipelineStage, notify } = useApp();
  const [logQuery, setLogQuery] = useState('');

  const filteredLogs = auditLogs.filter((l) => {
    const q = logQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      l.actor.toLowerCase().includes(q) ||
      l.action.toLowerCase().includes(q) ||
      (l.reference ?? '').toLowerCase().includes(q)
    );
  });

  const handleExportLogs = () => {
    const rows = [
      ['Actor', 'Action', 'Reference', 'Timestamp'],
      ...auditLogs.map((l) => [l.actor, l.action, l.reference ?? '', l.timestamp]),
    ];
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    downloadTextFile('EstateBridge_Audit_Log.csv', csv, 'text/csv;charset=utf-8');
    notify('Immutable audit log exported as CSV.');
  };

  return (
    <div className="flex flex-col">
      <header className="px-4 md:px-8 py-4 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl font-bold">
            Lead Pipeline, Payments &amp; Audit
          </h1>
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Track deals from New to Closed, verify Razorpay webhooks, and review immutable logs.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <main className="p-4 md:p-8 flex flex-col gap-6 max-w-6xl w-full">
        {/* 4-Stage Kanban Pipeline */}
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {STAGES.map((stage, stageIndex) => {
            const stageDeals = pipeline.filter((d) => d.stage === stage);
            return (
              <div
                key={stage}
                className="rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container p-4 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-title text-sm font-bold">{stage}</span>
                  <span className="font-mono text-xs tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {stageDeals.length}
                  </span>
                </div>

                {stageDeals.length === 0 ? (
                  <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant py-4 text-center">
                    No deals in this stage
                  </p>
                ) : (
                  stageDeals.map((deal) => (
                    <div
                      key={deal.id}
                      className={`rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border p-3.5 flex flex-col gap-2 ${
                        stage === 'Token Paid'
                          ? 'border-success'
                          : stage === 'Registration / Closed'
                          ? 'border-gold'
                          : 'border-light-outline-variant dark:border-dark-outline-variant'
                      }`}
                    >
                      <p className="font-title text-sm font-bold leading-snug">
                        {deal.propertyTitle}
                      </p>
                      <p
                        className={`text-xs font-label ${
                          stage === 'Token Paid'
                            ? 'text-success dark:text-emerald-400'
                            : stage === 'Registration / Closed'
                            ? 'text-light-primary-container dark:text-dark-primary font-semibold'
                            : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                        }`}
                      >
                        {deal.subtitle}
                      </p>
                      <div className="flex items-center justify-between pt-1 border-t border-light-outline-variant/40 dark:border-dark-outline-variant/60">
                        <span className="text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {deal.buyerName}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={stageIndex === 0}
                            aria-label="Move deal back"
                            onClick={() =>
                              movePipelineStage(deal.id, STAGES[stageIndex - 1])
                            }
                            className="p-1 rounded hover:bg-light-surface-container dark:hover:bg-dark-surface-container disabled:opacity-30"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={stageIndex === STAGES.length - 1}
                            aria-label="Advance deal stage"
                            onClick={() =>
                              movePipelineStage(deal.id, STAGES[stageIndex + 1])
                            }
                            className="p-1 rounded hover:bg-light-surface-container dark:hover:bg-dark-surface-container disabled:opacity-30"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            );
          })}
        </section>

        {/* Immutable Audit Log */}
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-title text-lg font-bold">
                Recent Immutable Audit Log
              </h2>
              <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Append-only · Exportable
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant" />
                <input
                  type="search"
                  value={logQuery}
                  onChange={(e) => setLogQuery(e.target.value)}
                  placeholder="Filter logs..."
                  className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container pl-8 pr-3 py-1.5 text-xs"
                />
              </div>
              <button
                type="button"
                onClick={handleExportLogs}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant text-xs font-label font-bold hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container"
              >
                <Download className="w-3.5 h-3.5" />
                <span>CSV</span>
              </button>
            </div>
          </div>

          <div className="divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant text-sm">
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                className="py-3 flex flex-wrap items-center justify-between gap-2"
              >
                <span>
                  <strong>{log.actor}</strong> {log.action}{' '}
                  {log.reference && (
                    <span className="font-mono text-xs text-light-primary-container dark:text-dark-primary">
                      {log.reference}
                    </span>
                  )}
                </span>
                <span className="font-mono text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {log.timestamp}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
