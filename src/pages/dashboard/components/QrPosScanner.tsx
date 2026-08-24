import React, { useState } from 'react';
import Card from '../../../components/Card';
import { QrCode, FileText } from 'lucide-react';
import api from '../../../config/api';

interface POSSession {
  time: string;
  code: string;
  amount: string;
  status: 'Completed' | 'Expired' | 'Pending';
  customerName?: string;
}

export const QrPosScanner: React.FC = () => {
  const [billAmount, setBillAmount] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatedCode, setGeneratedCode] = useState<POSSession | null>(null);
  const [sessions, setSessions] = useState<POSSession[]>([]);

  const handleCompleteBill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!billAmount) return;

    try {
      setLoading(true);
      const res = await api.post('/pos/bill', {
        amount: Number(billAmount),
      });

      if (res.data?.data?.session) {
        const s = res.data.data.session;
        const now = new Date();
        const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        const newSession: POSSession = {
          time: timeString,
          code: s.code,
          amount: `₹ ${s.amount.toFixed(2)}`,
          status: s.status as any,
          customerName: 'Guest Customer',
        };

        setGeneratedCode(newSession);
        setSessions((prev) => [newSession, ...prev]);
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to generate POS bill session');
    } finally {
      setLoading(false);
    }
  };

  const handleSimulateScan = async () => {
    if (!generatedCode) return;
    try {
      const res = await api.post(`/pos/session/${generatedCode.code}/simulate-confirm`, {
        customerPhone: '+919876543210',
      });

      if (res.data?.data?.session) {
        alert('Simulated customer scan confirmed! Points & stamps awarded.');
        setGeneratedCode((prev) => (prev ? { ...prev, status: 'Completed' } : null));
        setSessions((prev) =>
          prev.map((s) => (s.code === generatedCode.code ? { ...s, status: 'Completed' } : s))
        );
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to confirm POS scan');
    }
  };

  const handleCancelSession = async () => {
    if (!generatedCode) return;
    try {
      await api.post(`/pos/session/${generatedCode.code}/cancel`);
      alert('POS session cancelled.');
      setGeneratedCode((prev) => (prev ? { ...prev, status: 'Expired' } : null));
      setSessions((prev) =>
        prev.map((s) => (s.code === generatedCode.code ? { ...s, status: 'Expired' } : s))
      );
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to cancel POS session');
    }
  };

  const handleStartNewBill = () => {
    setBillAmount('');
    setInvoiceNumber('');
    setGeneratedCode(null);
  };

  return (
    <div className="space-y-6 text-left font-inter">
      <div className="flex items-center gap-3 py-2 border-b border-outline-variant">
        <div className="w-8 h-8 rounded-full bg-slate-200 text-[#0F172A] flex items-center justify-center font-bold text-label-sm">
          POS
        </div>
        <h2 className="text-headline-md font-bold text-primary">Point of Sale</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <Card className="p-6 border border-outline-variant flex flex-col justify-between h-full bg-surface-container-lowest">
          <form onSubmit={handleCompleteBill} className="space-y-5">
            <div>
              <h3 className="text-headline-md font-bold text-[#0F172A]">New Checkout Session</h3>
              <p className="text-label-sm text-secondary font-semibold mt-1">
                Generate a dynamic QR checkout code for customer loyalty claims.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-label-sm font-bold text-on-surface-variant mb-2">
                  Bill Amount (₹) *
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary text-body-md font-semibold font-mono">
                    ₹
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={billAmount}
                    onChange={(e) => setBillAmount(e.target.value)}
                    className="w-full pl-8 pr-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg text-body-md text-primary font-mono focus:outline-none focus:border-primary"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-label-sm font-bold text-on-surface-variant mb-2">
                  Bill/Invoice Ref Number (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. INV-2023-001"
                  value={invoiceNumber}
                  onChange={(e) => setInvoiceNumber(e.target.value)}
                  className="w-full px-4 py-3 bg-surface-container-lowest border border-outline-variant rounded-lg text-body-md text-primary focus:outline-none focus:border-primary"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-black hover:bg-black/90 text-on-primary font-bold rounded-lg text-label-md transition-all active:scale-[0.99] mt-6"
            >
              {loading ? 'Generating POS Code...' : 'Complete Bill & Generate Code'}
            </button>
          </form>
        </Card>

        <Card className="p-6 border border-outline-variant flex flex-col items-center justify-between text-center min-h-[400px] bg-surface-container-lowest">
          {generatedCode ? (
            <>
              <div className="w-14 h-14 bg-blue-50 border border-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-2">
                <FileText className="w-6 h-6" />
              </div>

              <div className="space-y-1">
                <h3 className="text-headline-md font-bold text-[#0F172A]">Visit Code Generated</h3>
              </div>

              <div className="w-full max-w-sm bg-surface-container-low border border-outline-variant/60 rounded-xl p-5 text-left space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-label-md font-bold text-primary">{generatedCode.customerName}</p>
                    <p className="text-[11px] text-secondary font-semibold">Active Session</p>
                  </div>
                  <div className="text-right">
                    <p className="text-label-md font-bold text-primary">{generatedCode.amount}</p>
                  </div>
                </div>

                <div className="border-t border-outline-variant/30 pt-3">
                  <p className="text-[10px] uppercase font-bold text-secondary tracking-wider text-center mb-1">
                    Checkout Code
                  </p>
                  <p className="text-headline-lg font-mono font-bold text-center tracking-wider bg-surface-container-lowest border border-outline-variant rounded-lg py-2.5 text-primary">
                    {generatedCode.code}
                  </p>
                </div>

                <div className="flex justify-center pt-1">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                    generatedCode.status === 'Completed'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      : generatedCode.status === 'Expired'
                      ? 'bg-[#ffdad6] text-[#93000a] border-[#ffdad6]'
                      : 'bg-amber-50 text-amber-800 border-amber-200 animate-pulse'
                  }`}>
                    {generatedCode.status}
                  </span>
                </div>
              </div>

              {generatedCode.status === 'Pending' && (
                <div className="flex gap-3 w-full max-w-sm mt-4">
                  <button
                    type="button"
                    onClick={handleSimulateScan}
                    className="flex-1 py-2.5 bg-emerald-700 text-white font-bold rounded-lg text-label-sm"
                  >
                    Simulate Scan
                  </button>
                  <button
                    type="button"
                    onClick={handleCancelSession}
                    className="flex-1 py-2.5 bg-rose-100 text-rose-700 font-bold rounded-lg text-label-sm"
                  >
                    Cancel Session
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handleStartNewBill}
                className="px-6 py-2.5 border border-outline-variant bg-surface-container-lowest hover:bg-surface-container rounded-lg text-label-md font-bold text-primary transition-all mt-4 shadow-sm"
              >
                Start New Bill
              </button>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center py-12">
              <QrCode className="w-16 h-16 text-slate-300 stroke-[1.5px] mb-4" />
              <h4 className="text-headline-md font-bold text-slate-400">Waiting for Transaction</h4>
              <p className="text-body-md text-secondary max-w-xs mt-2">
                Enter bill amount on the left to generate a real checkout session code.
              </p>
            </div>
          )}
        </Card>
      </div>

      <Card className="border border-outline-variant bg-surface-container-lowest">
        <div className="p-5 border-b border-outline-variant">
          <h3 className="text-label-md font-bold text-primary">Recent Checkout Sessions</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container-low/30 font-semibold text-secondary text-label-sm uppercase tracking-wider">
                <th className="px-6 py-3.5">Time</th>
                <th className="px-6 py-3.5">Checkout Code</th>
                <th className="px-6 py-3.5">Amount</th>
                <th className="px-6 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30 text-body-md font-medium text-slate-700">
              {sessions.map((s, idx) => (
                <tr key={idx} className="hover:bg-surface-container-low/20 transition-colors">
                  <td className="px-6 py-3.5 text-secondary">{s.time}</td>
                  <td className="px-6 py-3.5 font-mono font-bold text-primary">{s.code}</td>
                  <td className="px-6 py-3.5 font-bold text-primary">{s.amount}</td>
                  <td className="px-6 py-3.5 font-semibold">{s.status}</td>
                </tr>
              ))}
              {sessions.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-6 text-center text-secondary font-medium">
                    No active sessions created in this session.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
export default QrPosScanner;
