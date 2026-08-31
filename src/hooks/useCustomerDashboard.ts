import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ROUTES } from "../constants/routes";
import type { CustomerCardData, CustomerMobileTab } from "../types/customer";

export const useCustomerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [mobileTab, setMobileTab] = useState<CustomerMobileTab>("home");
  const [selectedCard, setSelectedCard] = useState<CustomerCardData | null>(
    null,
  );
  const [showScannerModal, setShowScannerModal] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.CUSTOMER.LOGIN);
  };

  const handleTabChange = (tab: CustomerMobileTab) => {
    setSelectedCard(null);
    setMobileTab(tab);
  };

  return {
    user,
    mobileTab,
    selectedCard,
    setSelectedCard,
    showScannerModal,
    setShowScannerModal,
    handleLogout,
    handleTabChange,
  };
};
