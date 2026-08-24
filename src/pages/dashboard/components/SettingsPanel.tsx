import React, { useState, useEffect } from 'react';
import Card from '../../../components/Card';
import Input from '../../../components/Input';
import { Store } from 'lucide-react';
import api from '../../../config/api';

interface OperatingHourRow {
  day: string;
  isOpen: boolean;
  openTime: string;
  closeTime: string;
}

export const SettingsPanel: React.FC = () => {
  const [activeSubTab] = useState<'info' | 'profile' | 'loyalty' | 'notifications' | 'staff' | 'subscription'>('info');

  const [logoUrl, setLogoUrl] = useState('');
  const [shopName, setShopName] = useState('');
  const [businessType, setBusinessType] = useState('Cafe / Coffee Shop');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [gstNumber, setGstNumber] = useState('');
  const [saving, setSaving] = useState(false);

  const [hours, setHours] = useState<OperatingHourRow[]>([
    { day: 'Monday', isOpen: true, openTime: '07:00 AM', closeTime: '06:00 PM' },
    { day: 'Tuesday', isOpen: true, openTime: '07:00 AM', closeTime: '06:00 PM' },
    { day: 'Wednesday', isOpen: true, openTime: '07:00 AM', closeTime: '06:00 PM' },
    { day: 'Thursday', isOpen: true, openTime: '07:00 AM', closeTime: '06:00 PM' },
    { day: 'Friday', isOpen: true, openTime: '07:00 AM', closeTime: '07:00 PM' },
    { day: 'Saturday', isOpen: true, openTime: '08:00 AM', closeTime: '04:00 PM' },
    { day: 'Sunday', isOpen: false, openTime: '09:00 AM', closeTime: '03:00 PM' },
  ]);

  useEffect(() => {
    const fetchBusinessProfile = async () => {
      try {
        const res = await api.get('/business/me');
        if (res.data?.data?.business) {
          const b = res.data.data.business;
          setShopName(b.shopName || '');
          setBusinessType(b.businessType || 'Cafe / Coffee Shop');
          setAddress(b.address || '');
          setCity(b.city || '');
          setState(b.state || '');
          setPincode(b.pincode || '');
          setGstNumber(b.gstNumber || '');
          setLogoUrl(b.logo || '');
        }
      } catch (err) {
        console.error('Failed to load business settings:', err);
      }
    };
    fetchBusinessProfile();
  }, []);

  const handleToggleDay = (idx: number) => {
    setHours(prev => prev.map((h, i) => 
      i === idx ? { ...h, isOpen: !h.isOpen } : h
    ));
  };

  const handleTimeChange = (idx: number, field: 'openTime' | 'closeTime', val: string) => {
    setHours(prev => prev.map((h, i) => 
      i === idx ? { ...h, [field]: val } : h
    ));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      await api.put('/business/me', {
        shopName,
        businessType,
        address,
        city,
        state,
        pincode,
        gstNumber,
        logo: logoUrl || undefined,
        operatingHours: hours,
      });
      alert('Business settings updated successfully!');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to update business settings');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 text-left font-inter">
      {/* Page Header */}
      <div className="py-2 border-b border-outline-variant">
        <h2 className="text-headline-lg font-bold text-primary tracking-tight">Settings</h2>
        <p className="text-body-md text-secondary mt-1">Manage your store business details, operating hours, and GST.</p>
      </div>

      {/* Split Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
        {/* Left Side Navigation */}
        <div className="md:col-span-1 space-y-1 bg-surface-container-low/50 p-2 rounded-xl border border-outline-variant/65">
          <button
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-label-md font-bold bg-surface-container text-[#0F172A] shadow-sm"
          >
            <Store className="w-4 h-4" />
            Business Info
          </button>
        </div>

        {/* Right Side Content Panel */}
        <div className="md:col-span-3 space-y-6">
          {activeSubTab === 'info' && (
            <form onSubmit={handleSave} className="space-y-6">
              <Card className="p-6 border border-outline-variant bg-surface-container-lowest text-left space-y-5">
                <h3 className="text-headline-md font-bold text-primary">Store Details</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Input
                    label="Shop Name"
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    required
                  />

                  <div>
                    <label className="block text-label-sm font-bold text-on-surface-variant mb-2">
                      Category
                    </label>
                    <select
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 text-body-md text-on-surface focus:outline-none focus:border-primary"
                    >
                      <option value="Cafe / Coffee Shop">Cafe / Coffee Shop</option>
                      <option value="Food & Beverage">Food & Beverage</option>
                      <option value="Retail Store">Retail Store</option>
                      <option value="Beauty / Salon">Beauty / Salon</option>
                    </select>
                  </div>

                  <Input
                    label="City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />

                  <Input
                    label="State"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    required
                  />

                  <Input
                    label="Pincode"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    required
                  />

                  <Input
                    label="GST Number"
                    value={gstNumber}
                    onChange={(e) => setGstNumber(e.target.value)}
                  />

                  <div className="sm:col-span-2">
                    <label className="block text-label-sm font-bold text-on-surface-variant mb-2">
                      Physical Address
                    </label>
                    <textarea
                      rows={3}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 text-body-md text-on-surface focus:outline-none focus:border-primary"
                      required
                    />
                  </div>
                </div>
              </Card>

              {/* Operating Hours Editor Card */}
              <Card className="p-6 border border-outline-variant bg-surface-container-lowest text-left space-y-5">
                <h3 className="text-headline-md font-bold text-primary">Operating Hours</h3>
                
                <div className="space-y-4">
                  {hours.map((h, idx) => (
                    <div key={h.day} className="flex items-center justify-between py-2 border-b border-outline-variant/30 last:border-0">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => handleToggleDay(idx)}
                          className={`w-11 h-6 rounded-full relative transition-colors ${
                            h.isOpen ? 'bg-black' : 'bg-slate-200'
                          }`}
                        >
                          <span className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${
                            h.isOpen ? 'right-1' : 'left-1'
                          }`} />
                        </button>
                        <span className="text-body-md font-bold text-primary w-24">{h.day}</span>
                      </div>

                      {h.isOpen ? (
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={h.openTime}
                            onChange={(e) => handleTimeChange(idx, 'openTime', e.target.value)}
                            className="w-28 text-center bg-surface-container-lowest border border-outline-variant rounded px-2 py-1 text-label-sm font-mono font-bold"
                          />
                          <span>-</span>
                          <input
                            type="text"
                            value={h.closeTime}
                            onChange={(e) => handleTimeChange(idx, 'closeTime', e.target.value)}
                            className="w-28 text-center bg-surface-container-lowest border border-outline-variant rounded px-2 py-1 text-label-sm font-mono font-bold"
                          />
                        </div>
                      ) : (
                        <span className="text-label-sm font-bold text-rose-600">CLOSED</span>
                      )}
                    </div>
                  ))}
                </div>
              </Card>

              {/* Form Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-outline-variant">
                <button 
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 bg-black hover:bg-black/90 text-on-primary font-bold rounded-lg text-label-sm transition-all shadow"
                >
                  {saving ? 'Saving...' : 'Save Settings'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
export default SettingsPanel;
