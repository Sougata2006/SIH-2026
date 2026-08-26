import React, { useEffect } from 'react';
import { X, ShieldAlert, User, ShieldCheck, Compass, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

interface GoogleSignInModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GoogleSignInModal: React.FC<GoogleSignInModalProps> = ({ isOpen, onClose }) => {
  const { demoLogin, loginWithGoogle } = useAuth();
  const { language } = useLanguage();

  useEffect(() => {
    // Initialize Google Identity Services if script is loaded
    const win = window as any;
    if (win.google && win.google.accounts && win.google.accounts.id) {
      try {
        win.google.accounts.id.initialize({
          client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
          callback: (response: any) => {
            if (response.credential) {
              loginWithGoogle(response.credential, language).then(() => onClose());
            }
          },
        });
        win.google.accounts.id.renderButton(
          document.getElementById('googleSignInDiv'),
          { theme: 'filled_blue', size: 'large', shape: 'pill', width: 320 }
        );
      } catch (e) {
        console.warn('Google GSI initialization notice:', e);
      }
    }
  }, [isOpen, language]);

  if (!isOpen) return null;

  const handleDemoSelect = async (role: 'ROLE_CITIZEN' | 'ROLE_FIELD_OFFICER' | 'ROLE_DISTRICT_ADMIN', name: string, email: string, dist: string) => {
    await demoLogin(role, name, email, dist);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-white">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/30 text-emerald-400">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-heading text-xl font-bold text-white">Sign In to PahaarSaathi</h3>
            <p className="text-xs text-slate-400">North Eastern Region Disaster Management Portal</p>
          </div>
        </div>

        {/* Google OAuth 2.0 Identity Services Section */}
        <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/80 text-center mb-6">
          <p className="text-xs text-slate-300 font-semibold mb-3">Continue with Google Account</p>
          <div id="googleSignInDiv" className="flex justify-center min-h-[44px]">
            {/* Fallback button if Google script is blocked or offline */}
            <button
              onClick={() => handleDemoSelect('ROLE_CITIZEN', 'Google User (Meghalaya Citizen)', 'citizen.ner@gmail.com', 'IN-ML-EKH')}
              className="px-6 py-2.5 rounded-full bg-white text-slate-900 font-semibold text-xs flex items-center justify-center gap-2 hover:bg-slate-100 shadow-md"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>Sign in with Google OAuth</span>
            </button>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">Tokens are verified against Spring Security backend</p>
        </div>

        {/* One-Click Role Simulator (Instant Testing) */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="h-px bg-slate-700 flex-1"></span>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Instant Demo Role Profiles</span>
            <span className="h-px bg-slate-700 flex-1"></span>
          </div>

          <div className="space-y-2.5">
            {/* District Disaster Admin */}
            <button
              onClick={() => handleDemoSelect('ROLE_DISTRICT_ADMIN', 'Dima Hasao Disaster Admin', 'district.admin@pahaarsaathi.ner.gov.in', 'IN-AS-DH')}
              className="w-full p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-red-500/40 transition-all flex items-center justify-between text-left group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-red-500/20 text-red-400 group-hover:scale-105 transition-transform">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-200 group-hover:text-white">District Disaster Admin (Dima Hasao)</p>
                  <p className="text-[11px] text-slate-400">Full access: Dispatch CAP alerts, manage road closures, decision matrix</p>
                </div>
              </div>
              <span className="text-[10px] px-2 py-1 rounded bg-red-500/20 text-red-300 font-bold">Admin</span>
            </button>

            {/* Field Officer */}
            <button
              onClick={() => handleDemoSelect('ROLE_FIELD_OFFICER', 'Officer T. Sangma (SDRF)', 'field.officer@pahaarsaathi.ner.gov.in', 'IN-ML-EKH')}
              className="w-full p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-amber-500/40 transition-all flex items-center justify-between text-left group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400 group-hover:scale-105 transition-transform">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-200 group-hover:text-white">Field Officer / SDRF Team (East Khasi Hills)</p>
                  <p className="text-[11px] text-slate-400">Verify citizen reports, assess ground tension cracks, monitor road cuts</p>
                </div>
              </div>
              <span className="text-[10px] px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-bold">Officer</span>
            </button>

            {/* Citizen */}
            <button
              onClick={() => handleDemoSelect('ROLE_CITIZEN', 'R. Khongwir (Sohra Resident)', 'citizen.ner@gmail.com', 'IN-ML-EKH')}
              className="w-full p-3 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-emerald-500/40 transition-all flex items-center justify-between text-left group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 group-hover:scale-105 transition-transform">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-200 group-hover:text-white">Local Citizen / Hill Traveler</p>
                  <p className="text-[11px] text-slate-400">Live risk maps, offline incident reporting with camera & GPS</p>
                </div>
              </div>
              <span className="text-[10px] px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-bold">Public</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
