"use client";

import React from "react";
import {
  Users,
  Plus,
  MoreVertical,
  Search,
  Filter,
  ExternalLink,
  UserPlus,
  Settings2,
} from "lucide-react";

const TeamsPage = () => {
  const TEAMS = [
    {
      id: 1,
      name: "Design System",
      lead: "Sarah Chen",
      members: 4,
      status: "Active",
    },
    {
      id: 2,
      name: "Backend Ops",
      lead: "Alex Rivera",
      members: 6,
      status: "Maintenance",
    },
    {
      id: 3,
      name: "Marketing",
      lead: "James Wilson",
      members: 3,
      status: "Active",
    },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto font-ubuntu animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
            <div className="p-2 bg-purple-50 rounded-xl">
              <Users className="text-purple-600" size={28} />
            </div>
            Teams
          </h1>
          <p className="text-sm text-gray-500 mt-1 font-medium">
            Manage your collaborative workspaces and team permissions.
          </p>
        </div>

        <button className="group relative flex items-center justify-center gap-2 px-7 py-3.5 bg-purple-600 text-white rounded-2xl font-bold shadow-lg shadow-purple-200 hover:bg-purple-700 transition-all active:scale-95">
          <Plus
            size={18}
            className="group-hover:rotate-90 transition-transform duration-300"
          />
          <span>Create New Team</span>
        </button>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
        <div className="relative w-full sm:w-96 group">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-600 transition-all"
            size={18}
          />
          <input
            type="text"
            placeholder="Search teams..."
            className="w-full pl-11 pr-4 py-3 bg-white border border-gray-100 rounded-2xl text-sm focus:ring-4 focus:ring-purple-50 outline-none transition-all shadow-sm"
          />
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3 border border-gray-100 bg-white rounded-2xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-all active:scale-95 shadow-sm">
            <Filter size={16} />
            Filters
          </button>
          <button className="p-3 border border-gray-100 bg-white rounded-2xl text-gray-400 hover:text-purple-600 transition-all shadow-sm">
            <Settings2 size={18} />
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-100 rounded-[2.5rem] shadow-sm overflow-hidden">
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-8 py-5 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  Team Name
                </th>
                <th className="px-8 py-5 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  Team Lead
                </th>
                <th className="px-8 py-5 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  Status
                </th>
                <th className="px-8 py-5 text-right text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  Quick Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {TEAMS.map((team) => (
                <tr
                  key={team.id}
                  className="group hover:bg-purple-50/20 transition-all duration-300"
                >
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-gradient-to-br from-purple-500 to-indigo-600 text-white rounded-xl flex items-center justify-center font-bold text-xs shadow-md">
                        {team.name.substring(0, 2).toUpperCase()}
                      </div>
                      <span className="font-bold text-gray-900 text-sm group-hover:text-purple-700 transition-colors">
                        {team.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-8 py-5 font-medium text-gray-600 text-sm">
                    {team.lead}
                  </td>
                  <td className="px-8 py-5">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold bg-green-50 text-green-600 uppercase tracking-wider">
                      <span className="h-1.5 w-1.5 rounded-full bg-green-500 mr-2" />
                      {team.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex items-center justify-end gap-1 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                      <button
                        title="Invite Member"
                        className="p-2.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition-all"
                      >
                        <UserPlus size={18} />
                      </button>
                      <button
                        title="View Team Dashboard"
                        className="p-2.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                      >
                        <ExternalLink size={18} />
                      </button>
                      <div className="w-[1px] h-4 bg-gray-200 mx-1" />
                      <button className="p-2.5 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TeamsPage;
