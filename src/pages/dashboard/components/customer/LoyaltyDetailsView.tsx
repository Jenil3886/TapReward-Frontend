import React from "react";
import {
  ChevronLeft,
  Info,
  Gift,
  ChevronRight,
  Store,
  Coffee,
} from "lucide-react";
import type { LoyaltyDetailsViewProps } from "../../../../types/customer.ts";

export const LoyaltyDetailsView: React.FC<LoyaltyDetailsViewProps> = ({
  card,
  onBack,
}) => {
  const remaining = card.targetVisits - card.visitsCount;

  // Recent activity mock data based on the visits count
  const activityLogs = [
    {
      id: "1",
      title: `Visit #${card.visitsCount}`,
      time: "2 hours ago",
      badge: "+1 Visit",
    },
    {
      id: "2",
      title: `Visit #${card.visitsCount - 1}`,
      time: "3 days ago",
      badge: "+1 Visit",
    },
    {
      id: "3",
      title: `Visit #${card.visitsCount - 2}`,
      time: "1 week ago",
      badge: "+1 Visit",
    },
  ].slice(0, card.visitsCount);

  return (
    <div className="flex-1 flex flex-col w-full bg-surface-container-low min-h-screen text-left">
      {/* Detail Header bar */}
      <header className="h-[64px] px-4 flex items-center justify-between bg-white border-b border-outline-variant shrink-0">
        <button
          onClick={onBack}
          className="p-2 -ml-2 text-primary hover:bg-surface-container rounded-full transition-colors flex items-center justify-center"
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
        </button>
        <span className="text-body-lg font-bold text-primary tracking-tight font-inter">
          {card.shopName}
        </span>
        <button className="p-2 -mr-2 text-primary hover:bg-surface-container rounded-full transition-colors flex items-center justify-center">
          <Info className="w-5 h-5" />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-4 space-y-6">
        {/* Card details wrapper */}
        <div className="bg-white rounded-2xl p-6 border border-outline-variant shadow-sm space-y-6">
          {/* Logo & Category details */}
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-20 h-20 rounded-full overflow-hidden border border-outline-variant shadow-inner shrink-0">
              <img
                className="w-full h-full object-cover"
                alt={card.shopName}
                src={card.logo}
              />
            </div>
            <div>
              <h2 className="text-headline-md font-bold text-primary">
                {card.shopName}
              </h2>
              <p className="text-label-sm text-secondary font-medium mt-0.5">
                {card.category}
              </p>
            </div>
          </div>

          {/* Progress Capsule container */}
          <div className="bg-surface-container-low rounded-2xl p-5 border border-outline-variant/30">
            <div className="flex justify-between items-center mb-5">
              <span className="text-headline-md font-bold text-primary">
                {card.visitsCount} Visits
              </span>
              {remaining > 0 ? (
                <span className="text-[12px] px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full font-bold">
                  {remaining} {remaining === 1 ? "visit" : "visits"} remaining
                </span>
              ) : (
                <span className="text-[12px] px-3 py-1 bg-emerald-100 text-[#137333] rounded-full font-bold">
                  Reward Ready!
                </span>
              )}
            </div>

            {/* Checkmark Stamp circles row */}
            <div className="flex gap-3 justify-center items-center">
              {Array.from({ length: card.targetVisits }).map((_, index) => {
                const isStamped = index < card.visitsCount;
                return (
                  <div key={index}>
                    {isStamped ? (
                      <div className="w-11 h-11 rounded-full bg-[#0F172A] flex items-center justify-center shadow-md">
                        <span className="text-white text-lg font-bold">✓</span>
                      </div>
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-surface-container flex items-center justify-center border border-dashed border-outline-variant">
                        <Coffee className="w-5 h-5 text-outline-variant" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Reward expiration banner */}
          <div className="border border-outline-variant rounded-2xl p-4 flex items-center justify-between hover:bg-surface-container-lowest transition-colors cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#0f172a] flex items-center justify-center shadow-sm shrink-0">
                <Gift className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-label-md font-bold text-primary">
                  Current Reward: {card.rewardText}
                </p>
                <p className="text-[12px] text-secondary font-semibold mt-0.5">
                  Exp: {card.expiryDate}
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-secondary" />
          </div>
        </div>

        {/* Recent activity block */}
        <div className="space-y-3">
          <h3 className="text-label-sm font-bold text-secondary uppercase tracking-wider">
            Recent Activity
          </h3>

          <div className="bg-white border border-outline-variant rounded-2xl p-4 divide-y divide-outline-variant/40 shadow-sm">
            {activityLogs.map((activity) => (
              <div
                key={activity.id}
                className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-secondary border border-outline-variant/30 shrink-0">
                    <Store className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-body-md font-bold text-primary">
                      {activity.title}
                    </p>
                    <p className="text-label-sm text-secondary mt-0.5">
                      {activity.time}
                    </p>
                  </div>
                </div>
                <span className="text-[12px] px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full font-bold">
                  {activity.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default LoyaltyDetailsView;
