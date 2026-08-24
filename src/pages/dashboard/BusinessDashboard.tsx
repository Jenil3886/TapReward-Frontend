import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Card from "../../components/Card";
import Button from "../../components/Button";
import api from "../../config/api";

import {
  LayoutDashboard,
  Users,
  Gift,
  Settings,
  LogOut,
  QrCode,
  Printer,
  TrendingUp,
  Plus,
  Activity,
  Store,
  ChevronRight,
  Receipt,
} from "lucide-react";

// Modularized components imports
import CustomerDirectory from "./components/CustomerDirectory";
import type { CustomerData } from "./components/CustomerDirectory";
import CustomerProfile from "./components/CustomerProfile";
import CampaignList from "./components/CampaignList";
import type { CampaignData } from "./components/CampaignList";
import CampaignForm from "./components/CampaignForm";
import TransactionsLog from "./components/TransactionsLog";
import QrPosScanner from "./components/QrPosScanner";
import AnalyticsPanel from "./components/AnalyticsPanel";
import SettingsPanel from "./components/SettingsPanel";

export const BusinessDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<
    | "overview"
    | "customers"
    | "rewards"
    | "transactions"
    | "qr_pos"
    | "analytics"
    | "settings"
  >("overview");
  const [showQrModal, setShowQrModal] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(
    null,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  // Business Profile & Flyer State
  const [shopDetails, setShopDetails] = useState({
    shopName: "Loading Store...",
    businessType: "Store / Merchant",
    phone: "",
    email: user?.email || "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    gstNumber: "",
  });



  // KPIs State
  const [kpiMetrics, setKpiMetrics] = useState({
    totalCustomers: "0",
    activeCustomers: "0",
    newThisMonth: "0",
    repeatRate: "0%",
  });

  // Rewards Campaigns State
  const [campaigns, setCampaigns] = useState<CampaignData[]>([]);
  const [rewardsView, setRewardsView] = useState<"list" | "create" | "edit">(
    "list",
  );
  const [selectedCampaignId, setSelectedCampaignId] = useState<string | null>(
    null,
  );
  const [formCampaign, setFormCampaign] = useState<Omit<CampaignData, "id">>({
    name: "",
    description: "",
    targetStamps: 10,
    rewardType: "Visit-based",
    validityDays: 0,
    status: "Draft",
    estimatedValue: "",
    terms: "",
    enrolledCount: 0,
    redeemedCount: 0,
  });

  // Customers State
  const [customers, setCustomers] = useState<CustomerData[]>([]);

  // Fetch Dashboard & Business Profile Data from Real Backend APIs
  const fetchDashboardData = useCallback(async () => {
    try {
      setLoading(true);
      const [profileRes, analyticsRes, campaignsRes, customersRes] =
        await Promise.all([
          api.get("/business/me").catch(() => null),
          api.get("/business/analytics").catch(() => null),
          api.get("/campaigns").catch(() => null),
          api.get("/customers").catch(() => null),
        ]);

      if (profileRes?.data?.data?.business) {
        const b = profileRes.data.data.business;
        setShopDetails({
          shopName: b.shopName || "My Store",
          businessType: b.businessType || "Merchant",
          phone: user?.phone || "",
          email: user?.email || "",
          address: b.address || "",
          city: b.city || "",
          state: b.state || "",
          pincode: b.pincode || "",
          gstNumber: b.gstNumber || "",
        });
      }

      if (analyticsRes?.data?.data?.analytics?.kpis) {
        const k = analyticsRes.data.data.analytics.kpis;
        setKpiMetrics({
          totalCustomers: String(k.totalCustomers ?? 0),
          activeCustomers: String(k.activeCustomers ?? 0),
          newThisMonth: String(k.newThisMonth ?? 0),
          repeatRate: String(k.repeatRate ?? "0%"),
        });
      }

      if (campaignsRes?.data?.data?.campaigns) {
        const mappedCampaigns: CampaignData[] = campaignsRes.data.data.campaigns.map(
          (c: any) => ({
            id: c.id,
            name: c.name,
            description: c.description || "",
            targetStamps: c.targetStamps || 10,
            rewardType: c.rewardType || "Visit-based",
            validityDays: 30,
            status: c.status || "Active",
            estimatedValue: c.estimatedValue ? String(c.estimatedValue) : "",
            terms: c.terms || "",
            enrolledCount: c.enrolledCount || 0,
            redeemedCount: c.redeemedCount || 0,
          }),
        );
        setCampaigns(mappedCampaigns);
      }

      if (customersRes?.data?.data?.customers) {
        const mappedCustomers: CustomerData[] = customersRes.data.data.customers.map(
          (c: any) => ({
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
            lastVisitRaw: c.lastVisit || "",
            joined: c.joined || "",
            status: c.status || "Active",
            history: [],
            transactions: [],
          }),
        );
        setCustomers(mappedCustomers);
      }


    } catch (err) {
      console.error("Failed to load dashboard data:", err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const handleLogout = async () => {
    await logout();
    navigate("/login/business");
  };

  // Campaign API Operations
  const handleSaveCampaign = async (data: Omit<CampaignData, "id">) => {
    try {
      if (rewardsView === "create") {
        await api.post("/campaigns", {
          name: data.name,
          description: data.description,
          rewardType: data.rewardType,
          targetStamps: data.targetStamps,
          estimatedValue: data.estimatedValue ? Number(data.estimatedValue) : undefined,
          terms: data.terms,
          status: data.status,
        });
        alert("Loyalty Campaign created successfully!");
      } else if (rewardsView === "edit" && selectedCampaignId) {
        await api.put(`/campaigns/${selectedCampaignId}`, {
          name: data.name,
          description: data.description,
          rewardType: data.rewardType,
          targetStamps: data.targetStamps,
          estimatedValue: data.estimatedValue ? Number(data.estimatedValue) : undefined,
          terms: data.terms,
          status: data.status,
        });
        alert("Campaign updated successfully!");
      }
      fetchDashboardData();
      setRewardsView("list");
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to save campaign");
    }
  };

  const handleToggleCampaignStatus = async (campaignId: string) => {
    try {
      await api.patch(`/campaigns/${campaignId}/toggle`);
      fetchDashboardData();
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to toggle campaign status");
    }
  };

  const handleDuplicateCampaign = async (campaign: CampaignData) => {
    try {
      await api.post(`/campaigns/${campaign.id}/duplicate`);
      alert("Loyalty campaign duplicated successfully!");
      fetchDashboardData();
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to duplicate campaign");
    }
  };

  const handleDeleteCampaign = async (campaignId: string) => {
    if (!window.confirm("Are you sure you want to delete this campaign?")) return;
    try {
      await api.delete(`/campaigns/${campaignId}`);
      alert("Campaign deleted successfully!");
      fetchDashboardData();
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to delete campaign");
    }
  };

  // Customer API Operations
  const handleAdjustPoints = async (customerMemberId: string) => {
    const amountStr = prompt("Enter points adjustment (e.g. 50 or -20):");
    if (!amountStr) return;
    const pts = parseInt(amountStr, 10);
    if (isNaN(pts)) {
      alert("Please enter a valid integer for points adjustment.");
      return;
    }

    try {
      await api.post(`/customers/${customerMemberId}/adjust-points`, {
        pointsAdjustment: pts,
      });
      alert("Points adjusted successfully!");
      fetchDashboardData();
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to adjust points");
    }
  };

  const selectedCustomer = customers.find((c) => c.id === selectedCustomerId);

  const kpiCards = [
    { label: "Total Customers", value: kpiMetrics.totalCustomers, change: "Live", icon: Users },
    { label: "Active Customers", value: kpiMetrics.activeCustomers, change: "Active", icon: Activity },
    { label: "New This Month", value: kpiMetrics.newThisMonth, change: "+New", icon: Plus },
    { label: "Repeat Customers Rate", value: kpiMetrics.repeatRate, change: "Stable", icon: Store },
  ];

  return (
    <div className="min-h-screen w-full bg-surface-container-low flex flex-col md:flex-row font-inter text-on-surface antialiased">
      {/* 1. Left Fixed Sidebar (280px) */}
      <aside className="w-full md:w-[280px] bg-surface-container-lowest border-r border-outline-variant flex flex-col shrink-0">
        {/* Brand Header */}
        <div className="h-[72px] px-6 border-b border-outline-variant flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 bg-[#0F172A] text-white rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-[24px]">store</span>
          </div>
          <div>
            <h1 className="text-body-lg font-bold text-primary tracking-tight">
              TapReward
            </h1>
            <p className="text-[12px] text-secondary font-semibold uppercase tracking-wider">
              Merchant Portal
            </p>
          </div>
        </div>

        {/* Navigation Sidebar List */}
        <nav className="flex-1 p-4 space-y-1.5 text-left">
          <button
            onClick={() => {
              setActiveTab("overview");
              setSelectedCustomerId(null);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-label-md font-semibold transition-all relative ${
              activeTab === "overview"
                ? "bg-surface-container text-[#0F172A]"
                : "text-on-surface-variant hover:bg-surface-container-low"
            }`}
          >
            {activeTab === "overview" && (
              <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-[#0F172A] rounded-full" />
            )}
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </button>

          <button
            onClick={() => {
              setActiveTab("customers");
              setSelectedCustomerId(null);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-label-md font-semibold transition-all relative ${
              activeTab === "customers"
                ? "bg-surface-container text-[#0F172A]"
                : "text-on-surface-variant hover:bg-surface-container-low"
            }`}
          >
            {activeTab === "customers" && (
              <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-[#0F172A] rounded-full" />
            )}
            <Users className="w-5 h-5" />
            Customers
          </button>

          <button
            onClick={() => {
              setActiveTab("rewards");
              setSelectedCustomerId(null);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-label-md font-semibold transition-all relative ${
              activeTab === "rewards"
                ? "bg-surface-container text-[#0F172A]"
                : "text-on-surface-variant hover:bg-surface-container-low"
            }`}
          >
            {activeTab === "rewards" && (
              <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-[#0F172A] rounded-full" />
            )}
            <Gift className="w-5 h-5" />
            Rewards
          </button>

          <button
            onClick={() => {
              setActiveTab("transactions");
              setSelectedCustomerId(null);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-label-md font-semibold transition-all relative ${
              activeTab === "transactions"
                ? "bg-surface-container text-[#0F172A]"
                : "text-on-surface-variant hover:bg-surface-container-low"
            }`}
          >
            {activeTab === "transactions" && (
              <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-[#0F172A] rounded-full" />
            )}
            <Receipt className="w-5 h-5" />
            Transactions
          </button>

          <button
            onClick={() => {
              setActiveTab("qr_pos");
              setSelectedCustomerId(null);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-label-md font-semibold transition-all relative ${
              activeTab === "qr_pos"
                ? "bg-surface-container text-[#0F172A]"
                : "text-on-surface-variant hover:bg-surface-container-low"
            }`}
          >
            {activeTab === "qr_pos" && (
              <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-[#0F172A] rounded-full" />
            )}
            <QrCode className="w-5 h-5" />
            QR/POS
          </button>

          <button
            onClick={() => {
              setActiveTab("analytics");
              setSelectedCustomerId(null);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-label-md font-semibold transition-all relative ${
              activeTab === "analytics"
                ? "bg-surface-container text-[#0F172A]"
                : "text-on-surface-variant hover:bg-surface-container-low"
            }`}
          >
            {activeTab === "analytics" && (
              <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-[#0F172A] rounded-full" />
            )}
            <TrendingUp className="w-5 h-5" />
            Analytics
          </button>

          <button
            onClick={() => {
              setActiveTab("settings");
              setSelectedCustomerId(null);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-label-md font-semibold transition-all relative ${
              activeTab === "settings"
                ? "bg-surface-container text-[#0F172A]"
                : "text-on-surface-variant hover:bg-surface-container-low"
            }`}
          >
            {activeTab === "settings" && (
              <span className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-[#0F172A] rounded-full" />
            )}
            <Settings className="w-5 h-5" />
            Settings
          </button>
        </nav>

        {/* Sidebar Footer (Logout) */}
        <div className="p-4 border-t border-outline-variant">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-label-md font-semibold text-error hover:bg-[#ffdad6] transition-all"
          >
            <LogOut className="w-5 h-5" />
            Logout Session
          </button>
        </div>
      </aside>

      {/* 2. Fluid Content Workspace */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="h-[72px] bg-surface-container-lowest border-b border-outline-variant px-6 flex items-center shrink-0">
          <div className="w-full max-w-[1280px] mx-auto flex items-center justify-between">
            <div className="text-left">
              <h2 className="text-headline-md font-bold text-primary">
                {shopDetails.shopName}
              </h2>
              <p className="text-label-sm text-secondary font-medium">
                {shopDetails.businessType}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowQrModal(true)}
                className="bg-primary text-white text-label-sm font-semibold rounded-lg px-4 py-2 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center gap-2 shadow-[0_2px_4px_rgba(15,23,42,0.05)]"
              >
                <QrCode className="w-4 h-4" />
                QR Flyer
              </button>
              <div className="h-8 w-px bg-outline-variant" />
              <div className="text-right hidden sm:block">
                <p className="text-label-md font-semibold text-primary">
                  {user?.fullName || "Store Owner"}
                </p>
                <p className="text-label-sm text-secondary font-medium">
                  Store Owner
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-surface-container-high border border-outline flex items-center justify-center font-bold text-primary shadow-inner">
                {(user?.fullName || "Owner")
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
            </div>
          </div>
        </header>

        {/* Tab Switcher Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-[1280px] mx-auto p-6 md:p-8 space-y-6">
            {loading && (
              <div className="text-center py-4 text-secondary font-semibold">
                Loading data from server...
              </div>
            )}

            {/* TAB 1: OVERVIEW */}
            {activeTab === "overview" && (
              <>
                {/* KPI Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {kpiCards.map((kpi, idx) => {
                    const Icon = kpi.icon;
                    return (
                      <Card
                        key={idx}
                        className="p-6 flex items-center justify-between"
                      >
                        <div className="text-left">
                          <p className="text-label-sm text-secondary font-semibold uppercase tracking-wider">
                            {kpi.label}
                          </p>
                          <h3 className="text-headline-md font-bold text-primary mt-1.5">
                            {kpi.value}
                          </h3>
                          <p className="text-label-sm text-emerald-600 font-bold mt-1 flex items-center gap-0.5">
                            <TrendingUp className="w-3.5 h-3.5" />
                            {kpi.change}
                          </p>
                        </div>
                        <div className="w-12 h-12 bg-surface-container-low text-secondary rounded-lg flex items-center justify-center">
                          <Icon className="w-6 h-6" />
                        </div>
                      </Card>
                    );
                  })}
                </div>

                {/* Grid content: Recent Customers vs QR Code */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
                  {/* Recent Activity Table */}
                  <Card className="lg:col-span-2 p-6 flex flex-col justify-between text-left border border-outline-variant">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-headline-md font-semibold text-primary">
                          Recent Enrolled Customers
                        </h3>
                        <button
                          onClick={() => setActiveTab("customers")}
                          className="text-label-md font-semibold text-secondary hover:text-primary flex items-center gap-0.5 hover:underline"
                        >
                          View All
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="border-b border-outline-variant">
                              <th className="pb-3 text-label-sm text-secondary uppercase tracking-wider font-semibold">
                                Customer
                              </th>
                              <th className="pb-3 text-label-sm text-secondary uppercase tracking-wider font-semibold">
                                Points
                              </th>
                              <th className="pb-3 text-label-sm text-secondary uppercase tracking-wider font-semibold">
                                Last Visit
                              </th>
                              <th className="pb-3 text-label-sm text-secondary uppercase tracking-wider font-semibold">
                                Status
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-surface-container">
                            {customers.slice(0, 5).map((tx) => (
                              <tr
                                key={tx.id}
                                className="hover:bg-surface-container-low transition-colors"
                              >
                                <td className="py-3">
                                  <p className="text-body-md font-semibold text-primary">
                                    {tx.name}
                                  </p>
                                  <p className="text-label-sm text-secondary">
                                    {tx.phone}
                                  </p>
                                </td>
                                <td className="py-3 text-body-md font-bold text-primary">
                                  {tx.points} pts
                                </td>
                                <td className="py-3 text-label-md text-secondary font-medium">
                                  {tx.lastVisit}
                                </td>
                                <td className="py-3">
                                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-label-sm font-bold bg-[#e6f4ea] text-[#137333]">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#137333]" />
                                    {tx.status}
                                  </span>
                                </td>
                              </tr>
                            ))}
                            {customers.length === 0 && (
                              <tr>
                                <td colSpan={4} className="py-6 text-center text-secondary font-medium">
                                  No enrolled customers yet.
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </Card>

                  {/* QR Code Flyer Preview */}
                  <Card className="p-6 flex flex-col justify-between text-left h-full border border-outline-variant">
                    <div>
                      <h3 className="text-headline-md font-semibold text-primary mb-2">
                        QR Stamp Flyer
                      </h3>
                      <p className="text-body-md text-secondary mb-6 leading-relaxed">
                        Display this code at your counter. Customers scan this QR code to join your loyalty program.
                      </p>

                      <div className="w-40 h-40 bg-surface-container rounded-xl border border-outline-variant flex flex-col items-center justify-center mx-auto mb-6 p-4">
                        <div className="w-full h-full border border-primary border-dashed rounded flex items-center justify-center relative">
                          <QrCode className="w-20 h-20 text-[#0F172A]" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Button
                        variant="primary"
                        onClick={() => setShowQrModal(true)}
                      >
                        <QrCode className="w-4 h-4" />
                        View Full Flyer
                      </Button>
                      <Button
                        variant="secondary"
                        onClick={() => window.print()}
                      >
                        <Printer className="w-4 h-4" />
                        Print Signage
                      </Button>
                    </div>
                  </Card>
                </div>
              </>
            )}

            {/* TAB 2: CUSTOMERS */}
            {activeTab === "customers" && (
              <>
                {selectedCustomerId === null ? (
                  <CustomerDirectory
                    customers={customers}
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    onSelectCustomer={setSelectedCustomerId}
                  />
                ) : (
                  selectedCustomer && (
                    <CustomerProfile
                      customer={selectedCustomer}
                      onBack={() => setSelectedCustomerId(null)}
                      onAdjustPoints={() => handleAdjustPoints(selectedCustomer.id)}
                    />
                  )
                )}
              </>
            )}

            {/* TAB 3: REWARDS */}
            {activeTab === "rewards" && (
              <>
                {rewardsView === "list" ? (
                  <CampaignList
                    campaigns={campaigns}
                    onCreateNew={() => {
                      setFormCampaign({
                        name: "",
                        description: "",
                        targetStamps: 10,
                        rewardType: "Visit-based",
                        validityDays: 30,
                        status: "Draft",
                        estimatedValue: "",
                        terms: "",
                        enrolledCount: 0,
                        redeemedCount: 0,
                      });
                      setRewardsView("create");
                    }}
                    onEdit={(campaign) => {
                      setSelectedCampaignId(campaign.id);
                      setFormCampaign({
                        name: campaign.name,
                        description: campaign.description,
                        targetStamps: campaign.targetStamps,
                        rewardType: campaign.rewardType,
                        validityDays: campaign.validityDays,
                        status: campaign.status,
                        estimatedValue: campaign.estimatedValue || "",
                        terms: campaign.terms || "",
                        enrolledCount: campaign.enrolledCount,
                        redeemedCount: campaign.redeemedCount,
                      });
                      setRewardsView("edit");
                    }}
                    onToggleStatus={(id) => handleToggleCampaignStatus(id)}
                    onDuplicate={(campaign) => handleDuplicateCampaign(campaign)}
                    onDelete={(id) => handleDeleteCampaign(id)}
                  />
                ) : (
                  <CampaignForm
                    isEdit={rewardsView === "edit"}
                    initialData={formCampaign}
                    onSave={(data) => handleSaveCampaign(data)}
                    onCancel={() => setRewardsView("list")}
                  />
                )}
              </>
            )}

            {/* TAB: TRANSACTIONS */}
            {activeTab === "transactions" && <TransactionsLog />}

            {/* TAB: QR/POS SCANNER */}
            {activeTab === "qr_pos" && <QrPosScanner />}

            {/* TAB: ANALYTICS */}
            {activeTab === "analytics" && <AnalyticsPanel />}

            {/* TAB 4: SETTINGS */}
            {activeTab === "settings" && <SettingsPanel />}
          </div>
        </div>
      </main>

      {/* QR Flyer Modal */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1b1b1d]/40 backdrop-blur-sm transition-all font-inter">
          <div className="w-full max-w-md bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-xl overflow-hidden text-left p-6">
            <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
              <h3 className="text-headline-md font-semibold text-primary">
                Store QR Flyer
              </h3>
              <button
                onClick={() => setShowQrModal(false)}
                className="text-secondary hover:text-primary font-bold text-lg"
              >
                ✕
              </button>
            </div>
            <div className="py-6 text-center space-y-4">
              <a
                href={`/login/customer?merchant=${encodeURIComponent(shopDetails.shopName)}`}
                target="_blank"
                rel="noreferrer"
                className="block w-48 h-48 bg-white mx-auto border-2 border-dashed border-black rounded-[24px] flex items-center justify-center p-3 hover:bg-slate-50 transition-colors shadow-sm cursor-pointer overflow-hidden"
                title="Click to simulate scanning QR code flyer"
              >
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(window.location.origin + '/login/customer?merchant=' + encodeURIComponent(shopDetails.shopName))}`}
                  alt="Shop QR Flyer"
                  className="w-full h-full object-contain"
                />
              </a>
              <h4 className="text-headline-md font-bold text-primary">{shopDetails.shopName}</h4>
              <p className="text-body-md text-secondary">
                Scan this code to collect points & rewards at {shopDetails.shopName}!
              </p>
              <div className="bg-surface-container-low p-3 rounded-lg text-label-sm font-mono text-primary break-all">
                {`${window.location.origin}/login/customer?merchant=${encodeURIComponent(shopDetails.shopName)}`}
              </div>
            </div>
            <div className="pt-4 border-t border-outline-variant flex gap-3">
              <Button variant="primary" onClick={() => window.print()} className="w-full">
                <Printer className="w-4 h-4 mr-2" />
                Print Signage
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BusinessDashboard;
