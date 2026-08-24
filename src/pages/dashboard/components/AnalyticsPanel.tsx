import React, { useState, useEffect } from 'react';
import Card from '../../../components/Card';
import { TrendingUp, RefreshCw, Store, Gift } from 'lucide-react';
import api from '../../../config/api';

export const AnalyticsPanel: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'7D' | '30D' | '12M' | 'Custom'>('30D');
  const [analytics, setAnalytics] = useState<any>(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await api.get('/business/analytics');
        if (res.data?.data?.analytics) {
          setAnalytics(res.data.data.analytics);
        }
      } catch (err) {
        console.error('Failed to fetch analytics:', err);
      }
    };
    fetchAnalytics();
  }, []);

  const kpis = analytics?.kpis || {
    totalCustomers: 0,
    activeCustomers: 0,
    newThisMonth: 0,
    repeatRate: '0%',
    totalRevenue: 0,
    totalPointsIssued: 0,
    totalTransactions: 0,
    redeemedCount: 0,
  };

  const campaigns = analytics?.campaigns || [];

  return (
    <div className="space-y-6 text-left font-inter">
      {/* Header Row */}
      <div className="flex items-center justify-between py-2 border-b border-outline-variant">
        <h2 className="text-headline-md font-bold text-primary">Analytics</h2>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-label-sm text-secondary font-semibold">Live Database Analytics</span>
        </div>
      </div>

      {/* Analytics Overview Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h3 className="text-headline-lg font-bold text-primary">Performance Overview</h3>
        
        {/* Time Switcher */}
        <div className="bg-surface-container-low border border-outline-variant rounded-lg p-1 flex items-center gap-1">
          {(['7D', '30D', '12M'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setTimeRange(r)}
              className={`px-3 py-1.5 rounded text-label-sm font-bold transition-all ${
                timeRange === r 
                  ? 'bg-black text-white shadow' 
                  : 'text-secondary hover:text-primary'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-5 border border-outline-variant flex items-center justify-between bg-surface-container-lowest">
          <div>
            <p className="text-label-sm text-secondary font-semibold uppercase tracking-wider">Total Revenue</p>
            <h3 className="text-headline-lg font-bold text-primary mt-1">₹{kpis.totalRevenue?.toLocaleString()}</h3>
            <p className="text-[11px] text-emerald-600 font-bold mt-1">Processed Volume</p>
          </div>
          <div className="w-10 h-10 bg-[#eef3ff] text-[#2b6cb0] rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
        </Card>

        <Card className="p-5 border border-outline-variant flex items-center justify-between bg-surface-container-lowest">
          <div>
            <p className="text-label-sm text-secondary font-semibold uppercase tracking-wider">Repeat Rate</p>
            <h3 className="text-headline-lg font-bold text-primary mt-1">{kpis.repeatRate}</h3>
            <p className="text-[11px] text-secondary font-medium mt-1">Repeat Store Visitors</p>
          </div>
          <div className="w-10 h-10 bg-[#f7fafc] text-secondary rounded-lg flex items-center justify-center">
            <RefreshCw className="w-5 h-5" />
          </div>
        </Card>

        <Card className="p-5 border border-outline-variant flex items-center justify-between bg-surface-container-lowest">
          <div>
            <p className="text-label-sm text-secondary font-semibold uppercase tracking-wider">Total Customers</p>
            <h3 className="text-headline-lg font-bold text-primary mt-1">{kpis.totalCustomers}</h3>
            <p className="text-[11px] text-emerald-600 font-bold mt-1">Enrolled Members</p>
          </div>
          <div className="w-10 h-10 bg-[#eef3ff] text-secondary rounded-lg flex items-center justify-center">
            <Store className="w-5 h-5" />
          </div>
        </Card>

        <Card className="p-5 border border-outline-variant flex items-center justify-between bg-surface-container-lowest">
          <div>
            <p className="text-label-sm text-secondary font-semibold uppercase tracking-wider">Points Issued</p>
            <h3 className="text-headline-lg font-bold text-primary mt-1">{kpis.totalPointsIssued}</h3>
            <p className="text-[11px] text-secondary font-medium mt-1">Total Points Granted</p>
          </div>
          <div className="w-10 h-10 bg-[#f7fafc] text-secondary rounded-lg flex items-center justify-center">
            <Gift className="w-5 h-5" />
          </div>
        </Card>
      </div>

      {/* Middle row: Chart panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        <Card className="lg:col-span-2 p-6 border border-outline-variant bg-surface-container-lowest flex flex-col justify-between">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-headline-md font-bold text-[#0F172A]">Loyalty Campaign Performance</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/60 bg-surface-container-low/20 font-semibold text-secondary text-label-sm uppercase tracking-wider">
                  <th className="px-4 py-3">Campaign Name</th>
                  <th className="px-4 py-3">Reward Type</th>
                  <th className="px-4 py-3">Enrolled</th>
                  <th className="px-4 py-3">Redeemed</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30 text-body-md font-medium text-slate-700">
                {campaigns.map((c: any) => (
                  <tr key={c.id} className="hover:bg-surface-container-low/25 transition-colors">
                    <td className="px-4 py-3.5 font-bold text-primary">{c.name}</td>
                    <td className="px-4 py-3.5">{c.rewardType}</td>
                    <td className="px-4 py-3.5">{c.enrolledCount}</td>
                    <td className="px-4 py-3.5 font-bold text-emerald-700">{c.redeemedCount}</td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-emerald-50 text-emerald-700">
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {campaigns.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-secondary font-medium">
                      No campaigns found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Customer Breakdown */}
        <Card className="p-6 border border-outline-variant bg-surface-container-lowest flex flex-col justify-between">
          <div>
            <h3 className="text-headline-md font-bold text-[#0F172A] mb-6">Customer Breakdown</h3>
            
            <div className="flex justify-center relative my-4">
              <svg width="150" height="150" viewBox="0 0 120 120" className="-rotate-90">
                <circle cx="60" cy="60" r="50" fill="none" stroke="#d3e4fe" strokeWidth="12" />
                <circle 
                  cx="60" 
                  cy="60" 
                  r="50" 
                  fill="none" 
                  stroke="black" 
                  strokeWidth="12" 
                  strokeDasharray="220 314" 
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-[#0f172a] leading-none">{kpis.repeatRate}</span>
                <span className="text-[9px] font-bold text-slate-400 mt-1 uppercase tracking-widest">Repeat Rate</span>
              </div>
            </div>
          </div>

          <div className="space-y-3.5">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-black" />
                <span className="text-body-md font-semibold text-[#0F172A]">Active Customers</span>
              </div>
              <span className="text-body-md font-bold text-primary">{kpis.activeCustomers}</span>
            </div>

            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-[#d3e4fe]" />
                <span className="text-body-md font-semibold text-secondary">New This Month</span>
              </div>
              <span className="text-body-md font-bold text-primary">{kpis.newThisMonth}</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
export default AnalyticsPanel;
