import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// Lucide icon imports
import { 
  Home, 
  History, 
  User as UserIcon
} from 'lucide-react';

// Modular Sub-Components imports
import CustomerWalletTab from './components/customer/CustomerWalletTab';
import type { CustomerCardData } from './components/customer/CustomerWalletTab';
import CustomerHistoryTab from './components/customer/CustomerHistoryTab';
import CustomerProfileTab from './components/customer/CustomerProfileTab';
import LoyaltyDetailsView from './components/customer/LoyaltyDetailsView';
import ScannerModal from './components/customer/ScannerModal';

export const CustomerDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Mobile view states
  const [mobileTab, setMobileTab] = useState<'home' | 'history' | 'profile'>('home');
  const [selectedCard, setSelectedCard] = useState<CustomerCardData | null>(null);
  const [showScannerModal, setShowScannerModal] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login/customer');
  };

  // Mock list of active stamp & points cards matching the user's view
  const loyaltyCards: CustomerCardData[] = [
    {
      id: 'card-1',
      shopName: 'Tea House',
      category: 'Coffee & Tea',
      logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAn47-TMGT-rjFAQcIw1Fklk4ob1hkfdXR5BDRtD9jxFOv4q7epfAGxJbPJMa4KcVJA8SVqrF4PdfJ_T-cKrEc0-tfLA87wZ6c6bFKutZurPCjvE-u93SuIWNI1sRDcMbjsFHh07W0xGan6177HOBvUHXGGL0tDQ4DsvHm2r91U02tM-nLAEcRIAOeJrR4cfnCaXLU2A9eNEupG0ngwjDohVBMqo3A3I0N2CLHRPOBPP42kJHsQ__REMQ',
      type: 'stamps',
      visitsCount: 4,
      targetVisits: 5,
      rewardText: 'Free Tea',
      expiryDate: '31 Dec 2024',
    },
    {
      id: 'card-2',
      shopName: "The Baker's Den",
      category: 'Bakery',
      logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcrXtJtSANZZ6riCGWVC6Ul5_2_LAQ6dmS1LfA5BKko7W0Vzl2SM0nnoL1vbKdHacZa_44I0bnCGCyvS2atR0Vzl2SM0nnoL1vbKdHacZa_44I0bnCGCyvS2atR0Vzl2SM0nnoL1vbKdHacZa_44I0bnCGCyvS2atR0Vzl2SM0nnoL1vbKdHacZa_44I0bnCGCyvS2atR0Vzl2SM0nnoL1vbKdHacZa_44I0bnCGCyvS2atR0Vzl2SM0nnoL1vbKdHacZa_44I0bnCGCyvS2atR0Vzl2SM0nnoL1vbKdHacZa_44I0bnCGCyvS2atR0Vzl2SM0nnoL1vbKdHacZa_44I0bnCGCyvS2atR0Vzl2SM54a85fa0a793a3bb0535359e',
      type: 'points',
      points: 125,
      targetPoints: 200,
    }
  ];

  // Mock activity history data
  const stampHistory = [
    { id: '1', shop: 'Tea House', activity: 'Earned 1 Stamp', date: 'Today, 2:45 PM', points: '+1 Stamp' },
    { id: '2', shop: "The Baker's Den", activity: 'Earned Points', date: 'Yesterday, 9:15 AM', points: '+15 pts' },
    { id: '3', shop: "The Baker's Den", activity: 'Reward Claimed', date: 'Oct 12, 2023', points: 'Redeemed' },
    { id: '4', shop: 'Tea House', activity: 'Earned 2 Stamps', date: 'Oct 05, 2023', points: '+2 Stamps' },
  ];

  return (
    <div className="min-h-screen w-full bg-slate-900 flex items-center justify-center p-0 sm:p-4 font-inter text-on-surface antialiased">
      {/* Outer Phone Frame Emulator */}
      <div className="w-full max-w-[390px] min-h-screen sm:min-h-[760px] sm:max-h-[800px] bg-white sm:rounded-[36px] sm:shadow-2xl overflow-y-auto flex flex-col relative pb-20 border border-slate-200">
        
        {/* Render detailed view if a card is selected */}
        {selectedCard ? (
          <LoyaltyDetailsView 
            card={{
              id: selectedCard.id,
              shopName: selectedCard.shopName,
              category: selectedCard.category,
              logo: selectedCard.logo,
              visitsCount: selectedCard.visitsCount || 0,
              targetVisits: selectedCard.targetVisits || 5,
              rewardText: selectedCard.rewardText || 'Free item',
              expiryDate: selectedCard.expiryDate || '31 Dec 2024',
            }}
            onBack={() => setSelectedCard(null)} 
          />
        ) : (
          <main className="flex-1 px-4 space-y-6">
            {mobileTab === 'home' && (
              <CustomerWalletTab 
                user={user}
                loyaltyCards={loyaltyCards}
                onSelectCard={setSelectedCard}
                onOpenScanner={() => setShowScannerModal(true)}
              />
            )}

            {mobileTab === 'history' && (
              <CustomerHistoryTab historyLogs={stampHistory} />
            )}

            {mobileTab === 'profile' && (
              <CustomerProfileTab 
                user={user} 
                onLogout={handleLogout} 
              />
            )}
          </main>
        )}

        {/* Bottom Navigation Bar */}
        <nav className="absolute bottom-0 left-0 right-0 w-full z-50 flex justify-around items-center px-4 shadow-lg bg-white border-t border-outline-variant/60 h-[64px] rounded-t-2xl">
          <button
            onClick={() => {
              setSelectedCard(null);
              setMobileTab('home');
            }}
            className={`flex flex-col items-center justify-center p-2 rounded-lg w-16 transition-colors ${
              mobileTab === 'home' && !selectedCard ? 'text-[#0F172A] font-bold' : 'text-secondary hover:text-[#0F172A]'
            }`}
          >
            <Home className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Home</span>
          </button>
          
          <button
            onClick={() => {
              setSelectedCard(null);
              setMobileTab('history');
            }}
            className={`flex flex-col items-center justify-center p-2 rounded-lg w-16 transition-colors ${
              mobileTab === 'history' ? 'text-[#0F172A] font-bold' : 'text-secondary hover:text-[#0F172A]'
            }`}
          >
            <History className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">History</span>
          </button>
          
          <button
            onClick={() => {
              setSelectedCard(null);
              setMobileTab('profile');
            }}
            className={`flex flex-col items-center justify-center p-2 rounded-lg w-16 transition-colors ${
              mobileTab === 'profile' ? 'text-[#0F172A] font-bold' : 'text-secondary hover:text-[#0F172A]'
            }`}
          >
            <UserIcon className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Profile</span>
          </button>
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
