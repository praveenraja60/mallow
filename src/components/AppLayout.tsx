import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, ArrowRight, Shield, Zap } from 'lucide-react';

const AppLayout: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="absolute inset-0 bg-[url('https://d64gsuwffb70l.cloudfront.net/692f0d07aeab1f9b9f61cf26_1764691294396_00ddd51a.webp')] bg-cover bg-center opacity-20" />
      <div className="relative min-h-screen flex flex-col">
        <header className="p-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">UserHub</span>
          </div>
        </header>
        <main className="flex-1 flex items-center justify-center p-6">
          <div className="text-center max-w-3xl">
            <h1 className="text-4xl sm:text-6xl font-bold text-white mb-6">
              Modern User Management
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Made Simple</span>
            </h1>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              A powerful dashboard to manage your team. Create, edit, search, and organize users with an intuitive interface.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <button onClick={() => navigate('/login')} className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg shadow-purple-500/30">
                Get Started <ArrowRight className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Users className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">User Management</h3>
                <p className="text-slate-400 text-sm">Full CRUD operations with intuitive modals</p>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Zap className="w-6 h-6 text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Real-time Search</h3>
                <p className="text-slate-400 text-sm">Instant filtering by name with debounced input</p>
              </div>
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Shield className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Secure Auth</h3>
                <p className="text-slate-400 text-sm">Protected routes with token-based authentication</p>
              </div>
            </div>
          </div>
        </main>
        <footer className="p-6 text-center text-slate-400 text-sm">
          Built with React, Redux & Tailwind CSS
        </footer>
      </div>
    </div>
  );
};

export default AppLayout;
