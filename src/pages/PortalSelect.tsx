import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Award,
  Store,
  Smartphone,
  Sparkles,
  TrendingUp,
  Printer,
  CheckCircle2,
  ArrowRight,
  QrCode,
  Layers,
} from "lucide-react";
import { ROUTES } from "../constants/routes.ts";

export const PortalSelect: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 antialiased font-inter overflow-x-hidden text-left">
      {/* Background Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-fuchsia-600/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-[450px] h-[450px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* HEADER NAVBAR */}
      <header className="relative z-50 max-w-7xl mx-auto px-6 h-20 flex justify-between items-center border-b border-slate-900 bg-slate-950/60 backdrop-blur-md">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-fuchsia-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Award className="w-5.5 h-5.5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
            TapReward
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(ROUTES.BUSINESS.LOGIN)}
            className="text-label-md font-semibold text-slate-400 hover:text-white transition-colors"
          >
            Merchant Portal
          </button>

          <button
            onClick={() => navigate(ROUTES.CUSTOMER.LOGIN)}
            className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-950 font-bold text-label-sm transition-all shadow-md active:translate-y-0.5"
          >
            Start Free
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-24 md:pt-24 md:pb-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Hero Left Column */}
        <div className="lg:col-span-7 space-y-8 max-w-2xl">
          {/* Subtitle Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-bold text-indigo-400 uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            QR-Based Customer Loyalty Platform
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
            Turn everyday visitors into{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
              loyal regulars.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 leading-relaxed font-medium">
            Setup digital stamp cards in minutes. No apps for customers to
            download. They scan once to join, earn visits, and unlock free
            rewards.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button
              onClick={() => navigate(ROUTES.BUSINESS.REGISTER)}
              className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-fuchsia-600 text-white font-extrabold rounded-2xl text-body-md hover:brightness-110 hover:shadow-lg hover:shadow-indigo-500/20 transition-all flex items-center justify-center gap-2 active:translate-y-0.5"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={() =>
                navigate(`${ROUTES.CUSTOMER.LOGIN}?merchant=Tea+House`)
              }
              className="px-8 py-4 bg-slate-900/60 border border-slate-800 hover:bg-slate-900 hover:border-slate-700 text-slate-200 font-bold rounded-2xl text-body-md transition-all flex items-center justify-center gap-2 active:translate-y-0.5"
            >
              <Smartphone className="w-5 h-5 text-fuchsia-400" />
              View Demo Wallet
            </button>
          </div>

          {/* Micro social proof */}
          <div className="flex flex-wrap gap-x-8 gap-y-3 pt-4 text-slate-500 font-bold text-xs uppercase tracking-wider">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              14-Day Free Trial
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              No Credit Card Required
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Set up in 5 minutes
            </div>
          </div>
        </div>

        {/* Hero Right Column: Dashboard Previews Graphic */}
        <div className="lg:col-span-5 relative mt-8 lg:mt-0 flex justify-center">
          {/* Decorative Glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 to-fuchsia-500/20 rounded-3xl filter blur-3xl -z-10" />

          {/* Mockup Frame Container */}
          <div className="relative w-full max-w-[340px] bg-slate-900/60 border border-slate-800 p-6 rounded-3xl shadow-2xl backdrop-blur-sm space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-slate-800/80">
              <div className="flex items-center gap-2">
                <Store className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Tea House Rewards
                </span>
              </div>
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>

            {/* Stamp card visualization */}
            <div className="bg-[#0f172a] rounded-2xl p-5 border border-slate-800 text-left space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-label-md font-extrabold text-white">
                    Tea House
                  </h4>
                  <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest mt-0.5">
                    VIP Member
                  </p>
                </div>
                <Award className="w-5 h-5 text-fuchsia-400" />
              </div>

              {/* Stamp slots grid */}
              <div className="grid grid-cols-5 gap-2.5 py-2">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className="aspect-square rounded-full bg-gradient-to-tr from-indigo-600 to-fuchsia-600 flex items-center justify-center text-[10px] font-bold text-white shadow-md shadow-indigo-500/20"
                  >
                    ✓
                  </div>
                ))}
                {[4, 5].map((s) => (
                  <div
                    key={s}
                    className="aspect-square rounded-full bg-slate-800 border-2 border-dashed border-slate-700 flex items-center justify-center text-[10px] font-bold text-slate-500"
                  />
                ))}
              </div>

              <div className="flex justify-between items-end text-[10px] text-slate-400 font-bold uppercase tracking-widest pt-1">
                <span>3 of 5 Stamps</span>
                <span>Buy 5 Get 1 Free</span>
              </div>
            </div>

            {/* Micro stats display */}
            <div className="grid grid-cols-2 gap-3.5">
              <div className="bg-slate-950/80 border border-slate-850 p-3.5 rounded-xl text-left">
                <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">
                  Visits Today
                </p>
                <p className="text-lg font-bold text-white mt-0.5">142</p>
              </div>
              <div className="bg-slate-950/80 border border-slate-850 p-3.5 rounded-xl text-left">
                <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">
                  Rewards Claimed
                </p>
                <p className="text-lg font-bold text-white mt-0.5">28</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="relative z-10 border-t border-slate-900 bg-slate-950/30 py-24">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-16">
          <div className="space-y-4 max-w-xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              How it works
            </h2>
            <p className="text-slate-400 font-medium">
              Get your loyalty program running in 3 simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-slate-900/40 border border-slate-900/60 p-8 rounded-3xl space-y-5 text-center hover:border-slate-800 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                1. Design your stamp card
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Choose your reward targets (e.g. Buy 5 get 1 free) and customize
                the brand colors and tags to match your storefront.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-900/40 border border-slate-900/60 p-8 rounded-3xl space-y-5 text-center hover:border-slate-800 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-400 flex items-center justify-center mx-auto">
                <Printer className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                2. Place your shop QR code
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Download your custom QR flyer and place it on your cashier
                counter. Customers simply scan it with their default phone
                camera.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-900/40 border border-slate-900/60 p-8 rounded-3xl space-y-5 text-center hover:border-slate-800 transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mx-auto">
                <QrCode className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">
                3. Stamp and reward
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Scan customer QR codes from any device to instantly issue
                stamps, log visits, and unlock free treats.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Feature Left text */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
              A complete toolkit built for small businesses.
            </h2>
            <p className="text-slate-400 leading-relaxed font-medium">
              We took away the friction of complex loyalty setups so that you
              can focus on building relationships with your guests.
            </p>
            <button
              onClick={() => navigate(ROUTES.BUSINESS.REGISTER)}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-label-sm transition-all shadow-md inline-flex items-center gap-1.5 active:translate-y-0.5"
            >
              Explore all features
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Feature Right Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Feature 1 */}
            <div className="bg-slate-900/20 border border-slate-900/60 p-6 rounded-2xl text-left space-y-3">
              <Smartphone className="w-5 h-5 text-indigo-400" />
              <h4 className="font-bold text-white">Zero apps to download</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Customers check in directly via mobile browsers. No app store
                installs, no friction, maximum signups.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-slate-900/20 border border-slate-900/60 p-6 rounded-2xl text-left space-y-3">
              <TrendingUp className="w-5 h-5 text-fuchsia-400" />
              <h4 className="font-bold text-white">Real-time statistics</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Track return rates, visits metrics, claimed stamps, and customer
                counts right from your merchant dashboard.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-slate-900/20 border border-slate-900/60 p-6 rounded-2xl text-left space-y-3">
              <QrCode className="w-5 h-5 text-purple-400" />
              <h4 className="font-bold text-white">Double-sided scanner</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Customers scan to join, and merchants scan to check out or add
                stamps from any phone or register camera.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-slate-900/20 border border-slate-900/60 p-6 rounded-2xl text-left space-y-3">
              <Store className="w-5 h-5 text-emerald-400" />
              <h4 className="font-bold text-white">
                Customer Relationship Directory
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Manage your regular members, view audit trails, manually update
                stamps, and toggle VIP tiers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BOTTOM BANNER */}
      <section className="relative z-10 border-t border-slate-900 bg-gradient-to-b from-slate-950 to-slate-900 py-20 text-center">
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
            Ready to grow your customer retention?
          </h2>
          <p className="text-slate-400 text-base md:text-lg max-w-xl mx-auto font-medium">
            Start your 14-day free trial. Setup takes less than 5 minutes. No
            credit card required.
          </p>

          <div>
            <button
              onClick={() => navigate(ROUTES.BUSINESS.REGISTER)}
              className="px-8 py-4 bg-white text-slate-950 font-extrabold rounded-2xl text-body-md hover:bg-slate-100 transition-all shadow-xl shadow-white/5 inline-flex items-center gap-2 active:translate-y-0.5"
            >
              Launch Your Program Now
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="pt-4">
            <button
              onClick={() => navigate(ROUTES.CUSTOMER.LOGIN)}
              className="text-label-sm font-semibold text-slate-500 hover:text-slate-300 transition-colors uppercase tracking-wider"
            >
              Are you a customer? Open your loyalty wallet
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-slate-950 bg-slate-950 py-10 text-center text-slate-600 text-xs font-semibold">
        &copy; {new Date().getFullYear()} TapReward Inc. All rights reserved.
      </footer>
    </div>
  );
};

export default PortalSelect;
