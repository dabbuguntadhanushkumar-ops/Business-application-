import React, { useMemo, useState } from 'react';
import { ArrowLeftRight, Crosshair, MapPin, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatInrCompact } from '../../utils/format';
import { Modal } from '../Modal';
import { PropertyImage } from '../PropertyImage';

export const ExploreView: React.FC = () => {
  const {
    listings,
    compareIds,
    toggleCompare,
    clearCompare,
    openPropertyDetail,
  } = useApp();

  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [city, setCity] = useState('All Cities');
  const [budget, setBudget] = useState('All Budgets');
  const [bhk, setBhk] = useState('Any BHK');
  const [possession, setPossession] = useState('All');
  const [saleType, setSaleType] = useState('New & Resale');
  const [compareOpen, setCompareOpen] = useState(false);
  const [hoveredMapId, setHoveredMapId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return listings.filter((item) => {
      if (item.status !== 'Live') return false;
      if (city !== 'All Cities' && item.city !== city) return false;
      if (budget === 'Under ₹1 Cr' && item.price >= 10000000) return false;
      if (
        budget === '₹1Cr – ₹2Cr' &&
        (item.price < 10000000 || item.price > 20000000)
      )
        return false;
      if (budget === '₹2Cr – ₹5Cr' && item.price <= 20000000) return false;
      if (bhk !== 'Any BHK' && item.bhk !== bhk) return false;
      if (possession !== 'All' && item.possession !== possession) return false;
      if (saleType === 'New Only' && item.saleType !== 'New') return false;
      if (saleType === 'Resale Only' && item.saleType !== 'Resale') return false;
      return true;
    });
  }, [listings, city, budget, bhk, possession, saleType]);

  const comparedItems = useMemo(
    () => listings.filter((item) => compareIds.includes(item.id)),
    [listings, compareIds]
  );

  const activeMapListing = useMemo(
    () => filtered.find((f) => f.id === hoveredMapId) ?? filtered[0] ?? null,
    [filtered, hoveredMapId]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 md:py-8 flex flex-col gap-5">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant/60 dark:border-dark-outline-variant pb-4">
        <div>
          <h1 className="font-headline text-2xl md:text-3xl font-bold text-light-on-surface dark:text-dark-on-surface">
            Explore
          </h1>
          <p className="text-xs md:text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Approximate zone discovery with privacy-protected coordinates
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-light-surface-container dark:bg-dark-surface-container shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-label font-bold transition-colors ${
              viewMode === 'list'
                ? 'bg-light-primary-container text-light-on-primary'
                : 'text-light-on-surface dark:text-dark-on-surface'
            }`}
          >
            List
          </button>
          <button
            type="button"
            onClick={() => setViewMode('map')}
            className={`px-3.5 py-1.5 rounded-md text-xs font-label font-bold transition-colors ${
              viewMode === 'map'
                ? 'bg-light-primary-container text-light-on-primary'
                : 'text-light-on-surface dark:text-dark-on-surface'
            }`}
          >
            Map
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4 grid grid-cols-2 md:grid-cols-5 gap-3">
        <select
          aria-label="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2 text-sm text-light-on-surface dark:text-dark-on-surface"
        >
          <option>All Cities</option>
          <option>Bengaluru</option>
          <option>Hyderabad</option>
          <option>Pune</option>
          <option>Kodagu</option>
        </select>

        <select
          aria-label="Budget"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2 text-sm text-light-on-surface dark:text-dark-on-surface"
        >
          <option>All Budgets</option>
          <option>Under ₹1 Cr</option>
          <option>₹1Cr – ₹2Cr</option>
          <option>₹2Cr – ₹5Cr</option>
        </select>

        <select
          aria-label="BHK"
          value={bhk}
          onChange={(e) => setBhk(e.target.value)}
          className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2 text-sm text-light-on-surface dark:text-dark-on-surface"
        >
          <option>Any BHK</option>
          <option>2 BHK</option>
          <option>3 BHK</option>
          <option>4+ BHK</option>
        </select>

        <select
          aria-label="Possession"
          value={possession}
          onChange={(e) => setPossession(e.target.value)}
          className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2 text-sm text-light-on-surface dark:text-dark-on-surface"
        >
          <option value="All">Any Possession</option>
          <option value="Ready">Ready</option>
          <option value="Under Construction">Under Const.</option>
        </select>

        <select
          aria-label="Status"
          value={saleType}
          onChange={(e) => setSaleType(e.target.value)}
          className="col-span-2 md:col-span-1 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2 text-sm text-light-on-surface dark:text-dark-on-surface"
        >
          <option>New &amp; Resale</option>
          <option>New Only</option>
          <option>Resale Only</option>
        </select>
      </section>

      {/* Compare Bar */}
      <div className="rounded-xl bg-light-secondary-container/40 dark:bg-dark-secondary-container/25 border border-gold px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <ArrowLeftRight
            className="w-4 h-4 text-light-secondary dark:text-dark-secondary shrink-0"
            aria-hidden="true"
          />
          <span className="font-label text-sm font-bold text-light-on-surface dark:text-dark-on-surface truncate">
            {compareIds.length} of 3 selected to compare
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {compareIds.length > 0 && (
            <button
              type="button"
              onClick={clearCompare}
              className="text-xs font-label font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant hover:underline px-2 py-1"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            disabled={compareIds.length < 2}
            onClick={() => setCompareOpen(true)}
            className="px-4 py-1.5 rounded-lg bg-light-primary-container text-light-on-primary font-label text-xs font-bold disabled:opacity-45 disabled:cursor-not-allowed hover:bg-light-primary transition-colors"
          >
            Compare
          </button>
        </div>
      </div>

      {/* Results & Zone Map Layout (2-column on desktop, toggled on mobile) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Map Panel */}
        <section
          className={`${
            viewMode === 'map' ? 'block' : 'hidden lg:block'
          } lg:col-span-5 lg:order-2 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col gap-3`}
        >
          <div className="h-72 md:h-96 rounded-lg bg-light-primary-container/[0.06] dark:bg-dark-surface-container-high relative overflow-hidden border border-light-outline-variant/60 dark:border-dark-outline-variant">
            {/* Subtle topographic grid lines */}
            <svg
              aria-hidden="true"
              className="absolute inset-0 w-full h-full opacity-35 dark:opacity-20"
            >
              <defs>
                <pattern
                  id="zone-grid"
                  width="36"
                  height="36"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 36 0 L 0 0 0 36"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.6"
                    className="text-light-primary-container dark:text-dark-primary"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#zone-grid)" />
              <circle
                cx="62%"
                cy="58%"
                r="62"
                fill="none"
                stroke="#C9A227"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <circle
                cx="50%"
                cy="22%"
                r="52"
                fill="none"
                stroke="#C9A227"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <circle
                cx="74%"
                cy="36%"
                r="48"
                fill="none"
                stroke="#0F2544"
                strokeWidth="1"
                strokeDasharray="4 4"
              />
            </svg>

            {/* Center privacy cue */}
            <div className="absolute bottom-3 left-3 right-3 rounded-lg bg-light-surface-container-lowest/92 dark:bg-dark-surface-container-low/92 backdrop-blur-sm border border-light-outline-variant/70 dark:border-dark-outline-variant px-3 py-2 flex items-center gap-2.5">
              <Crosshair
                className="w-4 h-4 text-light-primary-container dark:text-dark-primary shrink-0"
                aria-hidden="true"
              />
              <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant leading-snug">
                <strong className="text-light-on-surface dark:text-dark-on-surface">
                  Approximate Zone Map.
                </strong>{' '}
                Exact property pins unlock only after site visit confirmation.
              </p>
            </div>

            {/* Interactive Approximate Price Markers */}
            {filtered.map((item) => {
              const isSelected = activeMapListing?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setHoveredMapId(item.id)}
                  style={{ left: `${item.mapX}%`, top: `${item.mapY}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full font-mono text-xs font-semibold tabular-nums shadow-md transition-transform ${
                    isSelected
                      ? 'bg-gold text-light-primary scale-110 z-10'
                      : 'bg-light-primary-container text-light-on-primary hover:scale-105'
                  }`}
                >
                  {formatInrCompact(item.price)}
                </button>
              );
            })}
          </div>

          {activeMapListing && (
            <button
              type="button"
              onClick={() => openPropertyDetail(activeMapListing.id)}
              className="rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-3 flex items-center gap-3 text-left hover:border-gold transition-colors"
            >
              <PropertyImage
                src={activeMapListing.image}
                alt={activeMapListing.shortTitle}
                className="w-16 h-16 rounded-md object-cover shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="font-mono text-xs font-semibold text-light-primary-container dark:text-dark-primary tabular-nums">
                  {activeMapListing.priceDisplay}
                </p>
                <p className="font-title text-sm font-bold text-light-on-surface dark:text-dark-on-surface truncate">
                  {activeMapListing.shortTitle}
                </p>
                <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant inline-flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{activeMapListing.approxZone}</span>
                </p>
              </div>
            </button>
          )}
        </section>

        {/* Results List */}
        <section
          className={`${
            viewMode === 'list' ? 'flex' : 'hidden lg:flex'
          } lg:col-span-7 lg:order-1 flex-col gap-4`}
        >
          {filtered.length === 0 ? (
            <div className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-8 text-center">
              <p className="font-title text-base font-bold text-light-on-surface dark:text-dark-on-surface">
                No listings match these filters
              </p>
              <button
                type="button"
                onClick={() => {
                  setCity('All Cities');
                  setBudget('All Budgets');
                  setBhk('Any BHK');
                  setPossession('All');
                  setSaleType('New & Resale');
                }}
                className="mt-3 px-4 py-2 rounded-lg bg-light-primary-container text-light-on-primary text-xs font-label font-bold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filtered.map((item) => {
              const checked = compareIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-4 flex gap-4 items-center"
                >
                  <button
                    type="button"
                    onClick={() => openPropertyDetail(item.id)}
                    className="shrink-0"
                  >
                    <PropertyImage
                      src={item.image}
                      alt={item.shortTitle}
                      className="w-24 h-24 sm:w-28 sm:h-24 rounded-lg object-cover"
                    />
                  </button>
                  <div className="flex-1 min-w-0 flex flex-col gap-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-sm font-semibold text-light-primary-container dark:text-dark-primary tabular-nums">
                        {formatInrCompact(item.price)}
                      </span>
                      <span className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant hidden sm:inline">
                        {item.areaValue.toLocaleString('en-IN')} {item.areaUnit} · {item.facing}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => openPropertyDetail(item.id)}
                      className="text-left font-title text-base font-bold text-light-on-surface dark:text-dark-on-surface hover:underline truncate"
                    >
                      {item.shortTitle}
                    </button>
                    <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                      {item.approxZone}
                    </p>
                    <div className="flex items-center justify-between pt-1 gap-2">
                      <span className="inline-flex items-center gap-1 font-label text-xs font-semibold text-success dark:text-emerald-400">
                        <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{item.reraId ? 'RERA Approved' : 'Verified'}</span>
                      </span>
                      <label className="inline-flex items-center gap-1.5 font-label text-xs font-semibold cursor-pointer min-h-[32px]">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCompare(item.id)}
                          className="rounded border-light-outline-variant text-light-primary-container focus:ring-gold"
                        />
                        <span>Compare</span>
                      </label>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </section>
      </div>

      {/* Compare Modal */}
      <Modal
        open={compareOpen}
        title="Compare Verified Properties"
        subtitle="Side-by-side comparison of specifications, pricing, and verification status"
        onClose={() => setCompareOpen(false)}
        maxWidthClass="max-w-3xl"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-light-outline-variant dark:border-dark-outline-variant">
                <th className="py-2 pr-4 font-label text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant w-32">
                  Attribute
                </th>
                {comparedItems.map((item) => (
                  <th key={item.id} className="py-2 px-3 font-title font-bold">
                    <PropertyImage
                      src={item.image}
                      alt={item.shortTitle}
                      className="w-full h-24 object-cover rounded-lg mb-2"
                    />
                    <span className="block text-sm leading-tight">
                      {item.shortTitle}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant">
              <tr>
                <td className="py-2.5 pr-4 font-label text-xs font-bold">Price</td>
                {comparedItems.map((item) => (
                  <td
                    key={item.id}
                    className="py-2.5 px-3 font-mono font-semibold text-light-primary-container dark:text-dark-primary tabular-nums"
                  >
                    {formatInrCompact(item.price)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-label text-xs font-bold">Area</td>
                {comparedItems.map((item) => (
                  <td key={item.id} className="py-2.5 px-3 tabular-nums">
                    {item.areaValue.toLocaleString('en-IN')} {item.areaUnit}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-label text-xs font-bold">Facing</td>
                {comparedItems.map((item) => (
                  <td key={item.id} className="py-2.5 px-3">
                    {item.facing}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-label text-xs font-bold">Road Width</td>
                {comparedItems.map((item) => (
                  <td key={item.id} className="py-2.5 px-3 tabular-nums">
                    {item.roadWidthFt} ft
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-label text-xs font-bold">Possession</td>
                {comparedItems.map((item) => (
                  <td key={item.id} className="py-2.5 px-3">
                    {item.possession}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-2.5 pr-4 font-label text-xs font-bold">Verification</td>
                {comparedItems.map((item) => (
                  <td
                    key={item.id}
                    className="py-2.5 px-3 text-success dark:text-emerald-400 font-semibold text-xs"
                  >
                    {item.verifiedChecks.length} checks passed
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </Modal>
    </div>
  );
};
