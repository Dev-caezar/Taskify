"use client";

import React, { FC, useState } from "react";
import {
  User,
  Lock,
  Bell,
  CloudUpload,
  Mail,
  Smartphone,
  KeyRound,
  Fingerprint,
  Laptop,
  CheckCircle2,
  ShieldCheck,
  Globe,
  Moon,
  Trash2,
  Loader2,
} from "lucide-react";

const Settings: FC = () => {
  const [activeTab, setActiveTab] = useState("profile");
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1200);
  };

  const TABS = [
    { id: "profile", label: "Profile", icon: <User size={18} /> },
    { id: "security", label: "Security", icon: <Lock size={18} /> },
    { id: "notif", label: "Notifications", icon: <Bell size={18} /> },
  ];

  return (
    <div className="w-full space-y-4 font-ubuntu">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-1 bg-gray-100/60 p-1 rounded-2xl border border-gray-200/50">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-bold transition-all ${
                activeTab === tab.id
                  ? "bg-white text-purple-600 shadow-sm border border-gray-100"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {showSuccess && (
          <div className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-600 rounded-xl animate-in fade-in slide-in-from-right-4">
            <CheckCircle2 size={16} />
            <span className="text-xs font-bold uppercase tracking-wider">
              Changes Saved
            </span>
          </div>
        )}
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden min-h-125">
        <div className="p-8 lg:p-10">
          {activeTab === "profile" && (
            <div className="space-y-10 animate-in fade-in duration-300">
              <SectionHeader
                title="Public Profile"
                desc="Manage your personal identity and visibility."
              />

              <div className="flex items-center gap-6 py-6 border-y border-gray-50">
                <div className="relative group">
                  <div className="h-20 w-20 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-2xl shadow-inner">
                    AR
                  </div>
                  <button className="absolute -bottom-2 -right-2 p-1.5 bg-white border border-gray-100 text-purple-600 rounded-lg shadow-md hover:scale-110 transition-all">
                    <CloudUpload size={14} />
                  </button>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-800">
                    Your Photo
                  </h4>
                  <p className="text-xs text-gray-400 mt-1">
                    Recommended size 400x400px
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <InputGroup
                  label="Full Name"
                  value="Alex Rivera"
                  icon={<User size={16} />}
                />
                <InputGroup
                  label="Display Name"
                  value="AlexR"
                  icon={<Globe size={16} />}
                />
                <InputGroup
                  label="Email"
                  value="alex@taskly.com"
                  icon={<Mail size={16} />}
                />
                <InputGroup
                  label="Phone"
                  value="+1 (555) 000-0000"
                  icon={<Smartphone size={16} />}
                />
              </div>

              <div className="pt-8 border-t border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h4 className="text-sm font-bold text-red-600">
                    Danger Zone
                  </h4>
                  <p className="text-xs text-red-400 mt-1">
                    Permanently delete your data.
                  </p>
                </div>
                <button className="px-5 py-2.5 bg-red-50 text-red-600 text-xs font-bold rounded-xl hover:bg-red-600 hover:text-white transition-all">
                  Deactivate Account
                </button>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="space-y-10 animate-in fade-in duration-300">
              <SectionHeader
                title="Security Settings"
                desc="Secure your account with two-factor authentication."
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <InputGroup
                    label="Current Password"
                    type="password"
                    value="********"
                    icon={<KeyRound size={16} />}
                  />
                  <InputGroup
                    label="New Password"
                    type="password"
                    value=""
                    icon={<Lock size={16} />}
                  />
                  <button className="text-xs font-bold text-purple-600 hover:underline">
                    Forgot password?
                  </button>
                </div>

                <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center text-purple-600 shadow-sm">
                      <Fingerprint size={20} />
                    </div>
                    <h4 className="text-sm font-bold text-gray-900">
                      MFA is Disabled
                    </h4>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed font-medium">
                    Add an extra layer of security to your account. We recommend
                    using an authenticator app.
                  </p>
                  <button className="w-full py-2.5 bg-white border border-purple-200 text-purple-600 text-xs font-bold rounded-xl hover:bg-purple-600 hover:text-white transition-all">
                    Configure MFA
                  </button>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-50">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
                  Device Sessions
                </h4>
                <div className="flex items-center justify-between p-4 bg-purple-50/30 rounded-xl border border-purple-100">
                  <div className="flex items-center gap-3">
                    <Laptop size={20} className="text-purple-600" />
                    <div>
                      <p className="text-xs font-bold text-gray-900">
                        Macbook Pro — Lagos, NG
                      </p>
                      <p className="text-[10px] text-purple-500 font-medium italic">
                        Current Active Session
                      </p>
                    </div>
                  </div>
                  <button className="text-[10px] font-bold text-gray-400 hover:text-red-500">
                    Revoke
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "notif" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              <SectionHeader
                title="Notification Hub"
                desc="Choose exactly how and when you want to be alerted."
              />

              <div className="divide-y divide-gray-50 border-t border-gray-50">
                <ToggleItem
                  title="Email Alerts"
                  desc="Weekly summaries and task assignments."
                  icon={<Mail size={18} />}
                  defaultChecked={true}
                />
                <ToggleItem
                  title="Push Notifications"
                  desc="Real-time alerts for comments and mentions."
                  icon={<Smartphone size={18} />}
                  defaultChecked={false}
                />
                <ToggleItem
                  title="Dark Mode"
                  desc="Switch your interface to low-light mode."
                  icon={<Moon size={18} />}
                  defaultChecked={false}
                />
              </div>
            </div>
          )}

          <div className="mt-12 flex justify-end gap-3 pt-6 border-t border-gray-50">
            <button className="px-6 py-2.5 text-sm font-bold text-gray-400 hover:text-gray-700 transition-all">
              Discard Changes
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="min-w-35 flex items-center justify-center bg-purple-600 text-white px-8 py-2.5 rounded-xl font-bold text-sm hover:bg-purple-700 transition-all shadow-lg shadow-purple-100 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSaving ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                "Save Changes"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const SectionHeader = ({ title, desc }: { title: string; desc: string }) => (
  <div className="mb-8">
    <h3 className="text-xl font-bold text-gray-900 tracking-tight">{title}</h3>
    <p className="text-sm text-gray-500 mt-1 font-medium">{desc}</p>
  </div>
);

const InputGroup = ({ label, value, icon, type = "text" }: any) => (
  <div className="space-y-2 group">
    <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest ml-1">
      {label}
    </label>
    <div className="relative">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-600 transition-colors">
        {icon}
      </div>
      <input
        type={type}
        defaultValue={value}
        className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium focus:ring-2 focus:ring-purple-100 focus:border-purple-600 outline-none transition-all"
      />
    </div>
  </div>
);

const ToggleItem = ({ title, desc, icon, defaultChecked }: any) => {
  const [enabled, setEnabled] = useState(defaultChecked);
  return (
    <div className="flex items-center justify-between py-6">
      <div className="flex gap-4">
        <div
          className={`p-2.5 rounded-xl transition-colors ${enabled ? "bg-purple-50 text-purple-600" : "bg-gray-50 text-gray-400"}`}
        >
          {icon}
        </div>
        <div>
          <h4 className="text-sm font-bold text-gray-900">{title}</h4>
          <p className="text-xs text-gray-500 font-medium">{desc}</p>
        </div>
      </div>
      <button
        onClick={() => setEnabled(!enabled)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ${enabled ? "bg-purple-600" : "bg-gray-200"}`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition duration-300 ${enabled ? "translate-x-6" : "translate-x-1"}`}
        />
      </button>
    </div>
  );
};

export default Settings;
