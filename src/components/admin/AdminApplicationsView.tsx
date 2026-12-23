import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ProjectUnit } from '../../types/estate';
import { formatInrCompact } from '../../utils/format';
import { Modal } from '../Modal';
import { ThemeToggle } from '../ThemeToggle';

export const AdminApplicationsView: React.FC = () => {
  const {
    applications,
    units,
    toggleApplicationVerifyDoc,
    reviewApplication,
    addProjectUnit,
    updateUnitStatus,
  } = useApp();

  const [selectedAppId, setSelectedAppId] = useState(applications[0]?.id ?? '');
  const [addUnitOpen, setAddUnitOpen] = useState(false);
  const [unitCode, setUnitCode] = useState('A-805');
  const [unitFloor, setUnitFloor] = useState('8th');
  const [unitConfig, setUnitConfig] = useState('3 BHK · East');
  const [unitArea, setUnitArea] = useState(1650);
  const [unitPrice, setUnitPrice] = useState(11400000);

  const selectedApp =
    applications.find((a) => a.id === selectedAppId) ?? applications[0];

  const handleAddUnit = (e: React.FormEvent) => {
    e.preventDefault();
    addProjectUnit({
      tower: 'Tower A',
      unit: unitCode.trim(),
      floor: unitFloor.trim(),
      config: unitConfig.trim(),
      areaSqFt: Number(unitArea) || 1500,
      price: Number(unitPrice) || 10000000,
      status: 'Available',
    });
    setAddUnitOpen(false);
  };

  return (
    <div className="flex flex-col">
      <header className="px-4 md:px-8 py-4 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl font-bold text-light-on-surface dark:text-dark-on-surface">
            Seller Verification &amp; Project Units
          </h1>
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Inspect private seller documents before publishing, and manage apartment towers &amp; units.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <main className="p-4 md:p-8 flex flex-col gap-6 max-w-6xl w-full">
        {/* Application Switcher */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {applications.map((app) => {
            const active = selectedApp?.id === app.id;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => setSelectedAppId(app.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-label font-bold whitespace-nowrap border transition-colors ${
                  active
                    ? 'bg-light-primary-container text-light-on-primary border-light-primary-container'
                    : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant'
                }`}
              >
                #{app.id} · {app.city} ({app.status})
              </button>
            );
          })}
        </div>

        {/* Selected Seller Application Verification Panel */}
        {selectedApp && (
          <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span
                  className={`text-xs font-label font-bold ${
                    selectedApp.status === 'Approved'
                      ? 'text-success dark:text-emerald-400'
                      : selectedApp.status === 'Rejected'
                      ? 'text-light-error dark:text-dark-error'
                      : 'text-warning dark:text-amber-400'
                  }`}
                >
                  {selectedApp.status}
                </span>
                <h2 className="font-headline text-2xl font-bold pt-1">
                  {selectedApp.title}
                </h2>
                <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  Seller: {selectedApp.sellerName} ({selectedApp.sellerPhone}) · Expected: {formatInrCompact(selectedApp.expectedPrice)} · {selectedApp.commissionPct.toFixed(1)}% Commission Agreed
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => reviewApplication(selectedApp.id, 'Approved')}
                  className="px-4 py-2 rounded-lg bg-success hover:bg-success/90 text-on-success font-label text-sm font-bold whitespace-nowrap transition-colors"
                >
                  Accept &amp; Publish
                </button>
                <button
                  type="button"
                  onClick={() =>
                    reviewApplication(selectedApp.id, 'Changes Requested')
                  }
                  className="px-4 py-2 rounded-lg border border-warning text-warning dark:text-amber-400 font-label text-sm font-bold whitespace-nowrap hover:bg-warning/10 transition-colors"
                >
                  Request Changes
                </button>
                <button
                  type="button"
                  onClick={() => reviewApplication(selectedApp.id, 'Rejected')}
                  className="px-4 py-2 rounded-lg border border-light-error text-light-error dark:text-dark-error font-label text-sm font-bold whitespace-nowrap hover:bg-light-error/10 transition-colors"
                >
                  Reject
                </button>
              </div>
            </div>

            {/* Private Document Checklist */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-4 border-t border-light-outline-variant/60 dark:border-dark-outline-variant">
              {[
                { key: 'saleDeed' as const, label: 'Sale Deed (Signed PDF)' },
                { key: 'ec15Yr' as const, label: 'Encumbrance Cert (15 Yr)' },
                { key: 'landRecordId' as const, label: 'Land Record / RTC & ID' },
              ].map((doc) => (
                <label
                  key={doc.key}
                  className="p-3.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span className="font-label text-sm font-semibold">
                    {doc.label}
                  </span>
                  <input
                    type="checkbox"
                    checked={selectedApp.verifiedDocs[doc.key]}
                    onChange={() =>
                      toggleApplicationVerifyDoc(selectedApp.id, doc.key)
                    }
                    className="rounded border-light-outline-variant text-success focus:ring-gold"
                  />
                </label>
              ))}
            </div>
          </section>
        )}

        {/* Apartment Project Towers / Floors / Units Manager */}
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-title text-lg font-bold">
              Project Inventory: The Meridian Towers (Tower A)
            </h2>
            <button
              type="button"
              onClick={() => setAddUnitOpen(true)}
              className="px-4 py-2 rounded-lg bg-light-primary-container hover:bg-light-primary text-light-on-primary font-label text-xs font-bold whitespace-nowrap transition-colors"
            >
              Add Unit
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-light-outline-variant dark:border-dark-outline-variant font-label text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  <th className="py-2.5 pr-4">Unit</th>
                  <th className="py-2.5 pr-4">Floor</th>
                  <th className="py-2.5 pr-4">Config</th>
                  <th className="py-2.5 pr-4">Area</th>
                  <th className="py-2.5 pr-4">Price</th>
                  <th className="py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant">
                {units.map((u) => (
                  <tr key={u.id}>
                    <td className="py-3 pr-4 font-mono font-semibold">{u.unit}</td>
                    <td className="py-3 pr-4">{u.floor}</td>
                    <td className="py-3 pr-4">{u.config}</td>
                    <td className="py-3 pr-4 tabular-nums">
                      {u.areaSqFt.toLocaleString('en-IN')} sq ft
                    </td>
                    <td className="py-3 pr-4 font-mono tabular-nums font-semibold">
                      {formatInrCompact(u.price)}
                    </td>
                    <td className="py-3">
                      <select
                        aria-label={`Status for unit ${u.unit}`}
                        value={u.status}
                        onChange={(e) =>
                          updateUnitStatus(
                            u.id,
                            e.target.value as ProjectUnit['status']
                          )
                        }
                        className={`rounded-md border px-2.5 py-1 text-xs font-label font-bold bg-transparent ${
                          u.status === 'Available'
                            ? 'border-success text-success dark:text-emerald-400'
                            : u.status === 'Token Paid'
                            ? 'border-warning text-warning dark:text-amber-400'
                            : 'border-light-outline-variant text-light-on-surface-variant'
                        }`}
                      >
                        <option value="Available">Available</option>
                        <option value="Token Paid">Token Paid</option>
                        <option value="Sold">Sold</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <Modal
        open={addUnitOpen}
        title="Add Apartment Unit"
        subtitle="The Meridian Towers · Whitefield"
        onClose={() => setAddUnitOpen(false)}
      >
        <form onSubmit={handleAddUnit} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-label font-bold">Unit Code</span>
              <input
                required
                value={unitCode}
                onChange={(e) => setUnitCode(e.target.value)}
                className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2 font-mono text-sm"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-label font-bold">Floor</span>
              <input
                required
                value={unitFloor}
                onChange={(e) => setUnitFloor(e.target.value)}
                className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2 text-sm"
              />
            </label>
          </div>
          <label className="flex flex-col gap-1">
            <span className="text-xs font-label font-bold">Configuration &amp; Facing</span>
            <input
              required
              value={unitConfig}
              onChange={(e) => setUnitConfig(e.target.value)}
              className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2 text-sm"
            />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-label font-bold">Area (sq ft)</span>
              <input
                type="number"
                required
                value={unitArea}
                onChange={(e) => setUnitArea(Number(e.target.value))}
                className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2 font-mono text-sm tabular-nums"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-label font-bold">Price (INR)</span>
              <input
                type="number"
                required
                value={unitPrice}
                onChange={(e) => setUnitPrice(Number(e.target.value))}
                className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2 font-mono text-sm tabular-nums"
              />
            </label>
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-light-primary-container text-light-on-primary font-label text-sm font-bold"
          >
            Add Unit to Inventory
          </button>
        </form>
      </Modal>
    </div>
  );
};
