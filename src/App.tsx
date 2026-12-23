/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ToastHost } from './components/ToastHost';
import { MarketplaceShell } from './components/marketplace/MarketplaceShell';
import { HomeView } from './components/marketplace/HomeView';
import { ExploreView } from './components/marketplace/ExploreView';
import { PropertyDetailView } from './components/marketplace/PropertyDetailView';
import { EnquiriesView } from './components/marketplace/EnquiriesView';
import { SavedView } from './components/marketplace/SavedView';
import { ProfileView } from './components/marketplace/ProfileView';
import { SellerApplyView } from './components/marketplace/SellerApplyView';
import { SignInView } from './components/marketplace/SignInView';
import { AdminLoginView } from './components/admin/AdminLoginView';
import { AdminShell } from './components/admin/AdminShell';
import { AdminDashboardView } from './components/admin/AdminDashboardView';
import { AdminApplicationsView } from './components/admin/AdminApplicationsView';
import { AdminListingsView } from './components/admin/AdminListingsView';
import { AdminPipelineView } from './components/admin/AdminPipelineView';
import { AdminPaymentsView } from './components/admin/AdminPaymentsView';
import { AdminStaffView } from './components/admin/AdminStaffView';
import { AdminSettingsView } from './components/admin/AdminSettingsView';

const EstateBridgeRouter: React.FC = () => {
  const { portal, marketTab, adminSection } = useApp();

  if (portal === 'admin-login') {
    return <AdminLoginView />;
  }

  if (portal === 'admin') {
    return (
      <AdminShell>
        {adminSection === 'dashboard' && <AdminDashboardView />}
        {adminSection === 'applications' && <AdminApplicationsView />}
        {adminSection === 'listings' && <AdminListingsView />}
        {adminSection === 'pipeline' && <AdminPipelineView />}
        {adminSection === 'payments' && <AdminPaymentsView />}
        {adminSection === 'staff' && <AdminStaffView />}
        {adminSection === 'settings' && <AdminSettingsView />}
      </AdminShell>
    );
  }

  return (
    <MarketplaceShell>
      {marketTab === 'home' && <HomeView />}
      {marketTab === 'explore' && <ExploreView />}
      {marketTab === 'detail' && <PropertyDetailView />}
      {marketTab === 'saved' && <SavedView />}
      {marketTab === 'enquiries' && <EnquiriesView />}
      {marketTab === 'profile' && <ProfileView />}
      {marketTab === 'signin' && <SignInView />}
      {(marketTab === 'seller-apply' ||
        marketTab === 'seller-properties' ||
        marketTab === 'seller-offers' ||
        marketTab === 'seller-updates') && <SellerApplyView />}
    </MarketplaceShell>
  );
};

export default function App() {
  return (
    <AppProvider>
      <EstateBridgeRouter />
      <ToastHost />
    </AppProvider>
  );
}
