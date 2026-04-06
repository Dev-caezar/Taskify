"use client";

import React, { FC, useState } from "react";
import {
  CheckCircle2,
  Clock,
  BarChart3,
  ArrowUpRight,
  CheckSquare,
} from "lucide-react";
import NewTaskModal from "@/components/NewTaskModal";

const STATS_DATA = [
  {
    id: "total",
    title: "Total Tasks",
    value: "24",
    icon: <BarChart3 size={20} />,
    trend: "+12%",
    color: "bg-blue-50 text-blue-600",
  },
  {
    id: "progress",
    title: "In Progress",
    value: "08",
    icon: <Clock size={20} />,
    trend: "In sync",
    color: "bg-orange-50 text-orange-600",
  },
  {
    id: "completed",
    title: "Completed",
    value: "16",
    icon: <CheckCircle2 size={20} />,
    trend: "+4",
    color: "bg-green-50 text-green-600",
  },
];

const Dashboard: FC = () => {
  // 1. State to control the modal
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="w-full space-y-8 font-ubuntu">
      <div className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold text-gray-900">
          Good morning, Alex! 👋
        </h2>
        <p className="text-gray-500 text-sm">
          You have{" "}
          <span className="text-purple-600 font-bold font-ubuntu">5 tasks</span>{" "}
          to complete today.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {STATS_DATA.map((stat) => (
          <StatCard key={stat.id} {...stat} />
        ))}
      </div>

      <div className="mt-6 p-12 border-2 border-dashed border-gray-100 rounded-4xl flex flex-col items-center justify-center text-center bg-white/30">
        <div className="h-16 w-16 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-4">
          <CheckSquare size={32} />
        </div>
        <h3 className="text-lg font-bold text-gray-900">
          No active projects selected
        </h3>
        <p className="text-gray-500 text-sm max-w-xs mt-2">
          Pick a task from your list or create a new one to start tracking your
          progress.
        </p>

        {/* 2. Triggering the modal on click */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="mt-6 bg-purple-600 text-white px-8 py-3 rounded-xl font-bold text-sm hover:bg-purple-700 transition-all shadow-lg shadow-purple-100 active:scale-95"
        >
          Create New Task
        </button>
      </div>

      {/* 3. The Modal Component */}
      <NewTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

const StatCard = ({ title, value, icon, trend, color }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group cursor-default">
    <div className="flex justify-between items-start mb-4">
      <div
        className={`p-3 rounded-xl transition-transform group-hover:scale-110 duration-300 ${color}`}
      >
        {icon}
      </div>
      <div className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-lg">
        <ArrowUpRight size={12} />
        {trend}
      </div>
    </div>
    <div>
      <p className="text-sm font-medium text-gray-500">{title}</p>
      <h3 className="text-3xl font-bold text-gray-900 mt-1">{value}</h3>
    </div>
  </div>
);

export default Dashboard;
