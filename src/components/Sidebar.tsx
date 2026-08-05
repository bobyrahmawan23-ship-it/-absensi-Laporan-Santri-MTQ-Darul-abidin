import React from 'react';
import { 
  LayoutDashboard, 
  ClipboardCheck, 
  BarChart3, 
  FileText, 
  Users, 
  Users2, 
  Cloud, 
  ChevronRight,
  Sparkles,
  X
} from 'lucide-react';

export type NavTab = 'dashboard' | 'attendance' | 'recap' | 'report' | 'santri' | 'team' | 'sync';

interface SidebarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  totalSantri: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  isMobileOpen,
  onCloseMobile,
  totalSantri
}) => {
  const menuItems: { id: NavTab; label: string; icon: React.ReactNode; desc: string }[] = [
    {
      id: 'dashboard',
      label: 'Dasbor Analitik',
      icon: <LayoutDashboard className="w-5 h-5" />,
      desc: 'Ringkasan Real-Time Seluruh Kelas'
    },
    {
      id: 'attendance',
      label: 'Presensi Kehadiran',
      icon: <ClipboardCheck className="w-5 h-5" />,
      desc: 'Input Harian Santri & Musyrif'
    },
    {
      id: 'recap',
      label: 'Rekap Presensi',
      icon: <BarChart3 className="w-5 h-5" />,
      desc: 'Bulanan, Semester & Kualifikasi'
    },
    {
      id: 'report',
      label: 'Laporan Capaian Santri',
      icon: <FileText className="w-5 h-5" />,
      desc: 'Format Resmi & Kirim WA / PDF'
    },
    {
      id: 'santri',
      label: 'Manajemen Santri',
      icon: <Users className="w-5 h-5" />,
      desc: 'Tambah, Edit & Hapus Santri'
    },
    {
      id: 'team',
      label: 'Kolaborasi Musyrif',
      icon: <Users2 className="w-5 h-5" />,
      desc: 'Catatan Tim, Tugas & Laporan Mingguan'
    },
    {
      id: 'sync',
      label: 'Sinkron Cloud & Backup',
      icon: <Cloud className="w-5 h-5" />,
      desc: 'Cadangan Dokumen & Akses Luring'
    }
  ];

  const content = (
    <div className="h-full flex flex-col justify-between py-5 px-3">
      <div className="space-y-6">
        
        {/* Mobile Header */}
        <div className="flex items-center justify-between px-3 lg:hidden pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <span className="text-xl">📖</span>
            <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">MTQ DARUL ABIDIN</span>
          </div>
          <button onClick={onCloseMobile} className="text-slate-400 hover:text-slate-600 p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Institution Info Card */}
        <div className="p-3.5 bg-gradient-to-br from-emerald-600/10 to-teal-600/10 dark:from-emerald-950/40 dark:to-teal-950/40 border border-emerald-500/20 rounded-2xl">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-bold text-xs uppercase tracking-wide">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Lembaga Tahfidz</span>
          </div>
          <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-1">MTQ DARUL ABIDIN</p>
          <div className="mt-2 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
            <span>Total Santri Aktif:</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">{totalSantri} Santri</span>
          </div>
        </div>

        {/* Navigation Section */}
        <nav className="space-y-1.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-3 mb-2">
            Menu Utama
          </div>

          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  onCloseMobile();
                }}
                className={`w-full flex items-center justify-between p-3 rounded-2xl text-left transition-all ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/25 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`p-1.5 rounded-xl ${isActive ? 'bg-white/20 text-white' : 'text-slate-500 dark:text-slate-400'}`}>
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-xs font-semibold leading-tight">{item.label}</div>
                    <div className={`text-[10px] mt-0.5 ${isActive ? 'text-emerald-100' : 'text-slate-400'}`}>
                      {item.desc}
                    </div>
                  </div>
                </div>
                {isActive && <ChevronRight className="w-4 h-4 text-emerald-100" />}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Info */}
      <div className="px-3 pt-4 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-400 text-center">
        <div>System Version 2026.1</div>
        <div className="text-[10px] text-slate-400 mt-0.5">© MTQ Darul Abidin</div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:block w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 shrink-0 min-h-[calc(100vh-4rem)]">
        {content}
      </aside>

      {/* Mobile Backdrop & Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div 
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative w-80 max-w-full bg-white dark:bg-slate-900 h-full shadow-2xl z-10">
            {content}
          </div>
        </div>
      )}
    </>
  );
};
