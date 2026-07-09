import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useWellness } from '../context/WellnessContext';
import { 
  Home, 
  Calendar, 
  Sparkles, 
  Heart, 
  Activity, 
  FileText, 
  LogOut, 
  Menu, 
  X, 
  User 
} from 'lucide-react';

export default function Layout({ children }) {
  const { user, resetAllData } = useWellness();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const navigation = [
    { name: 'Dashboard', path: '/', icon: Home, interestKey: null },
    { name: 'Cycle Tracker', path: '/cycle', icon: Calendar, interestKey: 'cycle' },
    { name: 'Mental Wellness', path: '/mental', icon: Sparkles, interestKey: 'mental' },
    { name: 'Maternal Care', path: '/maternal', icon: Heart, interestKey: 'maternal' },
    { name: 'Fitness Logs', path: '/fitness', icon: Activity, interestKey: 'fitness' },
    { name: 'Health Hub', path: '/info', icon: FileText, interestKey: 'info' },
  ];

  // Filters navigation based on user's interests, but keeps Dashboard and Hub always available
  const filteredNavigation = navigation.filter(item => 
    item.interestKey === null || 
    !user.onboarded || 
    user.interests.includes(item.interestKey)
  );

  return (
    <div className="min-h-screen flex flex-col md:flex-row text-slate-800">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 fixed inset-y-0 left-0 glass-panel border-r border-slate-200/50 p-6 z-30">
        <Link to="/" className="flex items-center space-x-2.5 mb-8">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-wellness-pink-500 to-wellness-lavender-500 flex items-center justify-center text-white shadow-md font-bold text-lg">
            H
          </div>
          <span className="text-2xl font-bold font-serif bg-gradient-to-r from-wellness-pink-600 to-wellness-lavender-600 bg-clip-text text-transparent">
            HerWellness
          </span>
        </Link>

        <nav className="flex-1 space-y-1.5">
          {filteredNavigation.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) => `
                  flex items-center space-x-3.5 px-4 py-3 rounded-2xl text-sm font-medium transition duration-200
                  ${isActive 
                    ? 'bg-gradient-to-r from-wellness-pink-500/10 to-wellness-lavender-500/10 text-wellness-pink-600 border border-wellness-pink-100 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50 border border-transparent'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Profile Settings in Sidebar Footer */}
        {user.onboarded && (
          <div className="pt-4 border-t border-slate-200/40 relative">
            <button 
              onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              className="w-full flex items-center justify-between p-3 rounded-2xl bg-white/40 hover:bg-white/60 transition"
            >
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-full bg-wellness-pink-100 border border-wellness-pink-200 flex items-center justify-center text-wellness-pink-600">
                  <User className="w-4 h-4" />
                </div>
                <span className="font-semibold text-slate-700 text-sm max-w-[100px] truncate">{user.name}</span>
              </div>
              <LogOut className="w-4 h-4 text-slate-400" />
            </button>

            {showProfileDropdown && (
              <div className="absolute bottom-full left-0 w-full bg-white border border-slate-100 rounded-2xl p-2 shadow-xl mb-2 animate-fadeIn z-40">
                <button
                  onClick={resetAllData}
                  className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-rose-50 text-rose-500 text-xs font-semibold flex items-center space-x-2"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Reset All Data</span>
                </button>
              </div>
            )}
          </div>
        )}
      </aside>

      {/* Header - Mobile */}
      <header className="md:hidden glass-panel border-b border-slate-200/40 sticky top-0 z-40 px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-wellness-pink-500 to-wellness-lavender-500 flex items-center justify-center text-white font-bold text-sm">
            H
          </div>
          <span className="text-xl font-bold font-serif bg-gradient-to-r from-wellness-pink-600 to-wellness-lavender-600 bg-clip-text text-transparent">
            HerWellness
          </span>
        </Link>

        <div className="flex items-center space-x-3">
          {user.onboarded && (
            <button 
              onClick={resetAllData} 
              aria-label="Reset Data"
              className="p-2 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-slate-50 transition"
            >
              <LogOut className="w-5 h-5" />
            </button>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-50 transition"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-30 pt-16 bg-slate-900/20 backdrop-blur-md">
          <nav className="glass-panel border-b border-slate-200/50 p-6 space-y-2 flex flex-col">
            {filteredNavigation.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) => `
                    flex items-center space-x-3.5 px-4 py-3 rounded-2xl text-sm font-semibold transition
                    ${isActive 
                      ? 'bg-gradient-to-r from-wellness-pink-500/10 to-wellness-lavender-500/10 text-wellness-pink-600 border border-wellness-pink-100 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-800'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 md:pl-64 flex flex-col min-h-screen">
        <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto w-full">
          {children}
        </main>

        {/* Footer Medical Disclaimer */}
        <footer className="mt-auto py-6 px-6 border-t border-slate-200/40 bg-white/40 backdrop-blur-sm text-center">
          <p className="text-[11px] md:text-xs text-slate-400 max-w-4xl mx-auto leading-relaxed">
            <strong>Disclaimer:</strong> HerWellness is designed for educational, wellness tracking, and informational purposes only. The predictions, charts, and materials provided within this application should not be interpreted as professional medical advice, diagnosis, or treatment. Always seek the advice of a physician or other qualified health provider with any questions you may have regarding a medical condition.
          </p>
          <p className="text-[10px] text-slate-300 mt-2">
            © {new Date().getFullYear()} HerWellness. All rights reserved.
          </p>
        </footer>
      </div>
    </div>
  );
}
