import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../config/api";
import { ROUTES } from "../constants/routes";
import type { CampaignData } from "../types/campaign";
import type { CustomerData } from "../types/customer";

export const useBusinessDashboard = () => {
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
        const mappedCampaigns: CampaignData[] =
          campaignsRes.data.data.campaigns.map((c: any) => ({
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
          }));
        setCampaigns(mappedCampaigns);
      }

      if (customersRes?.data?.data?.customers) {
        const mappedCustomers: CustomerData[] =
          customersRes.data.data.customers.map((c: any) => ({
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
          }));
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
    navigate(ROUTES.BUSINESS.LOGIN);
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
          estimatedValue: data.estimatedValue
            ? Number(data.estimatedValue)
            : undefined,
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
          estimatedValue: data.estimatedValue
            ? Number(data.estimatedValue)
            : undefined,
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
    if (!window.confirm("Are you sure you want to delete this campaign?"))
      return;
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

  return {
    user,
    activeTab,
    setActiveTab,
    showQrModal,
    setShowQrModal,
    selectedCustomerId,
    setSelectedCustomerId,
    searchQuery,
    setSearchQuery,
    loading,
    shopDetails,
    setShopDetails,
    kpiMetrics,
    campaigns,
    rewardsView,
    setRewardsView,
    selectedCampaignId,
    setSelectedCampaignId,
    formCampaign,
    setFormCampaign,
    customers,
    fetchDashboardData,
    handleLogout,
    handleSaveCampaign,
    handleToggleCampaignStatus,
    handleDuplicateCampaign,
    handleDeleteCampaign,
    handleAdjustPoints,
  };
};
