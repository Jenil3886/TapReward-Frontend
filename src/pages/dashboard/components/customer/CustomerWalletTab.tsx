import React from "react";
import { Coffee, Info, QrCode } from "lucide-react";
import type { CustomerCardData } from "../../../../types/customer.ts";
interface CustomerWalletTabProps {
  user: any;
  loyaltyCards: CustomerCardData[];
  onSelectCard: (card: CustomerCardData) => void;
  onOpenScanner: () => void;
}

export const CustomerWalletTab: React.FC<CustomerWalletTabProps> = ({
  user,
  loyaltyCards,
  onSelectCard,
  onOpenScanner,
}) => {
  return (
    <>
      {/* Header Profile Greeting */}
      <header className="pt-8 pb-6 text-left">
        <h1 className="text-headline-md font-bold text-primary">
          Hello, {user?.fullName?.split(" ")[0] || "Jenil"}!
        </h1>
        <p className="text-body-md text-secondary mt-1 font-inter">
          Ready for your next reward?
        </p>
      </header>

      {/* Cards List container */}
      <div className="space-y-6">
        {loyaltyCards.map((card) => {
          if (card.type === "stamps") {
            const current = card.visitsCount || 0;
            const target = card.targetVisits || 5;
            const remaining = Math.max(0, target - current);

            return (
              <div
                key={card.id}
                onClick={() => onSelectCard(card)}
                className="bg-surface-container-lowest rounded-2xl p-6 shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.06)] border border-outline-variant text-left relative overflow-hidden transition-all duration-300 hover:shadow-[0px_10px_15px_-3px_rgba(15,23,42,0.1)] cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center overflow-hidden border border-outline-variant shrink-0">
                      <img
                        className="w-full h-full object-cover"
                        alt={card.shopName}
                        src={card.logo}
                      />
                    </div>
                    <div>
                      <h2 className="text-label-md font-bold text-primary group-hover:text-primary-fixed-dim transition-colors">
                        {card.shopName}
                      </h2>
                      <p className="text-label-sm text-secondary uppercase tracking-wider mt-0.5">
                        {card.category}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Stamps Circles Row */}
                <div className="flex justify-between items-center mb-6">
                  <div className="flex gap-2">
                    {/* Filled stamps */}
                    {Array.from({ length: current }).map((_, idx) => (
                      <div
                        key={idx}
                        className="w-10 h-10 rounded-full bg-[#0F172A] flex items-center justify-center shadow-sm"
                      >
                        <Coffee className="w-5 h-5 text-white" />
                      </div>
                    ))}
                    {/* Empty stamps */}
                    {Array.from({ length: remaining }).map((_, idx) => (
                      <div
                        key={idx}
                        className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center border border-dashed border-outline-variant"
                      >
                        <Coffee className="w-5 h-5 text-outline-variant/60" />
                      </div>
                    ))}
                  </div>
                  <span className="text-label-sm text-secondary font-bold shrink-0">
                    {current} / {target} Visits
                  </span>
                </div>

                {/* Bottom info badge */}
                <div className="bg-surface-container-low rounded-xl p-3.5 flex items-center gap-3">
                  <Info className="w-5 h-5 text-primary shrink-0" />
                  <p className="text-label-sm text-on-surface-variant font-medium">
                    {remaining > 0 ? (
                      <>
                        Only {remaining} {remaining === 1 ? "visit" : "visits"}{" "}
                        left to unlock{" "}
                        <span className="text-primary font-bold">
                          {card.rewardText || "Reward"}!
                        </span>
                      </>
                    ) : (
                      <span className="text-emerald-600 font-bold">
                        Reward Unlocked! Show code to cashier.
                      </span>
                    )}
                  </p>
                </div>
              </div>
            );
          } else {
            // Points-based card rendering
            const currentPoints = card.points || 0;
            const targetPoints = card.targetPoints || 200;
            const percentage = Math.min(
              100,
              (currentPoints / targetPoints) * 100,
            );

            return (
              <div
                key={card.id}
                onClick={() => onSelectCard(card)}
                className="bg-surface-container-lowest rounded-2xl p-6 shadow-[0px_4px_6px_-1px_rgba(15,23,42,0.06)] border border-outline-variant text-left relative overflow-hidden transition-all duration-300 hover:shadow-[0px_10px_15px_-3px_rgba(15,23,42,0.1)] cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center overflow-hidden border border-outline-variant shrink-0">
                      <img
                        className="w-full h-full object-cover"
                        alt={card.shopName}
                        src={card.logo}
                      />
                    </div>
                    <div>
                      <h2 className="text-label-md font-bold text-primary group-hover:text-primary-fixed-dim transition-colors">
                        {card.shopName}
                      </h2>
                      <p className="text-label-sm text-secondary uppercase tracking-wider mt-0.5">
                        {card.category}
                      </p>
                    </div>
                  </div>
                  <span className="text-label-sm text-secondary font-bold">
                    {currentPoints} / {targetPoints} Points
                  </span>
                </div>

                {/* Progress bar line */}
                <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden border border-outline-variant/35">
                  <div
                    className="h-full bg-[#0F172A] rounded-full transition-all duration-500"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          }
        })}
      </div>

      {/* Floating Scan Stamp action button */}
      <div className="pt-2">
        <button
          onClick={onOpenScanner}
          className="w-full py-4 bg-[#0F172A] text-white font-bold rounded-xl text-label-md hover:opacity-90 transition-all flex items-center justify-center gap-2 shadow-md active:translate-y-0.5"
        >
          <QrCode className="w-5 h-5" />
          Scan to Collect Stamps
        </button>
      </div>
    </>
  );
};
export default CustomerWalletTab;
