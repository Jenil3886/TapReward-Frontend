export type CampaignStatus = "Active" | "Draft" | "Paused" | "Expired";

export interface CampaignData {
  id: string;
  name: string;
  description: string;
  targetStamps: number;
  rewardType: string;
  validityDays: number;
  status: CampaignStatus;
  estimatedValue?: string;
  terms?: string;
  enrolledCount: number;
  redeemedCount: number;
}
