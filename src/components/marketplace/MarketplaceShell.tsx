import React from 'react';
import {
  Bell,
  Bookmark,
  Building2,
  Compass,
  Home,
  MessageSquare,
  PlusCircle,
  Tag,
  User,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { MarketplaceTab } from '../../types/estate';
import { ThemeToggle } from '../ThemeToggle';

interface MarketplaceShellProps {
  children: React.ReactNode;
}

export const MarketplaceShell: React.FC<MarketplaceShellProps> = ({
  children,
}) => {
  const {
    marketTab,
    setMarketTab,
    workspaceRole,
    setWorkspaceRole,
    setPortal,
    adminAuthenticated,
  } = useApp();

  const buyerNav: { id: MarketplaceTab; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <Home className="w-5 h-5" /> },
    { id: 'explore', label: 'Explore', icon: <Compass className="w-5 h-5" /> },
    { id: 'saved', label: 'Saved', icon: <Bookmark className="w-5 h-5" /> },
    { id: 'enquiries', label: 'Enquiries', icon: <MessageSquare className="w-5 h-5" /> },
    { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5" /> },
  ];

  const sellerNav: { id: MarketplaceTab; label: string; icon: React.ReactNode }[] = [
    { id: 'seller-properties', label: 'Properties', icon: <Building2 className="w-5 h-5" /> },
    { id: 'seller-apply', label: 'Apply', icon: <PlusCircle className="w-5 h-5" /> },
    { id: 'seller-offers', label: 'Offers', icon: <Tag className="w-5 h-5" /> },
    { id: 'seller-updates', label: 'Updates', icon: <Bell className="w-5 h-5" /> },
    { id: 'profile', label: 'Profile', icon: <User className="w-5 h-5" /> },
  ];

  const activeNav = workspaceRole === 'seller' ? sellerNav : buyerNav;

  const handleOpenAdmin = () => {
    setPortal(adminAuthenticated ? 'admin' : 'admin-login');
  };

  if (marketTab === 'signin') {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background">
      {/* Desktop Top Navigation (Strict 3-Zone Contract) */}
      <header className="hidden md:block sticky top-0 z-30 bg-light-primary-container text-light-on-primary border-b border-light-primary/60">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              setWorkspaceRole('buyer');
              setMarketTab('home');
            }}
            className="font-headline text-2xl font-bold tracking-tight text-light-on-primary whitespace-nowrap shrink-0 hover:text-gold transition-colors"
          >
            EstateBridge
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-6 text-sm font-label"
          >
            {(workspaceRole === 'seller'
              ? [
                  { id: 'seller-properties' as MarketplaceTab, label: 'Properties' },
                  { id: 'seller-apply' as MarketplaceTab, label: 'Apply' },
                  { id: 'seller-offers' as MarketplaceTab, label: 'Offers' },
                  { id: 'seller-updates' as MarketplaceTab, label: 'Updates' },
                  { id: 'profile' as MarketplaceTab, label: 'Profile' },
                ]
              : [
                  { id: 'home' as MarketplaceTab, label: 'Home' },
                  { id: 'explore' as MarketplaceTab, label: 'Explore' },
                  { id: 'saved' as MarketplaceTab, label: 'Saved' },
                  { id: 'enquiries' as MarketplaceTab, label: 'Enquiries' },
                  { id: 'profile' as MarketplaceTab, label: 'Profile' },
                ]
            ).map((item) => {
              const isActive =
                marketTab === item.id ||
                (item.id === 'explore' && marketTab === 'detail');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMarketTab(item.id)}
                  className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    isActive
                      ? 'border-gold text-light-on-primary font-bold'
                      : 'border-transparent text-light-on-primary-container hover:text-light-on-primary hover:border-light-on-primary-container/50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary action + compact theme toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <ThemeToggle inverted />
            <button
              type="button"
              onClick={handleOpenAdmin}
              className="px-4 py-2 rounded bg-gold hover:bg-gold-hover text-light-primary font-label text-xs font-bold whitespace-nowrap shrink-0 transition-colors"
            >
              Admin Console
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 pb-20 md:pb-8">{children}</div>

      {/* Desktop Footer */}
      <footer className="hidden md:block border-t border-light-outline-variant/60 dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
          <p>
            EstateBridge Brokerage · Verified Listings in Bengaluru, Hyderabad, Pune &amp; Kodagu · DPDP Act 2023 Compliant
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setWorkspaceRole(workspaceRole === 'buyer' ? 'seller' : 'buyer')}
              className="hover:text-light-primary-container dark:hover:text-dark-primary transition-colors"
            >
              Switch to {workspaceRole === 'buyer' ? 'Seller' : 'Buyer'} Mode
            </button>
            <button
              type="button"
              onClick={() => setMarketTab('signin')}
              className="hover:text-light-primary-container dark:hover:text-dark-primary transition-colors"
            >
              Mobile OTP Sign In
            </button>
            <button
              type="button"
              onClick={handleOpenAdmin}
              className="hover:text-light-primary-container dark:hover:text-dark-primary transition-colors"
            >
              Owner &amp; Staff Portal
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Tab Bar (Faithful to Stitch Buyer/Seller Tab Bar) */}
      <nav
        aria-label={workspaceRole === 'seller' ? 'Seller navigation' : 'Buyer navigation'}
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-low/95 backdrop-blur-md border-t border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-5 h-16 px-1"
      >
        {activeNav.map((item) => {
          const isActive =
            marketTab === item.id ||
            (item.id === 'home' && marketTab === 'detail');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setMarketTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 min-h-[44px] transition-colors ${
                isActive
                  ? 'text-light-primary-container dark:text-dark-primary font-bold'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              {item.icon}
              <span className="text-[11px] leading-tight whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
