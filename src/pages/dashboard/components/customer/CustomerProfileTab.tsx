import React, { useState } from "react";
import {
  Award,
  QrCode,
  LogOut,
  User as UserIcon,
  Edit2,
  Check,
  X,
} from "lucide-react";
import { useAuth } from "../../../../context/AuthContext";
import type { CustomerProfileTabProps } from "../../../../types/customer.ts";
import { AVAILABLE_AVATARS } from "../../../../data/customer/profileTab.ts";

export const CustomerProfileTab: React.FC<CustomerProfileTabProps> = ({
  user,
  onLogout,
}) => {
  const { updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.fullName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [selectedAvatar, setSelectedAvatar] = useState(
    user?.avatarUrl || AVAILABLE_AVATARS[0],
  );

  const handleSave = () => {
    if (!name.trim()) {
      alert("Name cannot be empty.");
      return;
    }
    updateUser({
      ...user,
      fullName: name,
      email: email,
      avatarUrl: selectedAvatar,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setName(user?.fullName || "");
    setEmail(user?.email || "");
    setSelectedAvatar(user?.avatarUrl || AVAILABLE_AVATARS[0]);
    setIsEditing(false);
  };

  return (
    <div className="space-y-6 text-left pt-6 font-inter">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-headline-md font-bold text-primary flex items-center gap-2">
            <UserIcon className="w-6 h-6 text-primary" />
            My Profile
          </h2>
          <p className="text-body-md text-secondary mt-0.5">
            Manage your digital member settings.
          </p>
        </div>

        <div className="flex gap-2">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="w-9 h-9 rounded-full bg-slate-50 hover:bg-slate-100 text-primary flex items-center justify-center transition-colors shadow-sm border border-outline-variant/60"
              title="Edit Profile"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleCancel}
              className="w-9 h-9 rounded-full bg-slate-50 hover:bg-slate-100 text-secondary flex items-center justify-center transition-colors shadow-sm border border-outline-variant/60"
              title="Cancel Edit"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={onLogout}
            className="w-9 h-9 rounded-full bg-red-50 hover:bg-red-100 text-[#ba1a1a] flex items-center justify-center transition-colors shadow-sm"
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {isEditing ? (
        /* Edit Mode Form */
        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm space-y-6">
          <div className="space-y-4">
            {/* Avatar Selector */}
            <div>
              <label className="block text-label-sm font-bold text-secondary mb-2 uppercase tracking-wider">
                Select Profile Photo
              </label>
              <div className="flex gap-3 py-1">
                {AVAILABLE_AVATARS.map((avatar, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedAvatar(avatar)}
                    className={`w-14 h-14 rounded-full overflow-hidden border-2 relative transition-all ${
                      selectedAvatar === avatar
                        ? "border-black scale-105 shadow-md"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={avatar}
                      alt={`Avatar option ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    {selectedAvatar === avatar && (
                      <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                        <Check className="w-4 h-4 text-white stroke-[3px]" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Full Name input */}
            <div>
              <label className="block text-label-sm font-bold text-secondary mb-1.5 uppercase tracking-wider">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-2.5 rounded-xl border border-outline-variant focus:border-black focus:outline-none transition-all font-semibold"
              />
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-label-sm font-bold text-secondary mb-1.5 uppercase tracking-wider">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-2.5 rounded-xl border border-outline-variant focus:border-black focus:outline-none transition-all font-semibold"
              />
            </div>
          </div>

          <button
            onClick={handleSave}
            className="w-full py-3 bg-[#0F172A] hover:bg-black text-white font-bold rounded-xl text-label-md transition-all shadow-md active:translate-y-0.5"
          >
            Save Profile Changes
          </button>
        </div>
      ) : (
        /* View Mode Card */
        <div className="bg-[#0f172a] text-white p-6 rounded-2xl relative overflow-hidden shadow-lg border border-outline-variant/30">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-8 -mt-8" />

          <div className="flex justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/20 shrink-0 relative">
                <img
                  src={selectedAvatar}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-headline-md font-bold leading-tight">
                  {user?.fullName || "Jenil Savla"}
                </h3>
                <p className="text-label-sm text-slate-400 font-bold uppercase tracking-wider">
                  Digital Loyalty Member
                </p>
              </div>
            </div>
            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-white" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-4">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                Registered Mobile
              </p>
              <p className="text-body-md font-bold font-mono">
                {user?.phone || "+91 98765 43210"}
              </p>
            </div>
            {user?.email && (
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                  Email Address
                </p>
                <p className="text-body-md font-bold">{user?.email}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Personal Member QR Code */}
      {!isEditing && (
        <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 text-center flex flex-col items-center shadow-sm">
          <h3 className="text-label-md font-bold text-primary mb-2">
            My Member QR Code
          </h3>
          <p className="text-body-md text-secondary mb-6 leading-relaxed">
            Let merchants scan this code to link your visit and add stamps
            directly.
          </p>

          <div className="p-4 border border-outline-variant bg-white rounded-2xl shadow-inner mb-2">
            <QrCode className="w-40 h-40 text-[#0F172A]" />
          </div>
          <span className="text-[10px] font-mono font-bold text-secondary uppercase tracking-wider mt-2">
            MEMBER-ID: {user?.id?.slice(0, 8).toUpperCase() || "TR-7K9P2"}
          </span>
        </div>
      )}
    </div>
  );
};
export default CustomerProfileTab;
