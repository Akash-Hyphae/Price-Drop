import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { User, Heart, Bell, ExternalLink, Settings, ShieldCheck, Flame } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { favorites, alerts } = useApp();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Header Profile Card */}
      <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/80 shadow-lg shadow-slate-200/40 mb-8 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
        <div className="w-20 h-20 rounded-2xl bg-blue-600 text-white font-black text-2xl flex items-center justify-center shadow-md shadow-blue-500/30">
          JD
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">John Doe</h1>
          <p className="text-xs text-slate-500 mb-3">johndoe@example.com • Member since 2025</p>
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-emerald-100/80 backdrop-blur-xs text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full">
              <ShieldCheck className="w-3.5 h-3.5" />
              Verified Deal Hunter
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold bg-blue-100/80 backdrop-blur-xs text-blue-800 border border-blue-200 px-3 py-1 rounded-full">
              <Flame className="w-3.5 h-3.5 text-blue-600" />
              Instant Alerts Active
            </span>
          </div>
        </div>
      </div>

      {/* Quick Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        
        <Link
          to="/favorites"
          className="p-6 bg-white/70 backdrop-blur-md rounded-3xl border border-white/80 hover:border-blue-300 hover:shadow-lg transition-all flex items-center justify-between group"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-rose-50 rounded-2xl text-rose-600 group-hover:scale-110 transition-transform shadow-xs">
              <Heart className="w-6 h-6 fill-rose-500 text-rose-500" />
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900">{favorites.length}</div>
              <div className="text-xs text-slate-500 font-semibold">Saved Products</div>
            </div>
          </div>
          <span className="text-xs font-bold text-blue-600">View →</span>
        </Link>

        <Link
          to="/alerts"
          className="p-6 bg-white/70 backdrop-blur-md rounded-3xl border border-white/80 hover:border-blue-300 hover:shadow-lg transition-all flex items-center justify-between group"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-50 rounded-2xl text-blue-600 group-hover:scale-110 transition-transform shadow-xs">
              <Bell className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-slate-900">{alerts.length}</div>
              <div className="text-xs text-slate-500 font-semibold">Active Price Alerts</div>
            </div>
          </div>
          <span className="text-xs font-bold text-blue-600">Manage →</span>
        </Link>

      </div>

      {/* Preferences Section */}
      <div className="bg-white/70 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/80 shadow-lg shadow-slate-200/40 space-y-6">
        <h3 className="text-base font-bold text-slate-900">Notification Settings</h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200/60">
            <div>
              <div className="text-xs font-bold text-slate-800">Email Price Drop Alerts</div>
              <div className="text-[11px] text-slate-400">Receive instant alerts when tracked items drop in price</div>
            </div>
            <input type="checkbox" defaultChecked className="accent-blue-600 w-4 h-4 cursor-pointer" />
          </div>

          <div className="flex items-center justify-between pb-3 border-b border-slate-200/60">
            <div>
              <div className="text-xs font-bold text-slate-800">Daily Top Deals Digest</div>
              <div className="text-[11px] text-slate-400">Curated morning email of the largest 30%+ price drops</div>
            </div>
            <input type="checkbox" defaultChecked className="accent-blue-600 w-4 h-4 cursor-pointer" />
          </div>
        </div>
      </div>

    </div>
  );
};
