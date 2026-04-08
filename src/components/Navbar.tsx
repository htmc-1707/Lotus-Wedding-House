import { cn } from "@/src/lib/utils";
import LandingButton from "./LandingButton";
import { useAuth } from "../lib/AuthContext";
import { signInWithGoogle, logOut } from "../firebase";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const { user, loading } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const handleLogin = async () => {
    try {
      await signInWithGoogle();
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'vi' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <nav className="relative z-10 flex row justify-between items-center px-8 py-6 max-w-7xl mx-auto w-full">
      <div className="flex items-center">
        <span 
          className="text-3xl tracking-tight text-foreground"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Lotus<sup className="text-xs">®</sup>
        </span>
      </div>
      
      <div className="hidden md:flex items-center space-x-8">
        <a href="#" className="text-sm text-foreground transition-colors">{t('nav.home')}</a>
        <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{t('nav.studio')}</a>
        <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{t('nav.about')}</a>
        <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{t('nav.journal')}</a>
        <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{t('nav.reachUs')}</a>
      </div>
      
      <div className="flex items-center space-x-4">
        <button 
          onClick={toggleLanguage}
          className="text-xs font-medium text-white/70 hover:text-white transition-colors uppercase tracking-wider"
        >
          {i18n.language === 'en' ? 'VI' : 'EN'}
        </button>
        
        {!loading && (
          user ? (
            <div className="relative">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex items-center space-x-2 focus:outline-none"
              >
                {user.photoURL ? (
                  <img src={user.photoURL} alt="Profile" className="w-10 h-10 rounded-full border border-white/20 object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white">
                    {user.email?.[0].toUpperCase() || 'U'}
                  </div>
                )}
              </button>
              
              {isMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-black/80 backdrop-blur-md border border-white/10 shadow-xl overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-white/10">
                    <p className="text-sm text-white truncate">{user.displayName || 'User'}</p>
                    <p className="text-xs text-white/50 truncate">{user.email}</p>
                  </div>
                  <button 
                    onClick={logOut}
                    className="w-full text-left px-4 py-3 text-sm text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    {t('nav.signOut')}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <LandingButton className="px-6 py-2.5 text-sm" onClick={handleLogin}>
              {t('nav.signIn')}
            </LandingButton>
          )
        )}
      </div>
    </nav>
  );
}
