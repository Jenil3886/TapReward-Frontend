import React from "react";
import { History } from "lucide-react";
import type { HistoryItem } from "../../../../types/customer.ts";

interface CustomerHistoryTabProps {
  historyLogs: HistoryItem[];
}

export const CustomerHistoryTab: React.FC<CustomerHistoryTabProps> = ({
  historyLogs,
}) => {
  return (
    <div className="space-y-4 text-left pt-6">
      <div>
        <h2 className="text-headline-md font-bold text-primary flex items-center gap-2">
          <History className="w-6 h-6 text-primary" />
          Activity Log
        </h2>
        <p className="text-body-md text-secondary mt-0.5 font-inter">
          Your recent loyalty stamp and reward history.
        </p>
      </div>

      <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-4 divide-y divide-outline-variant/40 shadow-sm">
        {historyLogs.length > 0 ? (
          historyLogs.map((item) => (
            <div
              key={item.id}
              className="py-3.5 first:pt-0 last:pb-0 flex items-center justify-between"
            >
              <div>
                <p className="text-body-md font-bold text-primary">
                  {item.shop}
                </p>
                <p className="text-label-sm text-secondary mt-0.5">
                  {item.date}
                </p>
              </div>
              <div className="text-right">
                <p className="text-label-md font-bold text-primary">
                  {item.activity}
                </p>
                <p className="text-label-sm text-emerald-600 font-bold mt-0.5">
                  {item.points}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-6 text-secondary font-medium">
            No recent activities found.
          </div>
        )}
      </div>
    </div>
  );
};
export default CustomerHistoryTab;
