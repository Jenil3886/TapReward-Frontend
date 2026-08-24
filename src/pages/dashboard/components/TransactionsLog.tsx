import React, { useState, useEffect, useCallback } from 'react';
import Card from '../../../components/Card';
import { Search, FileText, Download, Plus, Star, Gift, X } from 'lucide-react';
import api from '../../../config/api';

export interface TransactionData {
  id: string;
  transactionId: string;
  customerName: string;
  customerPhone: string;
  amount: number;
  points: number;
  stampDelta: number;
  rewardName: string;
  staffName: string;
  status: string;
  createdAt: string;
}

export const TransactionsLog: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFilter, setDateFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  
  const [transactions, setTransactions] = useState<TransactionData[]>([]);
  const [loading, setLoading] = useState(false);

  // Manual Transaction Modal State
  const [showManualModal, setShowManualModal] = useState(false);
  const [manualForm, setManualForm] = useState({
    customerPhone: '',
    amount: '',
    type: 'Accrual' as 'Accrual' | 'Redemption',
    rewardName: '',
    staffName: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      const params: any = {};
      if (searchQuery) params.search = searchQuery;
      if (dateFilter !== 'All') params.date = dateFilter;
      if (typeFilter !== 'All') params.type = typeFilter;
      if (statusFilter !== 'All') params.status = statusFilter;

      const res = await api.get('/transactions', { params });
      if (res.data?.data?.transactions) {
        setTransactions(res.data.data.transactions);
      }
    } catch (err) {
      console.error('Failed to fetch transactions:', err);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, dateFilter, typeFilter, statusFilter]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualForm.customerPhone || !manualForm.amount) {
      alert('Customer Phone and Amount are required.');
      return;
    }

    try {
      setSubmitting(true);
      await api.post('/transactions/manual', {
        customerPhone: manualForm.customerPhone,
        amount: Number(manualForm.amount),
        type: manualForm.type,
        rewardName: manualForm.rewardName || undefined,
        staffName: manualForm.staffName || undefined,
      });

      alert('Transaction recorded successfully!');
      setShowManualModal(false);
      setManualForm({
        customerPhone: '',
        amount: '',
        type: 'Accrual',
        rewardName: '',
        staffName: '',
      });
      fetchTransactions();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to record manual transaction');
    } finally {
      setSubmitting(false);
    }
  };

  const totalSales = transactions.reduce((sum, t) => sum + (t.amount || 0), 0);
  const totalPoints = transactions.reduce((sum, t) => sum + (t.points || 0), 0);
  const totalRedemptions = transactions.filter(t => t.rewardName && t.rewardName !== '-').length;

  return (
    <div className="space-y-6 text-left">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-headline-lg font-bold text-primary tracking-tight">Transactions</h2>
          <p className="text-body-md text-secondary mt-1">View all store customer purchases, visits, and redemptions.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button 
            onClick={() => alert('Exporting transaction log to CSV...')}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-lg text-label-md font-semibold text-primary hover:bg-surface-container-low transition-colors shadow-sm"
          >
            <Download className="w-4 h-4 text-secondary" />
            Export CSV
          </button>
          <button 
            onClick={() => setShowManualModal(true)}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-primary text-on-primary rounded-lg text-label-md font-semibold hover:bg-primary/95 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            New Register Entry
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-5 border border-outline-variant flex items-center justify-between">
          <div>
            <p className="text-label-sm text-secondary font-semibold uppercase tracking-wider">Total Transactions</p>
            <h3 className="text-headline-lg font-bold text-primary mt-1">{transactions.length}</h3>
            <p className="text-[11px] text-emerald-600 font-bold mt-1">Live Database Log</p>
          </div>
          <div className="w-10 h-10 bg-[#eef3ff] text-[#2b6cb0] rounded-lg flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
        </Card>

        <Card className="p-5 border border-outline-variant flex items-center justify-between">
          <div>
            <p className="text-label-sm text-secondary font-semibold uppercase tracking-wider">Total Volume</p>
            <h3 className="text-headline-lg font-bold text-primary mt-1">₹{totalSales.toLocaleString()}</h3>
            <p className="text-[11px] text-emerald-600 font-bold mt-1">Processed Bill Sales</p>
          </div>
          <div className="w-10 h-10 bg-[#ecfdf5] text-[#047857] rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px] font-bold">payments</span>
          </div>
        </Card>

        <Card className="p-5 border border-outline-variant flex items-center justify-between">
          <div>
            <p className="text-label-sm text-secondary font-semibold uppercase tracking-wider">Points Awarded</p>
            <h3 className="text-headline-lg font-bold text-primary mt-1">{totalPoints}</h3>
            <p className="text-[11px] text-secondary font-medium mt-1">Issued to Customers</p>
          </div>
          <div className="w-10 h-10 bg-[#fef3c7] text-[#b45309] rounded-lg flex items-center justify-center">
            <Star className="w-5 h-5" />
          </div>
        </Card>

        <Card className="p-5 border border-outline-variant flex items-center justify-between">
          <div>
            <p className="text-label-sm text-secondary font-semibold uppercase tracking-wider">Rewards Redeemed</p>
            <h3 className="text-headline-lg font-bold text-primary mt-1">{totalRedemptions}</h3>
            <p className="text-[11px] text-secondary font-medium mt-1">Claimed Counter Rewards</p>
          </div>
          <div className="w-10 h-10 bg-[#fce7f3] text-[#be185d] rounded-lg flex items-center justify-center">
            <Gift className="w-5 h-5" />
          </div>
        </Card>
      </div>

      {/* Filter and search controls */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary pointer-events-none" />
          <input
            type="text"
            placeholder="Search transaction ID, customer name, phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-lg text-body-md text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all shadow-sm"
          />
        </div>

        {/* Dropdowns */}
        <div className="flex flex-wrap items-center gap-3">
          <select 
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="min-w-[130px] bg-surface-container-lowest border border-outline-variant rounded-lg px-3 py-2 text-body-md font-semibold text-primary focus:outline-none"
          >
            <option value="All">All Dates</option>
            <option value="Today">Today</option>
            <option value="Yesterday">Yesterday</option>
          </select>

          <select 
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="min-w-[130px] bg-surface-container-lowest border border-outline-variant rounded-lg px-3 py-2 text-body-md font-semibold text-primary focus:outline-none"
          >
            <option value="All">All Types</option>
            <option value="Accrual">Accrual</option>
            <option value="Redemption">Redemption</option>
          </select>

          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="min-w-[130px] bg-surface-container-lowest border border-outline-variant rounded-lg px-3 py-2 text-body-md font-semibold text-primary focus:outline-none"
          >
            <option value="All">All Status</option>
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
          </select>
        </div>
      </div>

      {/* Transactions list table */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container-lowest">
                <th className="px-6 py-4 text-label-sm font-bold text-secondary uppercase tracking-wider">Transaction Code</th>
                <th className="px-6 py-4 text-label-sm font-bold text-secondary uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-label-sm font-bold text-secondary uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-label-sm font-bold text-secondary uppercase tracking-wider">Points</th>
                <th className="px-6 py-4 text-label-sm font-bold text-secondary uppercase tracking-wider">Reward</th>
                <th className="px-6 py-4 text-label-sm font-bold text-secondary uppercase tracking-wider">Staff</th>
                <th className="px-6 py-4 text-label-sm font-bold text-secondary uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-label-sm font-bold text-secondary uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30 text-body-md">
              {loading ? (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center text-secondary font-medium">
                    Loading transactions log...
                  </td>
                </tr>
              ) : transactions.map((trx) => (
                <tr key={trx.id} className="hover:bg-surface-container-low/50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="bg-surface-container border border-outline-variant rounded px-2.5 py-1 text-label-sm font-mono font-bold text-slate-700">
                      {trx.transactionId}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-primary font-semibold">{trx.customerName}</div>
                      <div className="text-label-sm text-secondary font-medium">{trx.customerPhone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-primary font-bold">₹{trx.amount}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${
                      trx.points >= 0 
                        ? 'bg-emerald-50 text-emerald-700' 
                        : 'bg-rose-50 text-rose-700'
                    }`}>
                      {trx.points >= 0 ? `+${trx.points}` : trx.points}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-primary font-semibold">
                    {trx.rewardName && trx.rewardName !== '-' ? (
                      <span className="flex items-center gap-1.5">
                        <Gift className="w-4 h-4 text-pink-600" />
                        {trx.rewardName}
                      </span>
                    ) : (
                      '-'
                    )}
                  </td>
                  <td className="px-6 py-4 text-secondary font-medium">{trx.staffName || 'System'}</td>
                  <td className="px-6 py-4 text-secondary font-medium">{trx.createdAt}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                      trx.status === 'Completed'
                        ? 'bg-[#ecfdf5] text-[#065f46] border-[#a7f3d0]'
                        : 'bg-[#fffbeb] text-[#d97706] border-[#fde68a]'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        trx.status === 'Completed' ? 'bg-[#059669]' : 'bg-[#d97706]'
                      }`} />
                      {trx.status}
                    </span>
                  </td>
                </tr>
              ))}
              {!loading && transactions.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-6 py-8 text-center text-secondary font-medium">
                    No transaction records found matching your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer info */}
        <div className="px-6 py-4 border-t border-outline-variant bg-surface-container-lowest flex items-center justify-between">
          <div className="text-label-sm text-secondary font-semibold">
            Showing <span className="font-bold text-primary">{transactions.length}</span> transaction(s)
          </div>
        </div>
      </div>

      {/* Manual Register Entry Modal */}
      {showManualModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1b1b1d]/40 backdrop-blur-sm transition-all font-inter">
          <div className="w-full max-w-md bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-xl overflow-hidden text-left p-6">
            <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
              <h3 className="text-headline-md font-semibold text-primary">
                Record Manual Register Entry
              </h3>
              <button
                onClick={() => setShowManualModal(false)}
                className="text-secondary hover:text-primary p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleManualSubmit} className="py-4 space-y-4">
              <div>
                <label className="block text-label-sm font-bold text-on-surface-variant mb-1">
                  Customer Phone *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 9876543210"
                  value={manualForm.customerPhone}
                  onChange={(e) => setManualForm({ ...manualForm, customerPhone: e.target.value })}
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2.5 text-body-md text-primary focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-label-sm font-bold text-on-surface-variant mb-1">
                  Purchase / Bill Amount (₹) *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  placeholder="e.g. 350"
                  value={manualForm.amount}
                  onChange={(e) => setManualForm({ ...manualForm, amount: e.target.value })}
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2.5 text-body-md text-primary focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-label-sm font-bold text-on-surface-variant mb-1">
                  Entry Type
                </label>
                <select
                  value={manualForm.type}
                  onChange={(e) => setManualForm({ ...manualForm, type: e.target.value as any })}
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2.5 text-body-md text-primary focus:outline-none focus:border-primary"
                >
                  <option value="Accrual">Accrual (Earn Points / Stamp)</option>
                  <option value="Redemption">Redemption (Redeem Reward)</option>
                </select>
              </div>

              {manualForm.type === 'Redemption' && (
                <div>
                  <label className="block text-label-sm font-bold text-on-surface-variant mb-1">
                    Reward Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Free Classic Coffee"
                    value={manualForm.rewardName}
                    onChange={(e) => setManualForm({ ...manualForm, rewardName: e.target.value })}
                    className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2.5 text-body-md text-primary focus:outline-none focus:border-primary"
                  />
                </div>
              )}

              <div>
                <label className="block text-label-sm font-bold text-on-surface-variant mb-1">
                  Staff Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Counter Staff"
                  value={manualForm.staffName}
                  onChange={(e) => setManualForm({ ...manualForm, staffName: e.target.value })}
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2.5 text-body-md text-primary focus:outline-none focus:border-primary"
                />
              </div>

              <div className="pt-4 border-t border-outline-variant flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowManualModal(false)}
                  className="px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-label-md font-semibold text-primary hover:bg-surface-container-low transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 bg-primary text-white rounded-lg text-label-md font-semibold hover:bg-primary/95 transition-colors"
                >
                  {submitting ? 'Recording...' : 'Save Entry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionsLog;
