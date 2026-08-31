import React, { useState, useEffect, useCallback } from "react";
import Card from "../../../components/Card";
import {
  ArrowLeft,
  PlusCircle,
  FileText,
  Store,
  Clock,
  Check,
  Coffee,
  Star,
} from "lucide-react";
import api from "../../../config/api";
import type { CustomerData } from "../../../types/customer.ts";

interface CustomerProfileProps {
  customer: CustomerData;
  onBack: () => void;
  onAdjustPoints: (id: string) => void;
}

export const CustomerProfile: React.FC<CustomerProfileProps> = ({
  customer: initialCustomer,
  onBack,
  onAdjustPoints,
}) => {
  const [profile, setProfile] = useState<any>(initialCustomer);
  const [loading, setLoading] = useState(false);

  const fetchProfileDetails = useCallback(async () => {
    try {
      setLoading(true);
      const res = await api.get(`/customers/${initialCustomer.id}`);
      if (res.data?.data?.customer) {
        const c = res.data.data.customer;
        setProfile({
          id: c.id,
          name: c.fullName,
          phone: c.phone,
          email: c.email || "",
          avatar: "",
          vip: c.vip || false,
          totalVisits: c.totalVisits || 0,
          points: c.points || 0,
          rewardsEarned: c.currentStamps || 0,
          lastVisit: c.lastVisit || "Recently",
          joined: c.joined || "",
          status: c.status || "Active",
          history: c.timeline || [],
          transactions: c.transactions || [],
        });
      }
    } catch (err) {
      console.error("Failed to load customer profile details:", err);
    } finally {
      setLoading(false);
    }
  }, [initialCustomer.id]);

  useEffect(() => {
    fetchProfileDetails();
  }, [fetchProfileDetails]);

  const handleToggleVip = async () => {
    try {
      const res = await api.patch(`/customers/${profile.id}/vip`);
      alert(`Customer VIP status updated!`);
      setProfile((prev: any) => ({
        ...prev,
        vip: res.data?.data?.vipStatus,
      }));
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to toggle VIP status");
    }
  };

  return (
    <div className="space-y-6 text-left">
      {/* Breadcrumb Back bar */}
      <div className="py-2 border-b border-outline-variant flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-all text-label-sm font-bold group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to Customers
        </button>
        {loading && (
          <span className="text-label-sm text-secondary font-medium">
            Refreshing...
          </span>
        )}
      </div>

      {/* Customer Header Card */}
      <Card className="p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-outline-variant">
        <div className="flex items-center gap-6">
          <div className="relative shrink-0">
            <div className="w-24 h-24 rounded-full bg-primary-fixed text-primary flex items-center justify-center font-bold overflow-hidden border-4 border-surface-container-lowest shadow-sm text-2xl">
              {profile.name
                .split(" ")
                .map((n: string) => n[0])
                .join("")}
            </div>
          </div>

          <div>
            <h1 className="text-headline-md sm:text-headline-lg font-bold text-primary mb-1 flex items-center gap-2">
              {profile.name}
              {profile.vip && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold bg-[#d3e4fe] text-[#0b1c30]">
                  VIP Member
                </span>
              )}
            </h1>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-on-surface-variant text-label-md font-semibold">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] align-middle">
                  phone
                </span>
                {profile.phone}
              </span>
              <span className="hidden sm:inline text-outline-variant">•</span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px] align-middle">
                  calendar_today
                </span>
                Joined {profile.joined}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <button
            onClick={() => onAdjustPoints(profile.id)}
            className="flex-1 md:flex-none px-4 py-2.5 bg-primary text-on-primary rounded-lg text-label-md font-semibold hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 transition-all flex items-center justify-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            Adjust Points
          </button>
          <button
            onClick={handleToggleVip}
            className="flex-1 md:flex-none px-4 py-2.5 bg-surface-container-lowest border border-outline-variant text-on-surface rounded-lg text-label-md font-semibold hover:bg-surface-container-low transition-colors flex items-center justify-center gap-2"
          >
            <Star className="w-4 h-4 text-amber-500" />
            {profile.vip ? "Remove VIP" : "Make VIP"}
          </button>
        </div>
      </Card>

      {/* Statistics Box */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant shadow-sm">
          <div className="text-on-surface-variant text-[11px] font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Store className="w-3.5 h-3.5 text-secondary" />
            Total Visits
          </div>
          <div className="text-headline-lg font-bold text-primary">
            {profile.totalVisits}
          </div>
        </div>

        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant shadow-sm">
          <div className="text-on-surface-variant text-[11px] font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <span className="material-symbols-outlined text-secondary text-[16px]">
              stars
            </span>
            Total Points
          </div>
          <div className="text-headline-lg font-bold text-primary">
            {profile.points}
          </div>
        </div>

        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant shadow-sm">
          <div className="text-on-surface-variant text-[11px] font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <span className="material-symbols-outlined text-secondary text-[16px]">
              redeem
            </span>
            Current Stamps
          </div>
          <div className="text-headline-lg font-bold text-primary">
            {profile.rewardsEarned}
          </div>
        </div>

        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant shadow-sm flex flex-col justify-between">
          <div className="text-on-surface-variant text-[11px] font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-secondary" />
            Last Visit
          </div>
          <div>
            <div className="text-headline-md font-bold text-primary">
              {profile.lastVisit}
            </div>
            <div className="text-label-sm text-green-600 mt-1 flex items-center gap-1 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Member Active
            </div>
          </div>
        </div>
      </div>

      {/* Main Split Layout: Timeline vs Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left side: Stamp Card & Activity Timeline */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6 text-left border border-outline-variant">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-headline-md font-bold text-primary">
                Loyalty Card Stamps
              </h2>
              <span className="text-label-sm font-bold text-secondary bg-surface-container px-3 py-1.5 rounded-full">
                Stamps: {profile.rewardsEarned}
              </span>
            </div>

            <div className="bg-surface-container-low p-6 rounded-xl border border-outline-variant/50">
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-3.5 justify-items-center mb-4">
                {Array.from({ length: 10 }).map((_, idx) => {
                  const stampNum = idx + 1;
                  const isStamped = stampNum <= (profile.rewardsEarned || 0);
                  return isStamped ? (
                    <div
                      key={stampNum}
                      className="w-11 h-11 rounded-full bg-[#0F172A] text-white flex items-center justify-center shadow-inner"
                    >
                      <Check className="w-4 h-4 stroke-[3px]" />
                    </div>
                  ) : (
                    <div
                      key={stampNum}
                      className="w-11 h-11 rounded-full bg-surface-container flex items-center justify-center border-2 border-dashed border-outline-variant/60"
                    >
                      <Coffee className="w-4 h-4 text-outline-variant" />
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* Activity Timeline */}
          <Card className="p-6 text-left border border-outline-variant">
            <h2 className="text-headline-md font-bold text-primary mb-6">
              Activity Timeline
            </h2>
            {profile.history && profile.history.length > 0 ? (
              <div className="relative border-l-2 border-outline-variant ml-4 space-y-6 pb-4">
                {profile.history.map((h: any) => (
                  <div key={h.id} className="relative pl-8">
                    <div className="absolute -left-[11px] top-1 w-5 h-5 rounded-full bg-primary flex items-center justify-center border-4 border-surface-container-lowest shadow-sm">
                      <div className="w-2 h-2 bg-on-primary rounded-full" />
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1 mb-1">
                      <h3 className="text-label-md font-bold text-on-surface">
                        {h.activity}
                      </h3>
                      <span className="text-label-sm text-secondary font-medium">
                        {h.time}
                      </span>
                    </div>
                    <p className="text-body-md text-on-surface-variant bg-surface-container-low px-3 py-2 rounded-lg mt-1 inline-block">
                      {h.details} {h.points ? `(${h.points})` : ""}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-secondary font-medium">
                No activity history recorded yet.
              </p>
            )}
          </Card>
        </div>

        {/* Right side: Transactions Log */}
        <div className="lg:col-span-1">
          <Card className="p-6 text-left h-full border border-outline-variant">
            <h2 className="text-headline-md font-bold text-primary mb-6">
              Store Transactions
            </h2>

            <div className="space-y-4">
              {profile.transactions && profile.transactions.length > 0 ? (
                profile.transactions.map((t: any) => (
                  <div
                    key={t.id}
                    className="pb-3 border-b border-surface-container-high flex justify-between items-center"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-secondary">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-label-md font-bold text-on-surface">
                          #{t.id}
                        </div>
                        <div className="text-label-sm text-on-surface-variant font-medium">
                          {t.time}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-label-md font-bold text-primary">
                        {t.amount}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-secondary font-medium">
                  No transactions found for this customer.
                </p>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
export default CustomerProfile;
