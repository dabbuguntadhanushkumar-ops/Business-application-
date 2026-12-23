import React, { useState } from 'react';
import {
  ArrowLeft,
  Building2,
  ClipboardCheck,
  CreditCard,
  Kanban,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Shield,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AdminSection } from '../../types/estate';

interface AdminShellProps {
  children: React.ReactNode;
}

const NAV_ITEMS: { id: AdminSection; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
  { id: 'applications', label: 'Applications', icon: <ClipboardCheck className="w-5 h-5" /> },
  { id: 'listings', label: 'Listings', icon: <Building2 className="w-5 h-5" /> },
  { id: 'pipeline', label: 'Lead Pipeline', icon: <Kanban className="w-5 h-5" /> },
  { id: 'payments', label: 'Payments', icon: <CreditCard className="w-5 h-5" /> },
  { id: 'staff', label: 'Staff & Roles', icon: <Shield className="w-5 h-5" /> },
  { id: 'settings', label: 'Settings', icon: <Settings className="w-5 h-5" /> },
];

export const AdminShell: React.FC<AdminShellProps> = ({ children }) => {
  const { adminSection, setAdminSection, setPortal, logoutAdmin, applications } =
    useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const pendingCount = applications.filter(
    (a) => a.status === 'Under Verification'
  ).length;

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full p-6 gap-8">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setAdminSection('dashboard');
              setDrawerOpen(false);
            }}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="w-9 h-9 rounded bg-gold flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5 text-light-primary" aria-hidden="true" />
            </div>
            <span className="font-headline text-xl font-bold text-light-on-primary">
              EstateBridge
            </span>
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation menu"
            className="lg:hidden p-1.5 rounded text-light-on-primary-container hover:text-light-on-primary"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav aria-label="Admin navigation" className="flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const active = adminSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => {
                  setAdminSection(item.id);
                  setDrawerOpen(false);
                }}
                className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-label transition-colors text-left ${
                  active
                    ? 'bg-light-primary text-light-on-primary font-bold'
                    : 'text-light-on-primary-container hover:bg-light-primary/70 hover:text-light-on-primary'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className={active ? 'text-gold' : ''}>{item.icon}</span>
                  <span className="whitespace-nowrap">{item.label}</span>
                </span>
                {item.id === 'applications' && pendingCount > 0 && (
                  <span className="font-mono text-xs tabular-nums text-gold">
                    {pendingCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-3 pt-4 border-t border-light-primary">
        <button
          type="button"
          onClick={() => setPortal('marketplace')}
          className="inline-flex items-center gap-2 text-xs font-label text-light-on-primary-container hover:text-gold transition-colors px-1 py-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Buyer Marketplace</span>
        </button>

        <div className="flex items-center justify-between gap-2 pt-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-full bg-gold text-light-primary flex items-center justify-center font-label text-xs font-bold shrink-0">
              OW
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-label text-xs font-bold text-light-on-primary truncate">
                Owner (Super Admin)
              </span>
              <span className="font-label text-[11px] text-light-on-primary-container">
                2FA Verified
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={logoutAdmin}
            aria-label="Sign out of Admin Console"
            title="Sign out"
            className="p-2 rounded text-light-on-primary-container hover:text-gold transition-colors shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-light-background dark:bg-dark-background text-light-on-background dark:text-dark-on-background">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 min-h-screen bg-light-primary-container text-light-on-primary sticky top-0 h-screen overflow-y-auto">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex bg-black/55"
          onClick={() => setDrawerOpen(false)}
        >
          <aside
            className="w-64 max-w-[80vw] h-full bg-light-primary-container text-light-on-primary overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Compact mobile admin bar */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-light-primary-container text-light-on-primary sticky top-0 z-20">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open admin menu"
            className="inline-flex items-center gap-2 text-sm font-label font-bold"
          >
            <Menu className="w-5 h-5" />
            <span>EstateBridge Control</span>
          </button>
          <button
            type="button"
            onClick={() => setPortal('marketplace')}
            className="text-xs font-label text-gold font-bold"
          >
            Marketplace
          </button>
        </div>

        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </div>
  );
};
