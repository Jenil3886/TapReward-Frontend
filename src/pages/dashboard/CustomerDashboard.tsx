import React from "react";
import { Home, History, User as UserIcon } from "lucide-react";
import { useCustomerDashboard } from "../../hooks/useCustomerDashboard";
import { loyaltyCards } from "../../data/customer/loyaltyCards";
import { stampHistory } from "../../data/customer/stampHistory";

import CustomerWalletTab from "./components/customer/CustomerWalletTab";
import CustomerHistoryTab from "./components/customer/CustomerHistoryTab";
import CustomerProfileTab from "./components/customer/CustomerProfileTab";
import LoyaltyDetailsView from "./components/customer/LoyaltyDetailsView";
import ScannerModal from "./components/customer/ScannerModal";

export const CustomerDashboard: React.FC = () => {
  const {
    user,
    mobileTab,
    selectedCard,
    setSelectedCard,
    showScannerModal,
    setShowScannerModal,
    handleLogout,
    handleTabChange,
  } = useCustomerDashboard();

  const navigationItems = [
    {
      id: "home" as const,
      label: "Home",
      icon: Home,
    },
    {
      id: "history" as const,
      label: "History",
      icon: History,
    },
    {
      id: "profile" as const,
      label: "Profile",
      icon: UserIcon,
    },
  ];

  return (
    <div className="min-h-screen w-full bg-slate-900 flex items-center justify-center p-0 sm:p-4 font-inter text-on-surface antialiased">
      <div className="relative flex min-h-screen w-full max-w-[390px] flex-col overflow-y-auto border border-slate-200 bg-white pb-20 sm:min-h-[760px] sm:max-h-[800px] sm:rounded-[36px] sm:shadow-2xl">
        {/* Selected Loyalty Card */}
        {selectedCard ? (
          <LoyaltyDetailsView
            card={{
              id: selectedCard.id,
              shopName: selectedCard.shopName,
              category: selectedCard.category,
              logo: selectedCard.logo,
              visitsCount: selectedCard.visitsCount ?? 0,
              targetVisits: selectedCard.targetVisits ?? 5,
              rewardText: selectedCard.rewardText ?? "Free item",
              expiryDate: selectedCard.expiryDate ?? "31 Dec 2024",
            }}
            onBack={() => setSelectedCard(null)}
          />
        ) : (
          <main className="flex-1 px-4 space-y-6">
            {mobileTab === "home" && (
              <CustomerWalletTab
                user={user}
                loyaltyCards={loyaltyCards}
                onSelectCard={setSelectedCard}
                onOpenScanner={() => setShowScannerModal(true)}
              />
            )}

            {mobileTab === "history" && (
              <CustomerHistoryTab historyLogs={stampHistory} />
            )}

            {mobileTab === "profile" && (
              <CustomerProfileTab user={user} onLogout={handleLogout} />
            )}
          </main>
        )}

        {/* Bottom Navigation Bar */}
        <nav className="absolute bottom-0 left-0 right-0 z-50 flex h-[64px] w-full justify-around items-center rounded-t-2xl border-t border-outline-variant/60 bg-white px-4 shadow-lg">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = mobileTab === item.id && !selectedCard;
            return (
              <button
                key={item.id}
                onClick={() => handleTabChange(item.id)}
                className={`flex w-16 flex-col items-center justify-center p-2 rounded-lg transition-colors ${
                  isActive
                    ? "text-[#0F172A] font-bold"
                    : "text-secondary hover:text-[#0F172A]"
                }`}
              >
                <Icon className="w-5 h-5 mb-0.5" />
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* QR Scanner simulation modal popup */}
      {showScannerModal && (
        <ScannerModal onClose={() => setShowScannerModal(false)} />
      )}
    </div>
  );
};

export default CustomerDashboard;
