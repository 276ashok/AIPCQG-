import React from 'react';
import { UserPlus, UserCircle, Activity, ShieldAlert, Mail, Search, Filter, Edit, Trash2 } from 'lucide-react';
import { MOCK_DATA } from '../../../constants/mockData';
import { RoleBadge } from '../../common/RoleBadge';

export const UsersView = () => (
  <div className="space-y-8">
    <div className="flex items-center justify-between">
      <div>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">User Management</h2>
        <p className="text-slate-500 mt-1 font-medium">Manage platform access and assign roles</p>
      </div>
      <button className="flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl text-sm font-bold shadow-xl hover:bg-slate-800 transition-all">
        <UserPlus size={18} /> Add New User
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {[
        { label: 'Total Users', count: MOCK_DATA.users.length, icon: UserCircle, color: 'text-slate-600', bg: 'bg-slate-100' },
        { label: 'Active Now', count: 3, icon: Activity, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { label: 'Admins', count: 2, icon: ShieldAlert, color: 'text-indigo-600', bg: 'bg-indigo-50' },
        { label: 'Pending Invites', count: 1, icon: Mail, color: 'text-amber-600', bg: 'bg-amber-50' },
      ].map((stat, idx) => (
        <div key={idx} className={`${stat.bg} p-6 rounded-3xl border border-white/20 shadow-sm flex items-center gap-4`}>
          <div className={`p-3 rounded-2xl bg-white shadow-sm ${stat.color}`}>
            <stat.icon size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
            <h4 className={`text-2xl font-black text-slate-900`}>{stat.count}</h4>
          </div>
        </div>
      ))}
    </div>

    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-900">Platform Users</h3>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
            <input 
              type="text" 
              placeholder="Search users..." 
              className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:ring-2 focus:ring-slate-900 outline-none"
            />
          </div>
          <button className="p-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-400 hover:text-slate-900 transition-all">
            <Filter size={16} />
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">User</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Role</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Last Login</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {MOCK_DATA.users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-bold text-sm">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{user.name}</p>
                      <p className="text-xs text-slate-500">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <RoleBadge role={user.role} />
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      user.status === 'Active' ? 'bg-emerald-500' : 
                      user.status === 'Pending' ? 'bg-amber-500' : 'bg-slate-300'
                    }`}></div>
                    <span className="text-xs font-medium text-slate-700">{user.status}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-500">{user.lastLogin}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors"><Edit size={14} /></button>
                    <button className="p-2 text-slate-400 hover:text-red-600 transition-colors"><Trash2 size={14} /></button>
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
