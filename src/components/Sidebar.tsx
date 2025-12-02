import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logout } from '@/store/slices/authSlice';
import { Users, X, LayoutDashboard } from 'lucide-react';
import { useAppContext } from '@/contexts/AppContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { sidebarOpen } = useAppContext();



  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: Users, label: 'Users', path: '/users' },
  ];

  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 bg-gradient-to-b from-slate-950/95 via-slate-900/95 to-slate-950/95 backdrop-blur-xl border-r border-indigo-200/10 transform transition-all duration-300 ease-in-out ${
        isOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0'
      } ${sidebarOpen ? 'lg:w-64' : 'lg:w-16'}`}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b border-indigo-200/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                <Users className="w-5 h-5 text-white" />
              </div>
              {(isOpen || sidebarOpen) && (
                <span className="text-lg font-bold bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent">
                  UserHub
                </span>
              )}
            </div>
            <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-white transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
          <nav className="flex-1 p-3 space-y-2">
            {menuItems.map((item) => (
              <button key={item.path} onClick={() => { navigate(item.path); onClose(); }}
                className={`group relative w-full flex items-center px-3 py-3 rounded-xl transition-all duration-200 ${
                  location.pathname === item.path 
                    ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white shadow-lg shadow-indigo-500/25' 
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                } ${!sidebarOpen && !isOpen ? 'justify-center' : 'justify-start'}`}>
                <item.icon className="w-4 h-4 flex-shrink-0" />
                {(isOpen || sidebarOpen) && (
                  <span className="ml-3 text-sm font-medium">{item.label}</span>
                )}
                {!sidebarOpen && !isOpen && (
                  <div className="absolute left-full ml-3 px-3 py-2 bg-slate-800/90 backdrop-blur-sm text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none z-50 whitespace-nowrap">
                    {item.label}
                  </div>
                )}
              </button>
            ))}
          </nav>

        </div>
      </aside>
    </>
  );
};

export default Sidebar;
