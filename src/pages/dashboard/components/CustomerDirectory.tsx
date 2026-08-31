import React, { useState } from "react";
import Card from "../../../components/Card";
import {
  Search,
  Filter,
  ChevronRight,
  Download,
  UserPlus,
  X,
} from "lucide-react";
import api from "../../../config/api";
import type { CustomerData } from "../../../types/customer.ts";

interface CustomerDirectoryProps {
  customers: CustomerData[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSelectCustomer: (customerId: string) => void;
  onRefresh?: () => void;
}

export const CustomerDirectory: React.FC<CustomerDirectoryProps> = ({
  customers,
  searchQuery,
  setSearchQuery,
  onSelectCustomer,
  onRefresh,
}) => {
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [enrollForm, setEnrollForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    vipStatus: false,
  });
  const [submitting, setSubmitting] = useState(false);

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleEnrollSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollForm.fullName || !enrollForm.phone) {
      alert("Customer Name and Phone number are required.");
      return;
    }

    try {
      setSubmitting(true);
      await api.post("/customers/enroll", enrollForm);
      alert("Customer enrolled successfully!");
      setShowEnrollModal(false);
      setEnrollForm({ fullName: "", phone: "", email: "", vipStatus: false });
      if (onRefresh) onRefresh();
    } catch (err: any) {
      alert(err.response?.data?.message || "Failed to enroll customer");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 text-left">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-headline-lg font-bold text-primary tracking-tight">
            Customers
          </h1>
          <p className="text-body-md text-secondary mt-1">
            Manage and understand your loyal store customers.
          </p>
        </div>
        <button
          onClick={() => setShowEnrollModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-lg text-label-md font-semibold hover:bg-primary/95 transition-all shadow-sm"
        >
          <UserPlus className="w-4 h-4" />
          Enroll Customer
        </button>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <h3 className="text-label-sm font-semibold text-secondary uppercase tracking-wider mb-2">
            Enrolled Customers
          </h3>
          <div className="text-headline-lg font-bold text-primary">
            {customers.length}
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="text-label-sm font-semibold text-secondary uppercase tracking-wider mb-2">
            Active Customers
          </h3>
          <div className="text-headline-lg font-bold text-primary">
            {customers.filter((c) => c.status === "Active").length}
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="text-label-sm font-semibold text-secondary uppercase tracking-wider mb-2">
            VIP Members
          </h3>
          <div className="text-headline-lg font-bold text-primary">
            {customers.filter((c) => c.vip).length}
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="text-label-sm font-semibold text-secondary uppercase tracking-wider mb-2">
            Total Visits Logged
          </h3>
          <div className="text-headline-lg font-bold text-primary">
            {customers.reduce((acc, c) => acc + c.totalVisits, 0)}
          </div>
        </Card>
      </div>

      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        {/* Search Input */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-secondary pointer-events-none" />
          <input
            type="text"
            placeholder="Search name, phone, email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-body-md text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
          />
        </div>

        {/* Filters & Export */}
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-label-md font-semibold text-primary hover:bg-surface-container-low transition-colors">
            <Filter className="w-4 h-4 text-secondary" />
            Filter
          </button>
          <button
            onClick={() => alert("Exporting customer directory to CSV...")}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-on-primary rounded-lg text-label-md font-semibold hover:bg-primary/95 transition-colors shadow-sm ml-auto sm:ml-0"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Directory Table */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container-lowest">
                <th className="px-6 py-4 text-label-sm font-bold text-secondary uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-4 text-label-sm font-bold text-secondary uppercase tracking-wider">
                  Visits
                </th>
                <th className="px-6 py-4 text-label-sm font-bold text-secondary uppercase tracking-wider">
                  Points
                </th>
                <th className="px-6 py-4 text-label-sm font-bold text-secondary uppercase tracking-wider">
                  Stamps
                </th>
                <th className="px-6 py-4 text-label-sm font-bold text-secondary uppercase tracking-wider">
                  Last Visit
                </th>
                <th className="px-6 py-4 text-label-sm font-bold text-secondary uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-label-sm font-bold text-secondary uppercase tracking-wider text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/30 text-body-md">
              {filteredCustomers.map((customer) => (
                <tr
                  key={customer.id}
                  onClick={() => onSelectCustomer(customer.id)}
                  className="hover:bg-surface-container-low/50 transition-colors group cursor-pointer"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-fixed text-primary flex items-center justify-center font-bold overflow-hidden border border-outline-variant shrink-0">
                        {customer.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <div className="text-primary font-semibold flex items-center gap-1.5">
                          {customer.name}
                          {customer.vip && (
                            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-[#d3e4fe] text-[#0b1c30]">
                              VIP
                            </span>
                          )}
                        </div>
                        <div className="text-label-sm text-secondary font-medium">
                          {customer.phone}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-primary font-medium">
                    {customer.totalVisits}
                  </td>
                  <td className="px-6 py-4 text-primary font-bold">
                    {customer.points}
                  </td>
                  <td className="px-6 py-4 text-primary font-medium">
                    {customer.rewardsEarned}
                  </td>
                  <td className="px-6 py-4 text-secondary font-medium">
                    {customer.lastVisit}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                        customer.status === "Active"
                          ? "bg-[#ecfdf5] text-[#065f46] border-[#a7f3d0]"
                          : "bg-surface-container-high text-on-surface-variant border-outline-variant"
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>
                  <td
                    className="px-6 py-4 text-right"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => onSelectCustomer(customer.id)}
                      className="text-secondary hover:text-primary p-1.5 rounded-full hover:bg-surface-container-high transition-colors"
                    >
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredCustomers.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="px-6 py-8 text-center text-secondary font-medium"
                  >
                    No enrolled customers found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-outline-variant bg-surface-container-lowest flex items-center justify-between">
          <div className="text-label-sm text-secondary font-semibold">
            Showing{" "}
            <span className="font-bold text-primary">
              {filteredCustomers.length}
            </span>{" "}
            customer(s)
          </div>
        </div>
      </div>

      {/* Manual Customer Enrollment Modal */}
      {showEnrollModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1b1b1d]/40 backdrop-blur-sm transition-all font-inter">
          <div className="w-full max-w-md bg-surface-container-lowest border border-outline-variant rounded-2xl shadow-xl overflow-hidden text-left p-6">
            <div className="flex items-center justify-between pb-4 border-b border-outline-variant">
              <h3 className="text-headline-md font-semibold text-primary">
                Enroll Walk-in Customer
              </h3>
              <button
                onClick={() => setShowEnrollModal(false)}
                className="text-secondary hover:text-primary p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleEnrollSubmit} className="py-4 space-y-4">
              <div>
                <label className="block text-label-sm font-bold text-on-surface-variant mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={enrollForm.fullName}
                  onChange={(e) =>
                    setEnrollForm({ ...enrollForm, fullName: e.target.value })
                  }
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2.5 text-body-md text-primary focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-label-sm font-bold text-on-surface-variant mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 9876543210"
                  value={enrollForm.phone}
                  onChange={(e) =>
                    setEnrollForm({ ...enrollForm, phone: e.target.value })
                  }
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2.5 text-body-md text-primary focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-label-sm font-bold text-on-surface-variant mb-1">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  placeholder="e.g. rahul@example.com"
                  value={enrollForm.email}
                  onChange={(e) =>
                    setEnrollForm({ ...enrollForm, email: e.target.value })
                  }
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2.5 text-body-md text-primary focus:outline-none focus:border-primary"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="vipCheckbox"
                  checked={enrollForm.vipStatus}
                  onChange={(e) =>
                    setEnrollForm({
                      ...enrollForm,
                      vipStatus: e.target.checked,
                    })
                  }
                  className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary"
                />
                <label
                  htmlFor="vipCheckbox"
                  className="text-label-md font-semibold text-primary cursor-pointer"
                >
                  Mark as VIP Member
                </label>
              </div>

              <div className="pt-4 border-t border-outline-variant flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowEnrollModal(false)}
                  className="px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg text-label-md font-semibold text-primary hover:bg-surface-container-low transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 bg-primary text-white rounded-lg text-label-md font-semibold hover:bg-primary/95 transition-colors"
                >
                  {submitting ? "Enrolling..." : "Enroll Customer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerDirectory;
