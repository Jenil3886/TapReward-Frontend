export type LoyaltyCardType = "stamps" | "points";

export interface CustomerCardData {
  id: string;
  shopName: string;
  category: string;
  logo: string;

  type: LoyaltyCardType;

  visitsCount?: number;
  targetVisits?: number;

  points?: number;
  targetPoints?: number;

  rewardText?: string;
  expiryDate?: string;
}

export interface StampHistoryItem {
  id: string;
  shop: string;
  activity: string;
  date: string;
  points: string;
}

export type CustomerMobileTab = "home" | "history" | "profile";

export interface HistoryItem {
  id: string;
  shop: string;
  activity: string;
  date: string;
  points: string;
}

export interface CustomerProfileTabProps {
  user: any;
  onLogout: () => void;
}
export interface LoyaltyDetailsViewProps {
  card: {
    id: string;
    shopName: string;
    category: string;
    logo: string;
    visitsCount: number;
    targetVisits: number;
    rewardText: string;
    expiryDate: string;
  };
  onBack: () => void;
}

export interface CustomerData {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar: string;
  vip: boolean;
  totalVisits: number;
  points: number;
  rewardsEarned: number;
  lastVisit: string;
  lastVisitRaw: string;
  joined: string;
  status: "Active" | "Inactive";
  history: Array<{
    id: string;
    activity: string;
    details: string;
    time: string;
    points: string;
  }>;
  transactions: Array<{
    id: string;
    time: string;
    amount: string;
  }>;
}

export type OtpValue = [string, string, string, string];

export interface MerchantInfo {
  name: string;
  category: string;
  description: string;
  coverImage: string;
}
