import React, { useState } from "react";
import Card from "../../../components/Card";

import {
  Plus,
  Star,
  Gift,
  Users,
  TrendingUp,
  Pencil,
  Pause,
  Play,
  Copy,
  Coffee,
  Cake,
  Tag,
  Trash2,
} from "lucide-react";
import type { CampaignData } from "../../../types/campaign.ts";

interface CampaignListProps {
  campaigns: CampaignData[];
  onCreateNew: () => void;
  onEdit: (campaign: CampaignData) => void;
  onToggleStatus: (campaignId: string) => void;
  onDuplicate: (campaign: CampaignData) => void;
  onDelete?: (campaignId: string) => void;
}

export const CampaignList: React.FC<CampaignListProps> = ({
  campaigns,
  onCreateNew,
  onEdit,
  onToggleStatus,
  onDuplicate,
  onDelete,
}) => {
  const [activeFilter, setActiveFilter] = useState<
    "Active" | "Draft" | "Paused" | "Expired"
  >("Active");

  const filteredCampaigns = campaigns.filter((c) => c.status === activeFilter);

  // Helper to choose campaign icon dynamically
  const getCampaignIcon = (name: string) => {
    const lower = name.toLowerCase();
    if (
      lower.includes("coffee") ||
      lower.includes("latte") ||
      lower.includes("drink")
    ) {
      return <Coffee className="w-5 h-5 text-secondary" />;
    }
    if (
      lower.includes("birthday") ||
      lower.includes("cake") ||
      lower.includes("treat")
    ) {
      return <Cake className="w-5 h-5 text-secondary" />;
    }
    return <Tag className="w-5 h-5 text-secondary" />;
  };

  return (
    <div className="space-y-6 text-left">
      {/* List Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-headline-lg font-bold text-primary tracking-tight">
            Rewards
          </h2>
          <p className="text-body-md text-secondary mt-1">
            Create and manage loyalty rewards.
          </p>
        </div>
        <button
          onClick={onCreateNew}
          className="w-auto px-4 py-2.5 bg-[#0F172A] hover:bg-[#0F172A]/90 text-white rounded-lg text-label-md font-bold hover:-translate-y-0.5 active:translate-y-0 shadow-[0_2px_4px_rgba(15,23,42,0.05)] hover:shadow-[0_4px_6px_rgba(15,23,42,0.1)] transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Create Reward
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 border border-outline-variant flex flex-col justify-between">
          <div className="text-on-surface-variant text-[11px] font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Star className="w-4 h-4 text-secondary" />
            Active Rewards
          </div>
          <div className="text-headline-lg font-bold text-primary mt-1">
            {campaigns.filter((c) => c.status === "Active").length}
          </div>
        </Card>

        <Card className="p-5 border border-outline-variant flex flex-col justify-between">
          <div className="text-on-surface-variant text-[11px] font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Gift className="w-4 h-4 text-secondary" />
            Total Redemptions
          </div>
          <div className="text-headline-lg font-bold text-primary mt-1">
            {campaigns.reduce((acc, c) => acc + c.redeemedCount, 0)}
          </div>
        </Card>

        <Card className="p-5 border border-outline-variant flex flex-col justify-between">
          <div className="text-on-surface-variant text-[11px] font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Users className="w-4 h-4 text-secondary" />
            Customers Enrolled
          </div>
          <div className="text-headline-lg font-bold text-primary mt-1">
            {campaigns.reduce((acc, c) => acc + c.enrolledCount, 0)}
          </div>
        </Card>

        <Card className="p-5 border border-outline-variant flex flex-col justify-between">
          <div className="text-on-surface-variant text-[11px] font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-secondary" />
            Active Campaigns
          </div>
          <div className="text-headline-lg font-bold text-primary mt-1">
            {campaigns.length}
          </div>
        </Card>
      </div>

      {/* Filter Tabs */}
      <div className="border-b border-outline-variant flex gap-6 pb-px">
        {(["Active", "Draft", "Paused", "Expired"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={`py-3 px-1 text-label-md font-bold border-b-2 transition-all ${
              activeFilter === tab
                ? "border-primary text-primary"
                : "border-transparent text-secondary hover:text-primary"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredCampaigns.map((campaign) => (
          <div
            key={campaign.id}
            className="bg-surface-container-lowest rounded-xl border border-outline-variant p-5 hover:shadow-md transition-all duration-300 flex flex-col justify-between min-h-[280px] relative"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 bg-surface-container-low rounded-lg flex items-center justify-center border border-outline-variant">
                  {getCampaignIcon(campaign.name)}
                </div>
                <span
                  className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full ${
                    campaign.status === "Active"
                      ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                      : campaign.status === "Paused"
                        ? "bg-[#ffdad6] text-[#93000a] border border-[#ffdad6]"
                        : "bg-surface-container text-secondary border border-outline-variant"
                  }`}
                >
                  {campaign.status}
                </span>
              </div>

              {/* Campaign Meta */}
              <h4 className="text-headline-md font-bold text-primary mt-4 line-clamp-1">
                {campaign.name}
              </h4>
              <p className="text-label-sm text-secondary font-semibold mt-1">
                {campaign.rewardType === "Visit-based"
                  ? `Visit ${campaign.targetStamps} times, Get 1 Free`
                  : `Redeem with ${campaign.targetStamps} points`}
              </p>

              {/* Mid counts */}
              <div className="grid grid-cols-2 border-t border-outline-variant/30 mt-6 pt-4 text-center">
                <div className="border-r border-outline-variant/30">
                  <p className="text-[10px] uppercase font-bold text-secondary tracking-wider">
                    Enrolled
                  </p>
                  <p className="text-body-lg font-bold text-primary mt-0.5">
                    {campaign.enrolledCount}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-secondary tracking-wider">
                    Redeemed
                  </p>
                  <p className="text-body-lg font-bold text-primary mt-0.5">
                    {campaign.redeemedCount}
                  </p>
                </div>
              </div>
            </div>

            {/* Card Footer Actions */}
            <div className="flex items-center justify-end gap-2 border-t border-outline-variant/30 pt-3 mt-4">
              <button
                onClick={() => onEdit(campaign)}
                className="p-2 hover:bg-surface-container rounded-lg text-secondary hover:text-primary transition-colors"
                title="Edit Rules"
              >
                <Pencil className="w-4.5 h-4.5" />
              </button>
              <button
                onClick={() => onToggleStatus(campaign.id)}
                className="p-2 hover:bg-surface-container rounded-lg text-secondary hover:text-primary transition-colors"
                title={
                  campaign.status === "Active"
                    ? "Pause Campaign"
                    : "Resume Campaign"
                }
              >
                {campaign.status === "Active" ? (
                  <Pause className="w-4.5 h-4.5" />
                ) : (
                  <Play className="w-4.5 h-4.5" />
                )}
              </button>
              <button
                onClick={() => onDuplicate(campaign)}
                className="p-2 hover:bg-surface-container rounded-lg text-secondary hover:text-primary transition-colors"
                title="Duplicate Campaign"
              >
                <Copy className="w-4.5 h-4.5" />
              </button>
              {onDelete && (
                <button
                  onClick={() => onDelete(campaign.id)}
                  className="p-2 hover:bg-[#ffdad6] rounded-lg text-rose-600 transition-colors"
                  title="Delete Campaign"
                >
                  <Trash2 className="w-4.5 h-4.5" />
                </button>
              )}
            </div>
          </div>
        ))}
        {filteredCampaigns.length === 0 && (
          <div className="col-span-full py-16 text-center text-secondary font-medium">
            No {activeFilter.toLowerCase()} loyalty rewards found.
          </div>
        )}
      </div>
    </div>
  );
};
export default CampaignList;
