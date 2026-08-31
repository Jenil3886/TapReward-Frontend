import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Coffee, ChevronDown, ArrowLeft, Award, QrCode } from "lucide-react";
import { ROUTES } from "../../constants/routes.ts";

export const CustomerLogin: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [searchParams] = useSearchParams();

  // Dynamic merchant name from URL params (e.g. ?merchant=Tea+House)
  const merchantName = searchParams.get("merchant") || "Tea House";

  const [phone, setPhone] = useState("");
  const [countryCode] = useState("+91");
  const [step, setStep] = useState<"landing" | "phone" | "otp" | "success">(
    "landing",
  );
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [agreed, setAgreed] = useState(false);

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    if (!agreed) {
      alert("Please agree to the Terms of Service and Privacy Policy.");
      return;
    }
    setLoading(true);
    setError(null);

    // Simulate OTP delivery
    setTimeout(() => {
      setLoading(false);
      setStep("otp");
    }, 800);
  };

  const handleOtpChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return;

    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);

    // Focus next input slot
    if (element.value !== "" && element.nextElementSibling) {
      (element.nextElementSibling as HTMLInputElement).focus();
    }
  };

  const handleOtpKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (
      e.key === "Backspace" &&
      otp[index] === "" &&
      e.currentTarget.previousElementSibling
    ) {
      (e.currentTarget.previousElementSibling as HTMLInputElement).focus();
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < 4) return;

    setLoading(true);
    setError(null);

    setTimeout(() => {
      // Allow code 1234 as requested by the user
      if (code === "1234") {
        setStep("success");
      } else {
        setError("Invalid OTP code. Please enter 1234 to verify.");
      }
      setLoading(false);
    }, 800);
  };

  const handleStartEarning = () => {
    const mockToken = "mock-customer-session-token-v2";
    const mockUser = {
      id: `cust-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName: "Jenil Savla",
      email: "hello@dailygrind.com",
      phone: `${countryCode} ${phone}`,
      role: "CUSTOMER" as const,
      avatarUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop",
    };

    login(mockToken, mockUser);
    navigate(ROUTES.CUSTOMER.DASHBOARD);
  };

  return (
    <div className="min-h-screen w-full bg-slate-900 flex items-center justify-center p-0 sm:p-4 font-inter text-left">
      {/* Outer Mobile Frame Container emulator */}
      <div className="w-full max-w-[390px] min-h-screen sm:min-h-[760px] sm:max-h-[800px] bg-white sm:rounded-[36px] sm:shadow-2xl overflow-hidden flex flex-col relative border border-slate-200">
        {/* ======================================= */}
        {/* STEP 1: BUSINESS LANDING PAGE           */}
        {/* ======================================= */}
        {step === "landing" && (
          <div className="flex-1 flex flex-col justify-between bg-white overflow-y-auto">
            {/* Cover photo */}
            <div className="h-[200px] relative bg-slate-100 shrink-0">
              <img
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=600&auto=format&fit=crop"
                alt="Cafe cover banner"
                className="w-full h-full object-cover filter brightness-[0.85]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/25" />
            </div>

            {/* Shop details block */}
            <div className="px-6 -mt-10 relative z-10 flex-1 flex flex-col justify-between pb-8">
              <div>
                <div className="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center border-4 border-white mb-4">
                  <div className="w-full h-full rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center">
                    <Coffee className="w-6 h-6 text-[#0F172A]" />
                  </div>
                </div>

                <span className="text-[11px] font-bold text-[#be185d] tracking-wider uppercase">
                  Fine Teas & Blends
                </span>
                <h2 className="text-headline-lg font-bold text-primary tracking-tight mt-1">
                  {merchantName}
                </h2>
                <p className="text-body-md text-secondary mt-2">
                  Join our loyalty program to earn free tea and exclusive
                  rewards.
                </p>

                {/* How it works segment */}
                <div className="mt-8 space-y-5">
                  <h3 className="text-label-sm font-bold text-primary uppercase tracking-wider">
                    How it works
                  </h3>

                  <div className="flex gap-4">
                    <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold shrink-0">
                      1
                    </div>
                    <div>
                      <p className="text-label-md font-bold text-primary">
                        Scan once to join
                      </p>
                      <p className="text-label-sm text-secondary mt-0.5">
                        Create your account in seconds using just your phone.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold shrink-0">
                      2
                    </div>
                    <div>
                      <p className="text-label-md font-bold text-primary">
                        Earn visits on every purchase
                      </p>
                      <p className="text-label-sm text-secondary mt-0.5">
                        Collect a stamp every time you buy a tea or pastry.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold shrink-0">
                      3
                    </div>
                    <div>
                      <p className="text-label-md font-bold text-primary">
                        Unlock free rewards
                      </p>
                      <p className="text-label-sm text-secondary mt-0.5">
                        Redeem your stamps for free drinks and special
                        discounts.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-8 space-y-3">
                <button
                  onClick={() => setStep("phone")}
                  className="w-full py-4 bg-black text-white font-bold rounded-xl text-label-md hover:bg-black/90 transition-all flex items-center justify-center gap-2"
                >
                  Get Started →
                </button>

                <button
                  onClick={() => setStep("phone")}
                  className="w-full py-2 bg-transparent text-secondary text-label-sm font-bold hover:text-primary transition-colors text-center"
                >
                  Already a member? Sign in
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* STEP 2: PHONE INPUT PAGE                */}
        {/* ======================================= */}
        {step === "phone" && (
          <div className="flex-1 flex flex-col justify-between bg-white">
            {/* Top cover image */}
            <div className="h-[210px] relative bg-slate-100 shrink-0">
              <img
                src="https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=200&auto=format&fit=crop"
                alt="Matcha Latte Art"
                className="w-full h-full object-cover filter brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/20" />
            </div>

            {/* Form & inputs */}
            <div className="px-6 -mt-10 relative z-10 flex-1 flex flex-col justify-between pb-8">
              <div>
                <div className="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center border-4 border-white mb-4">
                  <div className="w-full h-full rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center">
                    <Coffee className="w-6 h-6 text-[#0F172A]" />
                  </div>
                </div>

                <h2 className="text-headline-md font-bold text-primary tracking-tight">
                  Join {merchantName} Rewards
                </h2>
                <p className="text-body-md text-secondary mt-1 font-medium">
                  Enter your phone number to get started and earn your first
                  visit.
                </p>

                {/* Input form */}
                <form onSubmit={handlePhoneSubmit} className="space-y-6 mt-8">
                  <div>
                    <label className="block text-label-sm font-bold text-secondary mb-2 uppercase tracking-wider">
                      Phone Number
                    </label>
                    <div className="flex border border-outline-variant rounded-xl overflow-hidden focus-within:border-black transition-all shadow-sm">
                      {/* Flag country selector dropdown prefix */}
                      <div className="bg-slate-50 px-3 flex items-center gap-1 border-r border-outline-variant cursor-pointer hover:bg-slate-100 transition-colors">
                        <span className="text-xl">
                          {countryCode === "+91" ? "🇮🇳" : "🇺🇸"}
                        </span>
                        <span className="text-label-md font-bold text-primary">
                          {countryCode}
                        </span>
                        <ChevronDown className="w-3.5 h-3.5 text-secondary" />
                      </div>

                      {/* Phone field */}
                      <input
                        type="tel"
                        required
                        placeholder="98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="flex-1 px-4 py-3 bg-transparent text-body-md text-primary font-semibold focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Agreement checkbox */}
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-1 rounded border-outline-variant text-black focus:ring-black"
                    />
                    <span className="text-label-sm text-secondary font-medium leading-tight">
                      I agree to the Terms of Service and Privacy Policy.
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 bg-black text-white font-bold rounded-xl text-label-md hover:bg-black/90 transition-all flex items-center justify-center gap-2 shadow-md active:translate-y-0.5"
                  >
                    {loading ? "Sending code..." : "Send Verification Code →"}
                  </button>
                </form>
              </div>

              {/* No installation note */}
              <div className="text-[10px] text-secondary font-bold uppercase tracking-wider text-center pt-4">
                No app installation required
              </div>
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* STEP 3: OTP VERIFICATION PAGE           */}
        {/* ======================================= */}
        {step === "otp" && (
          <div className="flex-1 flex flex-col justify-between bg-white">
            {/* Top image decoration */}
            <div className="h-[210px] relative bg-slate-100 shrink-0">
              <img
                src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=200&auto=format&fit=crop"
                alt="Two coffee mugs"
                className="w-full h-full object-cover filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/20" />
            </div>

            {/* OTP form body */}
            <div className="px-6 -mt-10 relative z-10 flex-1 flex flex-col justify-between pb-8">
              <div>
                {/* Back link */}
                <div className="mb-4">
                  <button
                    onClick={() => setStep("phone")}
                    className="inline-flex items-center gap-1.5 text-label-sm text-secondary hover:text-primary transition-colors font-bold"
                  >
                    <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                    Back
                  </button>
                </div>

                <div className="w-16 h-16 rounded-full bg-[#0f172a] shadow-md flex items-center justify-center border-4 border-white mb-4">
                  <Award className="w-6 h-6 text-white" />
                </div>

                <h2 className="text-headline-md font-bold text-primary tracking-tight">
                  Verify Your Number
                </h2>
                <p className="text-body-md text-secondary mt-1 font-medium">
                  We've sent a 4-digit code to{" "}
                  <span className="text-primary font-bold">
                    {countryCode} {phone}
                  </span>
                </p>

                {/* Verification form */}
                <form onSubmit={handleVerifyOtp} className="space-y-6 mt-8">
                  <div className="flex justify-center gap-4">
                    {otp.map((data, index) => (
                      <input
                        key={index}
                        type="text"
                        maxLength={1}
                        value={data}
                        onChange={(e) => handleOtpChange(e.target, index)}
                        onKeyDown={(e) => handleOtpKeyDown(e, index)}
                        className="w-12 h-14 text-center bg-slate-50 border border-outline-variant focus:border-black rounded-xl text-xl font-bold focus:outline-none focus:ring-1 focus:ring-black/20 transition-all"
                      />
                    ))}
                  </div>

                  {error && (
                    <p className="text-label-sm font-bold text-[#ba1a1a] text-center">
                      {error}
                    </p>
                  )}

                  <div className="text-center text-label-sm text-secondary font-medium">
                    Resend code in{" "}
                    <span className="text-primary font-bold">00:45</span>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || otp.join("").length < 4}
                    className="w-full py-4 bg-black text-white font-bold rounded-xl text-label-md hover:bg-black/90 transition-all flex items-center justify-center gap-2 shadow-md active:translate-y-0.5 disabled:opacity-50"
                  >
                    {loading ? "Verifying..." : "Verify & Join →"}
                  </button>
                </form>
              </div>

              {/* Resend note link */}
              <div className="text-center space-y-1">
                <p className="text-label-sm text-secondary font-medium">
                  Didn't receive the code?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    alert("Simulated code: 1234 has been generated.");
                    setOtp(["1", "2", "3", "4"]);
                  }}
                  className="text-label-sm font-bold text-primary hover:underline"
                >
                  Resend Code
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* STEP 4: WELCOME SUCCESS PAGE            */}
        {/* ======================================= */}
        {step === "success" && (
          <div className="flex-1 flex flex-col justify-between bg-white">
            {/* Top image decoration */}
            <div className="h-[210px] relative bg-slate-100 shrink-0">
              <img
                src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=200&auto=format&fit=crop"
                alt="Matcha Latte Art"
                className="w-full h-full object-cover filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/20" />
            </div>

            {/* Success details */}
            <div className="px-6 -mt-10 relative z-10 flex-1 flex flex-col justify-between pb-8">
              <div>
                <div className="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center border-4 border-white mb-4 mx-auto">
                  <div className="w-full h-full rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center">
                    <Coffee className="w-6 h-6 text-[#0F172A]" />
                  </div>
                </div>

                <div className="text-center space-y-2">
                  <h2 className="text-headline-md font-bold text-primary tracking-tight">
                    Welcome to {merchantName}!
                  </h2>
                  <p className="text-body-md text-secondary font-medium leading-relaxed">
                    You are now a member of our loyalty program. Start earning
                    rewards on your next purchase.
                  </p>
                </div>

                {/* Member Card preview */}
                <div className="mt-8 bg-[#0f172a] text-white p-5 rounded-2xl relative overflow-hidden shadow-lg border border-outline-variant/35 text-left">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-8 -mt-8" />

                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-headline-md font-bold leading-tight">
                        {merchantName}
                      </h3>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
                        VIP Member
                      </p>
                    </div>
                    <Coffee className="w-5 h-5 text-white" />
                  </div>

                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[8px] uppercase tracking-wider text-slate-400 font-bold">
                        Member Since
                      </p>
                      <p className="text-label-sm font-bold mt-0.5">
                        {new Date().toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                    <QrCode className="w-7 h-7 text-white opacity-80" />
                  </div>
                </div>
              </div>

              {/* Start earning trigger */}
              <button
                onClick={handleStartEarning}
                className="w-full py-4 bg-black text-white font-bold rounded-xl text-label-md hover:bg-black/90 transition-all flex items-center justify-center gap-2 shadow-md active:translate-y-0.5"
              >
                Start Earning →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomerLogin;
