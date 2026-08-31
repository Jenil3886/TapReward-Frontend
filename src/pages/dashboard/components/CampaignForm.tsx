import React, { useState, useEffect } from "react";
import Card from "../../../components/Card";
import Button from "../../../components/Button";
import Input from "../../../components/Input";
import { ArrowLeft, Check, Coffee, Gift, Tag } from "lucide-react";
import type { CampaignData } from "../../../types/campaign.ts";
interface CampaignFormProps {
  isEdit: boolean;
  initialData: Omit<CampaignData, "id">;
  onSave: (data: Omit<CampaignData, "id">) => void;
  onCancel: () => void;
}

export const CampaignForm: React.FC<CampaignFormProps> = ({
  isEdit,
  initialData,
  onSave,
  onCancel,
}) => {
  const [formData, setFormData] = useState<Omit<CampaignData, "id">>({
    ...initialData,
  });

  useEffect(() => {
    setFormData({ ...initialData });
  }, [initialData]);

  // Helper to determine icon in the Live Preview
  const getPreviewIcon = (name: string) => {
    const lower = name.toLowerCase();
    if (
      lower.includes("coffee") ||
      lower.includes("latte") ||
      lower.includes("drink")
    ) {
      return <Coffee className="w-6 h-6 text-primary" />;
    }
    if (
      lower.includes("birthday") ||
      lower.includes("cake") ||
      lower.includes("treat")
    ) {
      return <Gift className="w-6 h-6 text-primary" />;
    }
    return <Tag className="w-6 h-6 text-primary" />;
  };

  // Calculations for live preview stamps card
  const stampsTarget = formData.targetStamps || 10;
  const stampsEarned = Math.min(7, stampsTarget - 1);
  const progressPercent = Math.round((stampsEarned / stampsTarget) * 100);

  const handleSave = (status: "Active" | "Draft") => {
    onSave({
      ...formData,
      status: status,
    });
  };

  return (
    <div className="space-y-6 text-left">
      {/* Breadcrumb Header */}
      <div className="py-2 border-b border-outline-variant flex items-center">
        <button
          onClick={onCancel}
          className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-primary transition-all text-label-sm font-bold group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to Rewards
        </button>
      </div>

      <h2 className="text-headline-lg font-bold text-primary tracking-tight">
        {isEdit ? "Edit Reward" : "Create Reward"}
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Form (Span 2) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Card 1: Basic Information */}
          <Card className="p-6 border border-outline-variant text-left space-y-5">
            <h3 className="text-headline-md font-bold text-primary">
              Basic Information
            </h3>

            <div className="space-y-4">
              <Input
                label="Reward Name"
                placeholder="e.g. Free Latte"
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-label-sm font-semibold text-on-surface-variant mb-2">
                    Reward Type
                  </label>
                  <select
                    value={formData.rewardType}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        rewardType: e.target.value,
                      }))
                    }
                    className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1"
                  >
                    <option value="Visit-based">Visit-based</option>
                    <option value="Points-based">Points-based</option>
                  </select>
                </div>

                <div>
                  <label className="block text-label-sm font-semibold text-on-surface-variant mb-2">
                    Requirement (Visits)
                  </label>
                  <select
                    value={formData.targetStamps}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        targetStamps: parseInt(e.target.value),
                      }))
                    }
                    className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1"
                  >
                    <option value={6}>6 visits</option>
                    <option value={8}>8 visits</option>
                    <option value={10}>10 visits</option>
                    <option value={12}>12 visits</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-label-sm font-semibold text-on-surface-variant mb-2">
                  Description
                </label>
                <textarea
                  placeholder="Earn a free latte of your choice after 10 visits."
                  rows={3}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1"
                  required
                />
              </div>
            </div>
          </Card>

          {/* Card 2: Value & Limitations */}
          <Card className="p-6 border border-outline-variant text-left space-y-5">
            <h3 className="text-headline-md font-bold text-primary">
              Value & Limitations
            </h3>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input
                  label="Estimated Value ($)"
                  placeholder="e.g. 4.50"
                  value={formData.estimatedValue || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      estimatedValue: e.target.value,
                    }))
                  }
                />

                <div>
                  <label className="block text-label-sm font-semibold text-on-surface-variant mb-2">
                    Expiry Option
                  </label>
                  <select
                    value={formData.validityDays}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        validityDays: parseInt(e.target.value),
                      }))
                    }
                    className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1"
                  >
                    <option value={0}>No Expiry</option>
                    <option value={15}>15 Days</option>
                    <option value={30}>30 Days</option>
                    <option value={60}>60 Days</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-label-sm font-semibold text-on-surface-variant mb-2">
                  Terms & Conditions
                </label>
                <textarea
                  placeholder="Valid for any medium hot or iced latte. Extras charged separately."
                  rows={3}
                  value={formData.terms || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, terms: e.target.value }))
                  }
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 text-body-md text-on-surface focus:outline-none focus:border-primary focus:ring-1"
                />
              </div>
            </div>
          </Card>

          {/* Form Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-outline-variant">
            <button
              type="button"
              onClick={onCancel}
              className="text-label-md font-bold text-secondary hover:text-primary transition-colors"
            >
              Cancel
            </button>
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="secondary"
                className="w-auto px-6 bg-surface-container-lowest border border-outline-variant"
                onClick={() => handleSave("Draft")}
              >
                Save as Draft
              </Button>
              <Button
                type="button"
                variant="primary"
                className="w-auto px-6 bg-[#000000] text-white hover:bg-black/90"
                onClick={() => handleSave("Active")}
              >
                {isEdit ? "Save Changes" : "+ Create Reward"}
              </Button>
            </div>
          </div>
        </div>

        {/* Right Live Preview Column (Span 1) */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex justify-between items-center px-1">
            <h3 className="text-headline-md font-bold text-primary">
              Live Preview
            </h3>
            <span className="text-[10px] uppercase font-bold tracking-wider text-secondary bg-surface-container px-2.5 py-1 rounded-md">
              Customer View
            </span>
          </div>

          {/* Customer View Stamp Card Mockup */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col items-center">
            {/* Stamp Icon */}
            <div className="w-14 h-14 bg-surface-container rounded-full flex items-center justify-center border border-outline-variant mb-4">
              {getPreviewIcon(formData.name)}
            </div>

            {/* Campaign Name */}
            <h4 className="text-headline-md font-bold text-[#0f172a] text-center mb-1">
              {formData.name || "Reward Name"}
            </h4>
            <p className="text-label-sm text-secondary font-semibold text-center mb-6">
              {formData.rewardType === "Visit-based"
                ? `Visit ${stampsTarget} times to unlock`
                : `Accumulate ${stampsTarget} points to unlock`}
            </p>

            {/* Stamp progress bar */}
            <div className="w-full space-y-2 mb-6">
              <div className="flex justify-between items-center text-[10px] font-bold tracking-wider">
                <span className="text-secondary">PROGRESS</span>
                <span className="text-[#0f172a]">
                  {stampsEarned} / {stampsTarget}
                </span>
              </div>
              <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden border border-outline-variant/35">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Visual slots grid */}
            <div className="w-full bg-surface-container-low p-4 rounded-xl border border-outline-variant/40">
              <div className="grid grid-cols-5 gap-3.5 justify-items-center">
                {/* Checked earned stamps */}
                {Array.from({ length: stampsEarned }).map((_, idx) => (
                  <div
                    key={`earned-${idx}`}
                    className="w-9 h-9 rounded-full bg-[#000000] text-white flex items-center justify-center shadow-inner"
                  >
                    <Check className="w-3.5 h-3.5 stroke-[3px]" />
                  </div>
                ))}

                {/* Remaining unearned slots */}
                {Array.from({ length: stampsTarget - stampsEarned - 1 }).map(
                  (_, idx) => (
                    <div
                      key={`empty-${idx}`}
                      className="w-9 h-9 rounded-full bg-surface-container-lowest border border-outline-variant flex items-center justify-center"
                    />
                  ),
                )}

                {/* Target slot */}
                <div className="w-9 h-9 rounded-full bg-surface-container-lowest border border-outline-variant flex items-center justify-center text-label-sm font-bold text-secondary">
                  {stampsTarget}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CampaignForm;
