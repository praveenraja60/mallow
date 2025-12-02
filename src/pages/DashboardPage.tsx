import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchAllUsers } from '@/store/slices/usersSlice';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import { Users, UserPlus, Activity, TrendingUp, ArrowRight, Mail, Calendar } from 'lucide-react';
import { useAppContext } from '@/contexts/AppContext';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { allUsers, loading } = useAppSelector((state) => state.users);
  const { sidebarOpen } = useAppContext();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => { dispatch(fetchAllUsers()); }, [dispatch]);

  const stats = [
    { icon: Users, label: 'Total Users', value: allUsers.length, change: '+12%', color: 'blue' },
    { icon: UserPlus, label: 'New This Month', value: 3, change: '+8%', color: 'emerald' },
    { icon: Activity, label: 'Active Sessions', value: 24, change: '+15%', color: 'purple' },
    { icon: TrendingUp, label: 'Growth Rate', value: '18%', change: '+5%', color: 'orange' },
  ];

  const recentUsers = allUsers.slice(0, 5);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex">
      <Sidebar isOpen={mobileSidebarOpen} onClose={() => setMobileSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 lg:ml-0">
        <Header onMenuClick={() => setMobileSidebarOpen(true)} title="Dashboard" />
        <main className="flex-1 p-4 lg:p-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-gradient-to-br ${stat.color === 'blue' ? 'from-blue-500 to-blue-600' : stat.color === 'emerald' ? 'from-emerald-500 to-emerald-600' : stat.color === 'purple' ? 'from-purple-500 to-purple-600' : 'from-orange-500 to-orange-600'} shadow-lg`}>
                    <stat.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">{stat.change}</span>
                </div>
                <p className="text-lg font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">{stat.value}</p>
                <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-white/70 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg">
              <div className="p-4 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">Recent Users</h2>
                <button onClick={() => navigate('/users')} className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                  View All <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <div className="p-4">
                {loading ? (
                  <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-12 bg-slate-100 rounded-lg animate-pulse" />)}</div>
                ) : (
                  <div className="space-y-3">
                    {recentUsers.map((user) => (
                      <div key={user.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                        <img src={user.avatar} alt={user.first_name} className="w-8 h-8 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-slate-900">{user.first_name} {user.last_name}</p>
                          <p className="text-xs text-slate-500 flex items-center gap-1"><Mail className="w-3 h-3" />{user.email}</p>
                        </div>
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full">Active</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="bg-white/70 backdrop-blur-sm rounded-xl border border-white/20 shadow-lg">
              <div className="p-4 border-b border-slate-200">
                <h2 className="text-sm font-bold text-slate-900">Quick Actions</h2>
              </div>
              <div className="p-4 space-y-2">
                <button onClick={() => navigate('/users')} className="w-full p-3 bg-blue-50 hover:bg-blue-100 rounded-lg text-left transition-colors">
                  <div className="flex items-center gap-2"><Users className="w-4 h-4 text-blue-600" /><span className="text-sm font-medium text-slate-900">Manage Users</span></div>
                </button>
                <button className="w-full p-3 bg-purple-50 hover:bg-purple-100 rounded-lg text-left transition-colors">
                  <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-purple-600" /><span className="text-sm font-medium text-slate-900">View Reports</span></div>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;
