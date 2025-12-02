import React from 'react';
import { Users, UserCheck, UserX } from 'lucide-react';

interface UserStatsProps {
  totalUsers: number;
}

const UserStats: React.FC<UserStatsProps> = ({ totalUsers }) => {
  const stats = [
    { 
      icon: Users, 
      label: 'Total Users', 
      value: totalUsers, 
      color: 'blue' 
    },
    { 
      icon: UserCheck, 
      label: 'Active', 
      value: totalUsers, 
      color: 'emerald' 
    },
    { 
      icon: UserX, 
      label: 'Inactive', 
      value: 0, 
      color: 'red' 
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br shadow-lg ${
              stat.color === 'blue' ? 'from-blue-500 to-blue-600' :
              stat.color === 'emerald' ? 'from-emerald-500 to-emerald-600' :
              'from-red-500 to-red-600'
            }`}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">{stat.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserStats;