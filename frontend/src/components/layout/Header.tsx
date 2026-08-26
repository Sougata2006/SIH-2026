import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ShieldAlert,
  MapPin,
  AlertTriangle,
  PhoneCall,
  Globe,
  Moon,
  Sun,
  Menu,
  X,
  User,
  LogOut,
  Sliders,
  BarChart3,
  FileText,
  Radio
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../../context/ThemeContext';
import { GoogleSignInModal } from '../auth/GoogleSignInModal';

export const Header: React.FC = () => {
  const { user, isAuthenticated, logout, hasRole } = useAuth();
  const { language, setLanguage, languages, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHelplineModalOpen, setIsHelplineModalOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">

            {/* Left: Brand Logo & Wordmark */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
                <ShieldAlert className="w-5 h-5 text-white" />
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
              </div>
              <div>
                <span className="font-heading text-xl sm:text-2xl font-extrabold tracking-tight text-white flex items-center gap-1.5">
                  PahaarSaathi
                  <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    NER-LEWS
                  </span>
                </span>
                <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
                  Mountain Companion • Landslide Early Warning
                </p>
              </div>
            </Link>

            {/* Center: Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              <Link
                to="/"
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/') ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
              >
                {t.navHome}
              </Link>
              <Link
                to="/map"
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/map') ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
              >
                {t.navRiskMap}
              </Link>
              <Link
                to="/report"
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/report') ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
              >
                {t.navReport}
              </Link>
              <Link
                to="/alerts"
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/alerts') ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
              >
                {t.navAlerts}
              </Link>

              {/* Role-Aware Nav: District Command (Admin/Officer only) */}
              {isAuthenticated && hasRole(['ROLE_DISTRICT_ADMIN', 'ROLE_SUPER_ADMIN', 'ROLE_FIELD_OFFICER']) && (
                <Link
                  to="/dashboard"
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${isActive('/dashboard') ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                    }`}
                >
                  <Sliders className="w-4 h-4 text-emerald-400" />
                  {t.navDashboard}
                </Link>
              )}

              <Link
                to="/model-insights"
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${isActive('/model-insights') ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
              >
                <BarChart3 className="w-4 h-4 text-amber-400" />
                {t.navModelInsights}
              </Link>

              <Link
                to="/about"
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/about') ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
              >
                {t.navAbout}
              </Link>
            </nav>

            {/* Right: Emergency Helpline, Language, Theme, Auth */}
            <div className="hidden sm:flex items-center gap-2.5">

              {/* Emergency Helpline Distinct Pill */}
              <button
                onClick={() => setIsHelplineModalOpen(true)}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-red-600/90 text-white hover:bg-red-500 transition-all shadow-md shadow-red-600/30 animate-pulse-subtle border border-red-400/40"
                title="State & District Disaster Control Room"
              >
                <PhoneCall className="w-3.5 h-3.5 animate-bounce" />
                <span>1077 / 112</span>
              </button>

              {/* Language Selector (9 Languages) */}
              <div className="relative">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="bg-slate-900 text-slate-200 text-xs rounded-lg border border-slate-700/80 px-2.5 py-1.5 pr-6 focus:outline-none focus:ring-1 focus:ring-emerald-500 appearance-none cursor-pointer"
                >
                  {languages.map((l) => (
                    <option key={l.code} value={l.code} className="bg-slate-900 text-white">
                      {l.label}
                    </option>
                  ))}
                </select>
                <Globe className="w-3 h-3 text-slate-400 absolute right-2 top-2.5 pointer-events-none" />
              </div>

              {/* Dark/Light Mode Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
                aria-label="Toggle Theme"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* Auth / Profile Area */}
              {isAuthenticated && user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-xl bg-slate-900 border border-slate-700/80 hover:border-emerald-500/50 transition-colors"
                  >
                    <img
                      src={user.pictureUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}
                      alt={user.name}
                      className="w-7 h-7 rounded-lg object-cover border border-slate-700"
                    />
                    <div className="text-left hidden xl:block pr-1">
                      <p className="text-xs font-semibold text-slate-200 leading-tight truncate max-w-[100px]">{user.name}</p>
                      <span className="text-[10px] text-emerald-400 block leading-tight">
                        {user.role.replace('ROLE_', '')}
                      </span>
                    </div>
                  </button>

                  {/* Dropdown Menu */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl p-2 z-50 animate-fade-in">
                      <div className="px-3 py-2 border-b border-slate-800">
                        <p className="text-xs font-bold text-white truncate">{user.name}</p>
                        <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                        <span className="inline-block mt-1 text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400">
                          {user.role.replace('ROLE_', '')}
                        </span>
                      </div>
                      <div className="py-1">
                        <button
                          onClick={() => { setIsAuthModalOpen(true); setIsUserMenuOpen(false); }}
                          className="w-full text-left px-3 py-2 text-xs text-slate-300 hover:bg-slate-800 rounded-lg flex items-center gap-2"
                        >
                          <Sliders className="w-3.5 h-3.5 text-slate-400" /> Switch Demo Role
                        </button>
                        <button
                          onClick={() => { logout(); setIsUserMenuOpen(false); }}
                          className="w-full text-left px-3 py-2 text-xs text-red-400 hover:bg-red-500/10 rounded-lg flex items-center gap-2"
                        >
                          <LogOut className="w-3.5 h-3.5 text-red-400" /> {t.signOut}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-medium transition-all shadow-md shadow-emerald-500/20"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>{t.signIn}</span>
                </button>
              )}
            </div>

            {/* Mobile Hamburger / Quick Helpline Button */}
            <div className="flex sm:hidden items-center gap-2">
              <button
                onClick={() => setIsHelplineModalOpen(true)}
                className="p-2 rounded-lg bg-red-600 text-white animate-pulse"
                title="Emergency"
              >
                <PhoneCall className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
                aria-label="Open Navigation Menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Bottom-Sheet / Drawer Menu */}
        {isMobileMenuOpen && (
          <div className="sm:hidden border-t border-slate-800 bg-slate-950/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-2 animate-fade-in">
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-base font-semibold text-slate-200 hover:bg-slate-800"
            >
              {t.navHome}
            </Link>
            <Link
              to="/map"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-base font-semibold text-slate-200 hover:bg-slate-800"
            >
              {t.navRiskMap}
            </Link>
            <Link
              to="/report"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-base font-semibold text-slate-200 hover:bg-slate-800"
            >
              {t.navReport}
            </Link>
            <Link
              to="/alerts"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-base font-semibold text-slate-200 hover:bg-slate-800"
            >
              {t.navAlerts}
            </Link>

            {isAuthenticated && hasRole(['ROLE_DISTRICT_ADMIN', 'ROLE_SUPER_ADMIN', 'ROLE_FIELD_OFFICER']) && (
              <Link
                to="/dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-xl text-base font-semibold text-emerald-400 bg-emerald-500/10"
              >
                {t.navDashboard}
              </Link>
            )}

            <Link
              to="/model-insights"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-base font-semibold text-slate-200 hover:bg-slate-800"
            >
              {t.navModelInsights}
            </Link>
            <Link
              to="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-xl text-base font-semibold text-slate-200 hover:bg-slate-800"
            >
              {t.navAbout}
            </Link>

            {/* Language Selection in Mobile */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">Language / भाषा:</span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-slate-900 text-white text-xs rounded-lg border border-slate-700 px-3 py-1.5"
              >
                {languages.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Auth in Mobile */}
            <div className="pt-3">
              {isAuthenticated && user ? (
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={user.pictureUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}
                      alt={user.name}
                      className="w-8 h-8 rounded-lg"
                    />
                    <div>
                      <p className="text-xs font-bold text-white">{user.name}</p>
                      <p className="text-[10px] text-emerald-400">{user.role.replace('ROLE_', '')}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => { logout(); setIsMobileMenuOpen(false); }}
                    className="p-2 text-red-400 hover:bg-slate-800 rounded-lg"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { setIsAuthModalOpen(true); setIsMobileMenuOpen(false); }}
                  className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm flex items-center justify-center gap-2"
                >
                  <User className="w-4 h-4" />
                  {t.signIn}
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Emergency Helpline Modal */}
      {isHelplineModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-red-500/40 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setIsHelplineModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 text-red-500 mb-4">
              <div className="p-3 bg-red-500/10 rounded-xl border border-red-500/30">
                <PhoneCall className="w-6 h-6 animate-bounce" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-bold text-white">Emergency Disaster Control</h3>
                <p className="text-xs text-slate-400">North Eastern Region Life-Safety Helplines</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-300">National Emergency Number</p>
                  <p className="text-lg font-bold text-emerald-400">112</p>
                </div>
                <a
                  href="tel:112"
                  className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-bold"
                >
                  Call 112
                </a>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-300">State Disaster Management Authority (SDMA)</p>
                  <p className="text-lg font-bold text-red-400">1070 / 1077</p>
                </div>
                <a
                  href="tel:1077"
                  className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-bold"
                >
                  Call 1077
                </a>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700 text-xs text-slate-400">
                <p className="font-semibold text-slate-300 mb-1">State Control Rooms:</p>
                <ul className="space-y-0.5">
                  <li>• Meghalaya SDMA (Shillong): 0364-2222277</li>
                  <li>• Assam SDMA (Haflong/Dispur): 1070 / 03673-236222</li>
                  <li>• Sikkim SDMA (Gangtok): 03592-202720</li>
                  <li>• Mizoram Disaster Control (Aizawl): 03831-234200</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Google Sign In & Demo Role Switcher Modal */}
      {isAuthModalOpen && (
        <GoogleSignInModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      )}
    </>
  );
};
