import React, { useState } from 'react';
import { 
  Bell, 
  CloudCheck, 
  CloudOff, 
  Sun, 
  Moon, 
  LogOut, 
  Palette, 
  Menu, 
  Check, 
  X,
  AlertTriangle,
  Clock,
  RefreshCw
} from 'lucide-react';
import { Musyrif, NotificationItem, ThemeVariant, UserSession } from '../types';

interface NavbarProps {
  session: UserSession;
  musyrifs: Musyrif[];
  activeHalaqohId: string;
  onHalaqohChange: (id: string) => void;
  notifications: NotificationItem[];
  onMarkNotificationRead: (id: string) => void;
  currentTheme: ThemeVariant;
  onThemeChange: (theme: ThemeVariant) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onLogout: () => void;
  onToggleMobileSidebar: () => void;
  isCloudSynced: boolean;
  onTriggerSync: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  session,
  musyrifs,
  activeHalaqohId,
  onHalaqohChange,
  notifications,
  onMarkNotificationRead,
  currentTheme,
  onThemeChange,
  isDarkMode,
  onToggleDarkMode,
  onLogout,
  onToggleMobileSidebar,
  isCloudSynced,
  onTriggerSync
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showThemePicker, setShowThemePicker] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const themes: { id: ThemeVariant; name: string; bgClass: string }[] = [
    { id: 'emerald', name: 'Emerald Islamic', bgClass: 'bg-emerald-600' },
    { id: 'indigo', name: 'Royal Indigo', bgClass: 'bg-indigo-600' },
    { id: 'teal', name: 'Ocean Teal', bgClass: 'bg-teal-600' },
    { id: 'amber', name: 'Warm Amber', bgClass: 'bg-amber-600' }
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Left Side: Mobile Menu & Branding */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleMobileSidebar}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
            aria-label="Toggle Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-emerald-600/20">
              📖
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-tight">
                MTQ DARUL ABIDIN
              </h1>
              <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                Absensi & Laporan Santri
              </p>
            </div>
          </div>
        </div>

        {/* Middle: Halaqoh / Musyrif Filter Selector */}
        <div className="hidden md:flex items-center gap-2 bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-xl border border-slate-200/60 dark:border-slate-700">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 pl-2">Halaqoh:</span>
          <select
            value={activeHalaqohId}
            onChange={(e) => onHalaqohChange(e.target.value)}
            className="bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-medium py-1 px-3 rounded-lg border-0 shadow-sm focus:ring-2 focus:ring-emerald-500 cursor-pointer"
          >
            <option value="ALL">Semua Halaqoh (9 Musyrif/ah)</option>
            {musyrifs.map((m) => (
              <option key={m.id} value={m.id}>
                {m.halaqohName} ({m.name})
              </option>
            ))}
          </select>
        </div>

        {/* Right Side Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Cloud Sync Status Button */}
          <button
            onClick={onTriggerSync}
            title={isCloudSynced ? 'Data tersinkronasi di Cloud' : 'Mode Luring - Klik untuk sinkronisasi'}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium border transition-all ${
              isCloudSynced 
                ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800' 
                : 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800'
            }`}
          >
            {isCloudSynced ? (
              <>
                <CloudCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="hidden sm:inline">Cloud Synced</span>
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4 text-amber-600 animate-spin" />
                <span className="hidden sm:inline">Syncing...</span>
              </>
            )}
          </button>

          {/* Theme Switcher Toggle */}
          <div className="relative">
            <button
              onClick={() => setShowThemePicker(!showThemePicker)}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Ganti Tema Warna"
            >
              <Palette className="w-4 h-4" />
            </button>

            {showThemePicker && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 p-2 z-50 animate-in fade-in zoom-in-95">
                <div className="text-[11px] font-semibold text-slate-400 px-2 py-1 uppercase">Pilih Warna Utama</div>
                <div className="space-y-1">
                  {themes.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        onThemeChange(t.id);
                        setShowThemePicker(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                        currentTheme === t.id 
                          ? 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100' 
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={`w-3 h-3 rounded-full ${t.bgClass}`} />
                        <span>{t.name}</span>
                      </div>
                      {currentTheme === t.id && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={onToggleDarkMode}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={isDarkMode ? 'Mode Terang' : 'Mode Gelap (Malam)'}
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Notifikasi & Pengingat"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-900 animate-pulse" />
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-4 z-50 animate-in fade-in zoom-in-95">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-700 mb-3">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-emerald-600" />
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Notifikasi Otomatis</h3>
                  </div>
                  <button onClick={() => setShowNotifications(false)} className="text-slate-400 hover:text-slate-600">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
                  {notifications.length === 0 ? (
                    <div className="text-center py-6 text-xs text-slate-400">Tidak ada notifikasi</div>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => onMarkNotificationRead(n.id)}
                        className={`p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                          n.read
                            ? 'bg-slate-50 dark:bg-slate-700/30 border-slate-100 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                            : 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-slate-900 dark:text-slate-100 shadow-sm'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <span className="font-semibold flex items-center gap-1.5">
                            {n.type === 'absence' && <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />}
                            {n.type === 'deadline' && <Clock className="w-3.5 h-3.5 text-red-500" />}
                            {n.type === 'sync' && <CloudCheck className="w-3.5 h-3.5 text-emerald-500" />}
                            {n.title}
                          </span>
                          <span className="text-[10px] text-slate-400">{n.timestamp.split(' ')[1]}</span>
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-snug">{n.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Profile / Logout */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-700">
            <div className="hidden sm:block text-right">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200">{session.musyrifName}</div>
              <div className="text-[10px] text-emerald-600 dark:text-emerald-400 capitalize font-medium">{session.role}</div>
            </div>
            <button
              onClick={onLogout}
              className="p-2 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
              title="Keluar / Kunci Aplikasi"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </header>
  );
};
