import React from 'react';
import { useApp } from '../../context/AppContext';
import { formatInrCompact } from '../../utils/format';
import { PropertyImage } from '../PropertyImage';
import { ThemeToggle } from '../ThemeToggle';

export const AdminListingsView: React.FC = () => {
  const { listings, toggleListingStatus, openPropertyDetail } = useApp();

  return (
    <div className="flex flex-col">
      <header className="px-4 md:px-8 py-4 bg-light-surface-container-lowest dark:bg-dark-surface-container-low border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl font-bold">Published Listings</h1>
          <p className="text-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Manage visibility and inspect verified public inventory.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <main className="p-4 md:p-8 max-w-6xl w-full">
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant overflow-x-auto">
          <table className="w-full min-w-[740px] text-left border-collapse text-sm">
            <thead>
              <tr className="bg-light-surface-container-low dark:bg-dark-surface-container border-b border-light-outline-variant dark:border-dark-outline-variant font-label text-xs">
                <th className="px-4 py-3">Property</th>
                <th className="px-4 py-3">City</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant">
              {listings.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <PropertyImage
                        src={item.image}
                        alt={item.shortTitle}
                        className="w-14 h-10 rounded object-cover shrink-0"
                      />
                      <span className="font-title font-bold">{item.shortTitle}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">{item.city}</td>
                  <td className="px-4 py-3 text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {item.category}
                  </td>
                  <td className="px-4 py-3 font-mono font-semibold tabular-nums">
                    {formatInrCompact(item.price)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`font-label text-xs font-bold ${
                        item.status === 'Live'
                          ? 'text-success dark:text-emerald-400'
                          : 'text-warning dark:text-amber-400'
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => openPropertyDetail(item.id)}
                      className="text-xs font-label font-semibold text-light-primary-container dark:text-dark-primary hover:underline mr-4"
                    >
                      Preview
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleListingStatus(item.id)}
                      className="text-xs font-label font-bold text-warning dark:text-amber-400 hover:underline"
                    >
                      {item.status === 'Live' ? 'Pause' : 'Resume'}
                    </button>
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
