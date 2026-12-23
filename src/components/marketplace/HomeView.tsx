import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  Building2,
  Search,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PropertyCategory } from '../../types/estate';
import { Modal } from '../Modal';
import { PropertyImage } from '../PropertyImage';
import { ThemeToggle } from '../ThemeToggle';

const CATEGORIES: ('All' | PropertyCategory)[] = [
  'All',
  'Plots',
  'Farmland',
  'Flats',
  'Villas',
  'Commercial',
];

export const HomeView: React.FC = () => {
  const {
    listings,
    savedIds,
    toggleSaved,
    openPropertyDetail,
    setMarketTab,
    submitRequirement,
    setPortal,
    adminAuthenticated,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | PropertyCategory>('All');
  const [reqOpen, setReqOpen] = useState(false);
  const [reqBrief, setReqBrief] = useState('');
  const [reqCity, setReqCity] = useState('Bengaluru');
  const [reqBudget, setReqBudget] = useState('₹1.20 Cr');
  const [reqCategory, setReqCategory] = useState('Flats');

  const liveListings = useMemo(
    () => listings.filter((item) => item.status === 'Live'),
    [listings]
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return liveListings.filter((item) => {
      const catMatch =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.locality.toLowerCase().includes(q) ||
        (item.reraId ?? '').toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [liveListings, searchQuery, selectedCategory]);

  const handleReqSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqBrief.trim()) return;
    submitRequirement({
      brief: reqBrief.trim(),
      budgetLabel: reqBudget.trim() || 'Flexible',
      city: reqCity,
      category: reqCategory,
    });
    setReqBrief('');
    setReqOpen(false);
  };

  return (
    <div>
      {/* Hero Header (Navy banner faithful to Stitch Buyer Home) */}
      <section className="bg-light-primary-container text-light-on-primary">
        <div className="max-w-7xl mx-auto px-4 md:px-6 pt-5 pb-7 md:py-10 flex flex-col gap-5">
          {/* Mobile Brand Header Row */}
          <div className="flex md:hidden items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded bg-gold flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5 text-light-primary" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <span className="font-headline text-xl font-bold text-light-on-primary block leading-tight">
                  EstateBridge
                </span>
                <p className="font-label text-xs text-light-on-primary-container truncate">
                  Bengaluru · Verified Listings
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setPortal(adminAuthenticated ? 'admin' : 'admin-login')}
                className="px-2.5 py-1.5 rounded bg-gold text-light-primary text-xs font-bold whitespace-nowrap"
              >
                Admin
              </button>
              <ThemeToggle inverted />
            </div>
          </div>

          {/* Desktop Editorial Title + Search */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 flex flex-col gap-2">
              <p className="text-xs font-label font-semibold text-gold tracking-wide">
                Bengaluru · Hyderabad · Pune · Kodagu
              </p>
              <h1 className="font-headline text-3xl md:text-[40px] md:leading-[48px] font-bold text-light-on-primary text-balance">
                Verified property listings with private brokerage coordination
              </h1>
              <p className="text-sm md:text-base text-light-on-primary-container max-w-2xl">
                Every title deed, encumbrance certificate, and physical site is checked by our team before listing. Exact pins unlock only after visit confirmation.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-2">
              <div className="relative flex items-center">
                <Search
                  className="w-5 h-5 text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search city, locality, RERA ID, or plot..."
                  aria-label="Search verified listings"
                  className="w-full rounded-lg bg-light-surface-container-lowest text-light-on-surface pl-11 pr-4 py-3 text-sm border-0 focus:ring-2 focus:ring-gold"
                />
              </div>
              <div className="hidden md:flex items-center justify-between text-xs text-light-on-primary-container px-1">
                <span>{liveListings.length} active verified properties</span>
                <button
                  type="button"
                  onClick={() => setMarketTab('explore')}
                  className="inline-flex items-center gap-1 text-gold hover:underline whitespace-nowrap"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open Map &amp; Filters</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8 flex flex-col gap-8">
        {/* Interactive Property Type Filter Controls */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div
            role="tablist"
            aria-label="Property categories"
            className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-lg text-xs font-label font-semibold transition-colors border ${
                    active
                      ? 'bg-light-primary-container text-light-on-primary border-light-primary-container dark:bg-gold dark:text-light-primary dark:border-gold'
                      : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary-container dark:hover:border-dark-primary'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <span className="hidden sm:inline text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            Showing {filtered.length} of {liveListings.length} verified listings
          </span>
        </div>

        {/* Featured & Verified Listings Grid */}
        <section className="flex flex-col gap-5">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="font-headline text-2xl font-semibold text-light-on-surface dark:text-dark-on-surface">
              Featured &amp; Verified
            </h2>
            <button
              type="button"
              onClick={() => setMarketTab('explore')}
              className="text-xs font-label font-semibold text-light-primary-container dark:text-dark-primary hover:underline whitespace-nowrap shrink-0"
            >
              View map &amp; compare
            </button>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-10 text-center flex flex-col items-center gap-3">
              <p className="font-headline text-xl text-light-on-surface dark:text-dark-on-surface">
                No verified listings match your search
              </p>
              <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Clear your filters or post a custom requirement for off-market matches.
              </p>
              <div className="flex items-center gap-3 mt-1">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="px-4 py-2 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant text-sm font-label font-semibold"
                >
                  Reset Filters
                </button>
                <button
                  type="button"
                  onClick={() => setReqOpen(true)}
                  className="px-4 py-2 rounded-lg bg-light-primary-container text-light-on-primary text-sm font-label font-semibold"
                >
                  Post a Requirement
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((listing) => {
                const isSaved = savedIds.includes(listing.id);
                return (
                  <article
                    key={listing.id}
                    className="group rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant/80 dark:border-dark-outline-variant overflow-hidden flex flex-col transition-transform duration-150 hover:-translate-y-0.5"
                  >
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => openPropertyDetail(listing.id)}
                        className="block w-full text-left"
                        aria-label={`View details for ${listing.title}`}
                      >
                        <PropertyImage
                          src={listing.image}
                          alt={listing.title}
                          className="w-full h-48 md:h-52 object-cover"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleSaved(listing.id)}
                        aria-label={isSaved ? 'Remove from saved' : 'Save listing'}
                        className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center transition-colors shadow-sm ${
                          isSaved
                            ? 'bg-gold text-light-primary'
                            : 'bg-white/90 dark:bg-dark-surface-container-high/90 text-light-primary dark:text-dark-on-surface hover:bg-white'
                        }`}
                      >
                        <Bookmark
                          className="w-4 h-4"
                          fill={isSaved ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => openPropertyDetail(listing.id)}
                      className="p-4 flex-1 flex flex-col gap-1.5 text-left"
                    >
                      <div className="flex items-center justify-between gap-2 w-full">
                        <span className="inline-flex items-center gap-1 text-xs font-label font-semibold text-success dark:text-emerald-400">
                          <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{listing.categoryLabel}</span>
                        </span>
                        <span className="font-mono text-sm font-semibold text-light-primary-container dark:text-dark-primary tabular-nums shrink-0">
                          {listing.priceDisplay}
                        </span>
                      </div>
                      <h3 className="font-title text-lg font-bold text-light-on-surface dark:text-dark-on-surface leading-snug group-hover:text-light-primary-container dark:group-hover:text-gold transition-colors">
                        {listing.title}
                      </h3>
                      <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {listing.approxZone} · {listing.highlights}
                      </p>
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Post a Requirement CTA */}
        <section className="rounded-xl bg-light-primary-container text-light-on-primary p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <h2 className="font-headline text-2xl font-bold">
              Nothing matches your exact brief?
            </h2>
            <p className="text-sm text-light-on-primary-container">
              Post a requirement and our team will match off-market and upcoming verified properties for you without sharing your contact number.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setReqOpen(true)}
            className="self-start md:self-center px-5 py-3 rounded-lg bg-gold hover:bg-gold-hover text-light-primary font-label text-sm font-bold whitespace-nowrap shrink-0 transition-colors"
          >
            Post a Requirement
          </button>
        </section>
      </main>

      {/* Post Requirement Modal */}
      <Modal
        open={reqOpen}
        title="Post a Buyer Requirement"
        subtitle="Routed privately to EstateBridge Owner & Staff matching queue"
        onClose={() => setReqOpen(false)}
      >
        <form onSubmit={handleReqSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-label font-bold">What are you looking for?</span>
            <textarea
              required
              rows={3}
              value={reqBrief}
              onChange={(e) => setReqBrief(e.target.value)}
              placeholder="e.g., 3 BHK East facing flat near Whitefield Metro, covered parking"
              className="w-full rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2.5 text-sm"
            />
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-label font-bold">City</span>
              <select
                value={reqCity}
                onChange={(e) => setReqCity(e.target.value)}
                className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2 text-sm"
              >
                <option>Bengaluru</option>
                <option>Hyderabad</option>
                <option>Pune</option>
                <option>Kodagu</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-label font-bold">Property Type</span>
              <select
                value={reqCategory}
                onChange={(e) => setReqCategory(e.target.value)}
                className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2 text-sm"
              >
                <option>Flats</option>
                <option>Plots</option>
                <option>Villas</option>
                <option>Farmland</option>
                <option>Commercial</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-label font-bold">Max Budget</span>
              <input
                type="text"
                value={reqBudget}
                onChange={(e) => setReqBudget(e.target.value)}
                placeholder="₹1.20 Cr"
                className="rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container px-3 py-2 text-sm font-mono tabular-nums"
              />
            </label>
          </div>
          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setReqOpen(false)}
              className="px-4 py-2 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant text-sm font-label font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-light-primary-container text-light-on-primary text-sm font-label font-bold hover:bg-light-primary transition-colors"
            >
              Submit Brief
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
