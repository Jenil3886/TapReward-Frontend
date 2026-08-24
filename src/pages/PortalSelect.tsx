import React from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/Card';
import Button from '../components/Button';

export const PortalSelect: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-surface-container-low flex flex-col items-center justify-center p-4 lg:p-container-padding-desktop font-inter">
      <div className="text-center mb-10 max-w-md">
        <h1 className="text-display-lg font-bold text-primary tracking-tight mb-3">TapReward</h1>
        <p className="text-body-lg text-secondary">
          A seamless digital loyalty and rewards program for local businesses.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl w-full">
        {/* Merchant Portal Card */}
        <Card hoverable={true} className="flex flex-col justify-between text-left h-full">
          <div>
            <div className="w-14 h-14 bg-primary text-white rounded-xl flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-[32px]">store</span>
            </div>
            <h2 className="text-headline-md font-semibold text-primary mb-3">Business Owner</h2>
            <p className="text-body-md text-on-surface-variant mb-8 leading-relaxed">
              Launch loyalty campaigns, issue digital stamp cards, track customer analytics, and grow your local customer base.
            </p>
          </div>
          <Button variant="primary" onClick={() => navigate('/login/business')}>
            Go to Business Portal
          </Button>
        </Card>

        {/* Customer Wallet Card */}
        <Card hoverable={true} className="flex flex-col justify-between text-left h-full">
          <div>
            <div className="w-14 h-14 bg-secondary-container text-on-secondary-container rounded-xl flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-[32px]">wallet</span>
            </div>
            <h2 className="text-headline-md font-semibold text-primary mb-3">Customer Wallet</h2>
            <p className="text-body-md text-on-surface-variant mb-8 leading-relaxed">
              Scan business QR codes, collect stamps, track rewards, and unlock discounts from your favorite local shops.
            </p>
          </div>
          <Button variant="secondary" onClick={() => navigate('/login/customer')}>
            Open Customer Wallet
          </Button>
        </Card>
      </div>
      
      <div className="mt-12 text-label-sm text-outline">
        &copy; {new Date().getFullYear()} TapReward Inc. All rights reserved.
      </div>
    </div>
  );
};

export default PortalSelect;
