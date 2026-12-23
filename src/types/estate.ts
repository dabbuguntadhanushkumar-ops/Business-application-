export type PropertyCategory =
  | 'Plots'
  | 'Farmland'
  | 'Flats'
  | 'Villas'
  | 'Commercial';

export type ListingStatus = 'Live' | 'Paused' | 'Under Review' | 'Sold';
export type SaleType = 'New' | 'Resale';
export type PossessionStatus = 'Ready' | 'Under Construction';

export interface PropertyListing {
  id: string;
  title: string;
  shortTitle: string;
  category: PropertyCategory;
  categoryLabel: string;
  city: string;
  locality: string;
  approxZone: string;
  exactPin: string;
  price: number;
  priceDisplay: string;
  negotiable: boolean;
  areaValue: number;
  areaUnit: string;
  bhk?: string;
  facing: string;
  roadWidthFt: number;
  reraId?: string;
  possession: PossessionStatus;
  saleType: SaleType;
  highlights: string;
  image: string;
  verifiedChecks: string[];
  status: ListingStatus;
  featured: boolean;
  badgeTone: 'gold' | 'success' | 'neutral';
  mapX: number;
  mapY: number;
}

export interface SellerApplication {
  id: string;
  title: string;
  propertyType: string;
  city: string;
  locality: string;
  sellerName: string;
  sellerPhone: string;
  areaValue: number;
  areaUnit: string;
  expectedPrice: number;
  negotiable: boolean;
  facing: string;
  roadWidthFt: number;
  exactPin: string;
  commissionPct: number;
  status: 'Under Verification' | 'Changes Requested' | 'Approved' | 'Rejected';
  submittedAt: string;
  docs: {
    saleDeed: boolean;
    ec15Yr: boolean;
    taxPlan: boolean;
    ownerId: boolean;
  };
  verifiedDocs: {
    saleDeed: boolean;
    ec15Yr: boolean;
    landRecordId: boolean;
  };
  notes?: string;
}

export interface ProjectUnit {
  id: string;
  tower: string;
  unit: string;
  floor: string;
  config: string;
  areaSqFt: number;
  price: number;
  status: 'Available' | 'Token Paid' | 'Sold';
}

export type PipelineStage =
  | 'Visit Scheduled'
  | 'Negotiation'
  | 'Token Paid'
  | 'Registration / Closed';

export interface LeadDeal {
  id: string;
  propertyId?: string;
  propertyTitle: string;
  buyerName: string;
  assignedStaff: string;
  stage: PipelineStage;
  subtitle: string;
  value: number;
  tokenPaid?: boolean;
  commissionSettled?: number;
}

export interface SiteVisit {
  id: string;
  propertyId: string;
  propertyTitle: string;
  dateLabel: string;
  timeSlot: string;
  status: 'Confirmed' | 'Pending' | 'Completed';
  exactPin: string;
  coordinatorName: string;
  coordinatorPhone: string;
}

export interface BuyerOffer {
  id: string;
  propertyId: string;
  propertyTitle: string;
  buyerName: string;
  amount: number;
  status: 'Awaiting Approval' | 'Forwarded to Seller' | 'Accepted' | 'Token Paid';
  screenedBy: string;
  createdAt: string;
  tokenAmount: number;
}

export interface RequirementMatch {
  id: string;
  brief: string;
  budgetLabel: string;
  city: string;
  category: string;
  matchedProperty: string;
  buyerName: string;
  status: 'Open' | 'Match Sent';
}

export interface PaymentReceipt {
  id: string;
  receiptNo: string;
  paymentId: string;
  propertyTitle: string;
  amount: number;
  type: 'Booking Fee' | 'Token Payment' | 'Commission';
  date: string;
  method: string;
  status: 'Verified' | 'Settled' | 'Pending';
}

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  initials: string;
  designation: string;
  twoFactorActive: boolean;
  permissions: {
    verifyDocs: boolean;
    manageLeads: boolean;
    payments: boolean;
  };
  revoked: boolean;
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  action: string;
  reference?: string;
  timestamp: string;
}

export interface PlatformSettings {
  commissionPct: number;
  defaultTokenAmount: number;
  privacyShieldEnabled: boolean;
  dpdpRetentionDays: number;
  requireOwnerApprovalForOffers: boolean;
}

export interface UserProfile {
  name: string;
  initials: string;
  phone: string;
  email: string;
  verified: boolean;
  signedIn: boolean;
  dpdpConsentAt: string;
}

export type AppPortal = 'marketplace' | 'admin-login' | 'admin';

export type MarketplaceTab =
  | 'home'
  | 'explore'
  | 'saved'
  | 'enquiries'
  | 'profile'
  | 'detail'
  | 'seller-apply'
  | 'seller-properties'
  | 'seller-offers'
  | 'seller-updates'
  | 'signin';

export type AdminSection =
  | 'dashboard'
  | 'applications'
  | 'listings'
  | 'pipeline'
  | 'payments'
  | 'staff'
  | 'settings';
