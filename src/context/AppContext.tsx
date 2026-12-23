import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  SEED_APPLICATIONS,
  SEED_AUDIT_LOGS,
  SEED_LISTINGS,
  SEED_OFFERS,
  SEED_PIPELINE,
  SEED_RECEIPTS,
  SEED_REQUIREMENTS,
  SEED_SETTINGS,
  SEED_STAFF,
  SEED_UNITS,
  SEED_USER,
  SEED_VISITS,
} from '../data/seedData';
import {
  AdminSection,
  AppPortal,
  AuditLogEntry,
  BuyerOffer,
  LeadDeal,
  MarketplaceTab,
  PaymentReceipt,
  PipelineStage,
  PlatformSettings,
  ProjectUnit,
  PropertyCategory,
  PropertyListing,
  RequirementMatch,
  SellerApplication,
  SiteVisit,
  StaffMember,
  UserProfile,
} from '../types/estate';
import { formatInrCompact, formatInrExact, formatTimestampIST } from '../utils/format';

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'info' | 'warning' | 'error';
}

interface StoredState {
  listings: PropertyListing[];
  savedIds: string[];
  compareIds: string[];
  applications: SellerApplication[];
  units: ProjectUnit[];
  pipeline: LeadDeal[];
  visits: SiteVisit[];
  offers: BuyerOffer[];
  requirements: RequirementMatch[];
  receipts: PaymentReceipt[];
  staff: StaffMember[];
  auditLogs: AuditLogEntry[];
  settings: PlatformSettings;
  user: UserProfile;
  workspaceRole: 'buyer' | 'seller';
  adminAuthenticated: boolean;
  darkMode: boolean;
}

const STORAGE_KEY = 'estatebridge_app_state_v1';

const defaultStoredState: StoredState = {
  listings: SEED_LISTINGS,
  savedIds: ['prop-sarjapur-plot', 'prop-tellapur-villa'],
  compareIds: ['prop-sarjapur-plot', 'prop-meridian-towers'],
  applications: SEED_APPLICATIONS,
  units: SEED_UNITS,
  pipeline: SEED_PIPELINE,
  visits: SEED_VISITS,
  offers: SEED_OFFERS,
  requirements: SEED_REQUIREMENTS,
  receipts: SEED_RECEIPTS,
  staff: SEED_STAFF,
  auditLogs: SEED_AUDIT_LOGS,
  settings: SEED_SETTINGS,
  user: SEED_USER,
  workspaceRole: 'buyer',
  adminAuthenticated: false,
  darkMode: false,
};

function loadInitialState(): StoredState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultStoredState;
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      ...defaultStoredState,
      ...parsed,
      settings: { ...SEED_SETTINGS, ...(parsed.settings ?? {}) },
      user: { ...SEED_USER, ...(parsed.user ?? {}) },
    };
  } catch {
    return defaultStoredState;
  }
}

interface AppContextValue extends StoredState {
  portal: AppPortal;
  setPortal: (p: AppPortal) => void;
  marketTab: MarketplaceTab;
  setMarketTab: (t: MarketplaceTab) => void;
  adminSection: AdminSection;
  setAdminSection: (s: AdminSection) => void;
  selectedPropertyId: string;
  openPropertyDetail: (id: string) => void;
  toasts: ToastMessage[];
  notify: (text: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: string) => void;
  toggleDarkMode: () => void;
  setWorkspaceRole: (role: 'buyer' | 'seller') => void;
  toggleSaved: (id: string) => void;
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  submitRequirement: (input: {
    brief: string;
    budgetLabel: string;
    city: string;
    category: string;
  }) => void;
  sendRequirementMatch: (id: string) => void;
  bookSiteVisit: (input: {
    propertyId: string;
    dateLabel: string;
    timeSlot: string;
  }) => void;
  submitOffer: (input: { propertyId: string; amount: number }) => void;
  forwardOfferToSeller: (offerId: string) => void;
  payTokenForOffer: (offerId: string) => void;
  submitSellerApplication: (input: Omit<SellerApplication, 'id' | 'status' | 'submittedAt' | 'verifiedDocs'>) => void;
  toggleApplicationVerifyDoc: (
    appId: string,
    key: keyof SellerApplication['verifiedDocs']
  ) => void;
  reviewApplication: (
    appId: string,
    decision: 'Approved' | 'Changes Requested' | 'Rejected'
  ) => void;
  addProjectUnit: (input: Omit<ProjectUnit, 'id'>) => void;
  updateUnitStatus: (unitId: string, status: ProjectUnit['status']) => void;
  toggleListingStatus: (listingId: string) => void;
  movePipelineStage: (dealId: string, stage: PipelineStage) => void;
  toggleStaffPermission: (
    staffId: string,
    perm: keyof StaffMember['permissions']
  ) => void;
  toggleStaffRevoked: (staffId: string) => void;
  addStaffMember: (input: {
    name: string;
    email: string;
    designation: string;
    permissions: StaffMember['permissions'];
  }) => void;
  updateSettings: (partial: Partial<PlatformSettings>) => void;
  signInUser: (phone: string) => void;
  signOutUser: () => void;
  loginAdmin: () => void;
  logoutAdmin: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, setState] = useState<StoredState>(loadInitialState);
  const [portal, setPortal] = useState<AppPortal>('marketplace');
  const [marketTab, setMarketTab] = useState<MarketplaceTab>('home');
  const [adminSection, setAdminSection] = useState<AdminSection>('dashboard');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>(
    'prop-tellapur-villa'
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.darkMode);
  }, [state.darkMode]);

  const notify = (text: string, tone: ToastMessage['tone'] = 'success') => {
    const id = `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3600);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  const appendAudit = (
    prev: StoredState,
    actor: string,
    action: string,
    reference?: string
  ): AuditLogEntry[] => [
    {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      actor,
      action,
      reference,
      timestamp: formatTimestampIST(),
    },
    ...prev.auditLogs,
  ];

  const toggleDarkMode = () => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const setWorkspaceRole = (role: 'buyer' | 'seller') => {
    setState((prev) => ({ ...prev, workspaceRole: role }));
    if (role === 'seller') {
      setMarketTab('seller-apply');
    } else {
      setMarketTab('home');
    }
  };

  const openPropertyDetail = (id: string) => {
    setSelectedPropertyId(id);
    setPortal('marketplace');
    setMarketTab('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleSaved = (id: string) => {
    setState((prev) => {
      const exists = prev.savedIds.includes(id);
      return {
        ...prev,
        savedIds: exists
          ? prev.savedIds.filter((item) => item !== id)
          : [...prev.savedIds, id],
      };
    });
  };

  const toggleCompare = (id: string) => {
    setState((prev) => {
      if (prev.compareIds.includes(id)) {
        return {
          ...prev,
          compareIds: prev.compareIds.filter((item) => item !== id),
        };
      }
      if (prev.compareIds.length >= 3) {
        notify('You can compare up to 3 properties at a time.', 'warning');
        return prev;
      }
      return { ...prev, compareIds: [...prev.compareIds, id] };
    });
  };

  const clearCompare = () => {
    setState((prev) => ({ ...prev, compareIds: [] }));
  };

  const submitRequirement: AppContextValue['submitRequirement'] = (input) => {
    setState((prev) => ({
      ...prev,
      requirements: [
        {
          id: `req-${Date.now()}`,
          brief: input.brief,
          budgetLabel: input.budgetLabel,
          city: input.city,
          category: input.category,
          matchedProperty: 'Matching against verified inventory',
          buyerName: prev.user.name,
          status: 'Open',
        },
        ...prev.requirements,
      ],
      auditLogs: appendAudit(
        prev,
        prev.user.name,
        `posted buyer requirement: ${input.brief}`
      ),
    }));
    notify('Requirement posted. Our brokerage team will share verified matches.');
  };

  const sendRequirementMatch = (id: string) => {
    setState((prev) => {
      const target = prev.requirements.find((r) => r.id === id);
      return {
        ...prev,
        requirements: prev.requirements.map((r) =>
          r.id === id ? { ...r, status: 'Match Sent' } : r
        ),
        auditLogs: target
          ? appendAudit(prev, 'Owner', `sent curated match for "${target.brief}"`)
          : prev.auditLogs,
      };
    });
    notify('Matched property sent privately to the buyer.');
  };

  const bookSiteVisit: AppContextValue['bookSiteVisit'] = ({
    propertyId,
    dateLabel,
    timeSlot,
  }) => {
    const property = state.listings.find((l) => l.id === propertyId);
    if (!property) return;
    setState((prev) => ({
      ...prev,
      visits: [
        {
          id: `visit-${Date.now()}`,
          propertyId,
          propertyTitle: property.shortTitle,
          dateLabel,
          timeSlot,
          status: 'Confirmed',
          exactPin: property.exactPin,
          coordinatorName: 'Kavya Reddy',
          coordinatorPhone: '+91 80 4120 8890',
        },
        ...prev.visits,
      ],
      pipeline: [
        {
          id: `deal-${Date.now()}`,
          propertyId,
          propertyTitle: property.shortTitle,
          buyerName: prev.user.name,
          assignedStaff: 'Kavya Reddy',
          stage: 'Visit Scheduled',
          subtitle: `Assigned: Kavya · ${dateLabel} ${timeSlot}`,
          value: property.price,
        },
        ...prev.pipeline,
      ],
      auditLogs: appendAudit(
        prev,
        prev.user.name,
        `booked site visit for ${property.shortTitle} (${dateLabel}, ${timeSlot})`
      ),
    }));
    notify('Site visit confirmed. Exact location pin unlocked in Enquiries.');
  };

  const submitOffer: AppContextValue['submitOffer'] = ({ propertyId, amount }) => {
    const property = state.listings.find((l) => l.id === propertyId);
    if (!property) return;
    setState((prev) => ({
      ...prev,
      offers: [
        {
          id: `offer-${Date.now()}`,
          propertyId,
          propertyTitle: property.shortTitle,
          buyerName: prev.user.name,
          amount,
          status: prev.settings.requireOwnerApprovalForOffers
            ? 'Awaiting Approval'
            : 'Forwarded to Seller',
          screenedBy: 'Kavya Reddy',
          createdAt: formatTimestampIST(),
          tokenAmount: prev.settings.defaultTokenAmount,
        },
        ...prev.offers,
      ],
      pipeline: [
        {
          id: `deal-${Date.now()}`,
          propertyId,
          propertyTitle: property.shortTitle,
          buyerName: prev.user.name,
          assignedStaff: 'Kavya Reddy',
          stage: 'Negotiation',
          subtitle: `Offer ${formatInrCompact(amount)} submitted`,
          value: amount,
        },
        ...prev.pipeline,
      ],
      auditLogs: appendAudit(
        prev,
        prev.user.name,
        `submitted offer ${formatInrExact(amount)} on ${property.shortTitle}`
      ),
    }));
    notify('Offer submitted to EstateBridge Owner queue for verification.');
  };

  const forwardOfferToSeller = (offerId: string) => {
    setState((prev) => {
      const offer = prev.offers.find((o) => o.id === offerId);
      if (!offer) return prev;
      return {
        ...prev,
        offers: prev.offers.map((o) =>
          o.id === offerId ? { ...o, status: 'Forwarded to Seller' } : o
        ),
        auditLogs: appendAudit(
          prev,
          'Owner',
          `forwarded offer ${formatInrCompact(offer.amount)} for ${offer.propertyTitle} to seller`
        ),
      };
    });
    notify('Offer forwarded to the seller without exposing buyer phone.');
  };

  const payTokenForOffer = (offerId: string) => {
    const paymentId = `pay_${Math.random().toString(36).slice(2, 9).toUpperCase()}`;
    const receiptNo = `#EB-2026-${String(Math.floor(100 + Math.random() * 899))}`;
    setState((prev) => {
      const offer = prev.offers.find((o) => o.id === offerId);
      if (!offer) return prev;
      const newReceipt: PaymentReceipt = {
        id: `rcpt-${Date.now()}`,
        receiptNo,
        paymentId,
        propertyTitle: offer.propertyTitle,
        amount: offer.tokenAmount,
        type: 'Token Payment',
        date: formatTimestampIST().split(' ').slice(0, 3).join(' '),
        method: 'Razorpay UPI',
        status: 'Verified',
      };
      const updatedPipeline = prev.pipeline.map((deal) =>
        deal.propertyId === offer.propertyId
          ? {
              ...deal,
              stage: 'Token Paid' as PipelineStage,
              subtitle: `${formatInrExact(offer.tokenAmount)} Razorpay Verified`,
              tokenPaid: true,
            }
          : deal
      );
      return {
        ...prev,
        offers: prev.offers.map((o) =>
          o.id === offerId ? { ...o, status: 'Token Paid' } : o
        ),
        receipts: [newReceipt, ...prev.receipts],
        pipeline: updatedPipeline,
        auditLogs: appendAudit(
          prev,
          'Webhook',
          `verified Razorpay token payment (${formatInrExact(offer.tokenAmount)})`,
          paymentId
        ),
      };
    });
    notify(`Token payment verified (${receiptNo}). Receipt added to Enquiries.`);
  };

  const submitSellerApplication: AppContextValue['submitSellerApplication'] = (
    input
  ) => {
    const newId = `APP-${Math.floor(415 + Math.random() * 500)}`;
    setState((prev) => ({
      ...prev,
      applications: [
        {
          ...input,
          id: newId,
          status: 'Under Verification',
          submittedAt: formatTimestampIST(),
          verifiedDocs: {
            saleDeed: false,
            ec15Yr: false,
            landRecordId: false,
          },
        },
        ...prev.applications,
      ],
      auditLogs: appendAudit(
        prev,
        input.sellerName,
        `submitted seller listing application for ${input.title}`,
        `#${newId}`
      ),
    }));
    notify(`Application #${newId} submitted for Owner verification.`);
  };

  const toggleApplicationVerifyDoc: AppContextValue['toggleApplicationVerifyDoc'] =
    (appId, key) => {
      setState((prev) => ({
        ...prev,
        applications: prev.applications.map((app) =>
          app.id === appId
            ? {
                ...app,
                verifiedDocs: {
                  ...app.verifiedDocs,
                  [key]: !app.verifiedDocs[key],
                },
              }
            : app
        ),
      }));
    };

  const reviewApplication: AppContextValue['reviewApplication'] = (
    appId,
    decision
  ) => {
    setState((prev) => {
      const target = prev.applications.find((a) => a.id === appId);
      if (!target) return prev;
      let nextListings = prev.listings;
      if (decision === 'Approved') {
        const categoryMap: Record<string, PropertyCategory> = {
          'Residential Plot': 'Plots',
          'Agricultural Land': 'Farmland',
          'Commercial Land': 'Commercial',
          'Flat / Apartment': 'Flats',
          Villa: 'Villas',
          'Independent House': 'Villas',
          'Commercial Building': 'Commercial',
        };
        const category = categoryMap[target.propertyType] ?? 'Plots';
        const fallbackImage =
          category === 'Farmland'
            ? '/src/assets/images/coorg_coffee_estate_1798025077167.jpg'
            : category === 'Flats'
            ? '/src/assets/images/baner_resale_flat_1798025075941.jpg'
            : category === 'Villas'
            ? '/src/assets/images/tellapur_independent_villa_1798025076556.jpg'
            : '/src/assets/images/sarjapur_corner_plot_1798025075234.jpg';

        const exists = prev.listings.some(
          (l) => l.title.toLowerCase() === target.title.toLowerCase()
        );
        if (!exists) {
          nextListings = [
            {
              id: `prop-${Date.now()}`,
              title: target.title,
              shortTitle: target.title,
              category,
              categoryLabel: 'Docs Verified',
              city: target.city,
              locality: target.locality,
              approxZone: `${target.locality}, ${target.city}`,
              exactPin: target.exactPin,
              price: target.expectedPrice,
              priceDisplay: formatInrCompact(target.expectedPrice),
              negotiable: target.negotiable,
              areaValue: target.areaValue,
              areaUnit: target.areaUnit,
              facing: target.facing,
              roadWidthFt: target.roadWidthFt,
              possession: 'Ready',
              saleType: 'Resale',
              highlights: `${target.facing} Facing · ${target.roadWidthFt}ft Road`,
              image: fallbackImage,
              verifiedChecks: [
                'Sale Deed Checked',
                '15-Yr EC Verified',
                'Tax Receipts Clear',
                'Owner Approved',
              ],
              status: 'Live',
              featured: true,
              badgeTone: 'gold',
              mapX: 45 + Math.floor(Math.random() * 25),
              mapY: 35 + Math.floor(Math.random() * 35),
            },
            ...prev.listings,
          ];
        }
      }
      return {
        ...prev,
        listings: nextListings,
        applications: prev.applications.map((a) =>
          a.id === appId ? { ...a, status: decision } : a
        ),
        auditLogs: appendAudit(
          prev,
          'Owner',
          `${
            decision === 'Approved'
              ? 'approved & published'
              : decision === 'Changes Requested'
              ? 'requested changes on'
              : 'rejected'
          } listing ${target.title}`,
          `#${target.id}`
        ),
      };
    });
    if (decision === 'Approved') {
      notify('Application approved and published to Buyer Marketplace.');
    } else if (decision === 'Changes Requested') {
      notify('Change request sent privately to seller.', 'warning');
    } else {
      notify('Application rejected and recorded in audit log.', 'error');
    }
  };

  const addProjectUnit: AppContextValue['addProjectUnit'] = (input) => {
    setState((prev) => ({
      ...prev,
      units: [{ id: `u-${Date.now()}`, ...input }, ...prev.units],
      auditLogs: appendAudit(
        prev,
        'Owner',
        `added inventory unit ${input.unit} (${input.tower}) at ${formatInrCompact(input.price)}`
      ),
    }));
    notify(`Unit ${input.unit} added to project inventory.`);
  };

  const updateUnitStatus: AppContextValue['updateUnitStatus'] = (
    unitId,
    status
  ) => {
    setState((prev) => {
      const target = prev.units.find((u) => u.id === unitId);
      return {
        ...prev,
        units: prev.units.map((u) => (u.id === unitId ? { ...u, status } : u)),
        auditLogs: target
          ? appendAudit(prev, 'Owner', `updated unit ${target.unit} status to ${status}`)
          : prev.auditLogs,
      };
    });
    notify(`Unit status updated to ${status}.`, 'info');
  };

  const toggleListingStatus = (listingId: string) => {
    setState((prev) => {
      const target = prev.listings.find((l) => l.id === listingId);
      if (!target) return prev;
      const nextStatus = target.status === 'Live' ? 'Paused' : 'Live';
      return {
        ...prev,
        listings: prev.listings.map((l) =>
          l.id === listingId ? { ...l, status: nextStatus } : l
        ),
        auditLogs: appendAudit(
          prev,
          'Owner',
          `${nextStatus === 'Live' ? 'resumed' : 'paused'} listing ${target.shortTitle}`
        ),
      };
    });
    notify('Listing visibility updated.');
  };

  const movePipelineStage = (dealId: string, stage: PipelineStage) => {
    setState((prev) => {
      const target = prev.pipeline.find((d) => d.id === dealId);
      if (!target) return prev;
      const commission =
        stage === 'Registration / Closed'
          ? Math.round((target.value * prev.settings.commissionPct) / 100)
          : target.commissionSettled;
      return {
        ...prev,
        pipeline: prev.pipeline.map((d) =>
          d.id === dealId
            ? {
                ...d,
                stage,
                commissionSettled: commission,
                tokenPaid: stage === 'Token Paid' || d.tokenPaid,
              }
            : d
        ),
        auditLogs: appendAudit(
          prev,
          'Owner',
          `moved deal "${target.propertyTitle}" to ${stage}`
        ),
      };
    });
    notify(`Deal moved to ${stage}.`);
  };

  const toggleStaffPermission: AppContextValue['toggleStaffPermission'] = (
    staffId,
    perm
  ) => {
    setState((prev) => {
      const member = prev.staff.find((s) => s.id === staffId);
      if (!member) return prev;
      const nextVal = !member.permissions[perm];
      return {
        ...prev,
        staff: prev.staff.map((s) =>
          s.id === staffId
            ? { ...s, permissions: { ...s.permissions, [perm]: nextVal } }
            : s
        ),
        auditLogs: appendAudit(
          prev,
          'Owner',
          `${nextVal ? 'granted' : 'revoked'} ${perm} permission for ${member.name}`
        ),
      };
    });
  };

  const toggleStaffRevoked = (staffId: string) => {
    setState((prev) => {
      const member = prev.staff.find((s) => s.id === staffId);
      if (!member) return prev;
      const nextRevoked = !member.revoked;
      return {
        ...prev,
        staff: prev.staff.map((s) =>
          s.id === staffId ? { ...s, revoked: nextRevoked } : s
        ),
        auditLogs: appendAudit(
          prev,
          'Owner',
          `${nextRevoked ? 'revoked console access for' : 'restored console access for'} ${member.name}`
        ),
      };
    });
    notify('Staff access updated in real time.', 'info');
  };

  const addStaffMember: AppContextValue['addStaffMember'] = (input) => {
    const parts = input.name.trim().split(/\s+/);
    const initials = (
      (parts[0]?.[0] ?? 'S') + (parts[1]?.[0] ?? parts[0]?.[1] ?? '')
    ).toUpperCase();
    setState((prev) => ({
      ...prev,
      staff: [
        ...prev.staff,
        {
          id: `staff-${Date.now()}`,
          name: input.name.trim(),
          email: input.email.trim(),
          initials,
          designation: input.designation.trim(),
          twoFactorActive: false,
          permissions: input.permissions,
          revoked: false,
        },
      ],
      auditLogs: appendAudit(
        prev,
        'Owner',
        `added staff member ${input.name.trim()} (${input.designation.trim()})`
      ),
    }));
    notify(`${input.name.trim()} invited with 2FA onboarding required.`);
  };

  const updateSettings = (partial: Partial<PlatformSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
      auditLogs: appendAudit(prev, 'Owner', 'updated brokerage console settings'),
    }));
    notify('Settings saved.');
  };

  const signInUser = (phone: string) => {
    setState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        phone: `+91 ${phone}`,
        signedIn: true,
        verified: true,
        dpdpConsentAt: formatTimestampIST(),
      },
      auditLogs: appendAudit(prev, prev.user.name, 'verified mobile OTP with DPDP consent'),
    }));
    setMarketTab('home');
    notify('Signed in successfully with DPDP consent recorded.');
  };

  const signOutUser = () => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, signedIn: false },
    }));
    setMarketTab('signin');
  };

  const loginAdmin = () => {
    setState((prev) => ({
      ...prev,
      adminAuthenticated: true,
      auditLogs: appendAudit(prev, 'Owner', 'authenticated Admin Console with 2FA (AAL2)'),
    }));
    setPortal('admin');
    setAdminSection('dashboard');
    notify('2FA verified. Welcome to EstateBridge Control.');
  };

  const logoutAdmin = () => {
    setState((prev) => ({ ...prev, adminAuthenticated: false }));
    setPortal('marketplace');
    setMarketTab('home');
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        portal,
        setPortal,
        marketTab,
        setMarketTab,
        adminSection,
        setAdminSection,
        selectedPropertyId,
        openPropertyDetail,
        toasts,
        notify,
        dismissToast,
        toggleDarkMode,
        setWorkspaceRole,
        toggleSaved,
        toggleCompare,
        clearCompare,
        submitRequirement,
        sendRequirementMatch,
        bookSiteVisit,
        submitOffer,
        forwardOfferToSeller,
        payTokenForOffer,
        submitSellerApplication,
        toggleApplicationVerifyDoc,
        reviewApplication,
        addProjectUnit,
        updateUnitStatus,
        toggleListingStatus,
        movePipelineStage,
        toggleStaffPermission,
        toggleStaffRevoked,
        addStaffMember,
        updateSettings,
        signInUser,
        signOutUser,
        loginAdmin,
        logoutAdmin,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
