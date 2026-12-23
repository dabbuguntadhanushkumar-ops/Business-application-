import React from 'react';
import { Bookmark, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatInrCompact } from '../../utils/format';
import { PropertyImage } from '../PropertyImage';

export const SavedView: React.FC = () => {
  const { listings, savedIds, toggleSaved, openPropertyDetail, setMarketTab } =
    useApp();

  const savedListings = listings.filter((item) => savedIds.includes(item.id));

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-5 md:py-8 flex flex-col gap-6">
      <header className="border-b border-light-outline-variant/60 dark:border-dark-outline-variant pb-4">
        <h1 className="font-headline text-2xl md:text-3xl font-bold text-light-on-surface dark:text-dark-on-surface">
          Saved Properties
        </h1>
        <p className="text-xs md:text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
          {savedListings.length} shortlisted verified listings
        </p>
      </header>

      {savedListings.length === 0 ? (
        <div className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-10 text-center flex flex-col items-center gap-3">
          <Bookmark className="w-8 h-8 text-gold" aria-hidden="true" />
          <p className="font-headline text-xl font-bold">No saved listings yet</p>
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
            Shortlist verified plots, flats, farmland, or villas to compare them and schedule site visits later.
          </p>
          <button
            type="button"
            onClick={() => setMarketTab('explore')}
            className="mt-1 px-5 py-2.5 rounded-lg bg-light-primary-container text-light-on-primary text-sm font-label font-bold"
          >
            Browse Listings
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedListings.map((item) => (
            <article
              key={item.id}
              className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden flex flex-col"
            >
              <div className="relative">
                <button
                  type="button"
                  onClick={() => openPropertyDetail(item.id)}
                  className="block w-full"
                >
                  <PropertyImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-48 object-cover"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => toggleSaved(item.id)}
                  aria-label="Remove from saved"
                  className="absolute top-3 right-3 w-10 h-10 rounded-full bg-gold text-light-primary flex items-center justify-center shadow-sm"
                >
                  <Bookmark className="w-4 h-4" fill="currentColor" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => openPropertyDetail(item.id)}
                className="p-4 text-left flex flex-col gap-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-xs font-label font-semibold text-success dark:text-emerald-400">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{item.categoryLabel}</span>
                  </span>
                  <span className="font-mono text-sm font-semibold text-light-primary-container dark:text-dark-primary tabular-nums">
                    {formatInrCompact(item.price)}
                  </span>
                </div>
                <h2 className="font-title text-base font-bold text-light-on-surface dark:text-dark-on-surface">
                  {item.title}
                </h2>
                <p className="text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {item.approxZone}
                </p>
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
