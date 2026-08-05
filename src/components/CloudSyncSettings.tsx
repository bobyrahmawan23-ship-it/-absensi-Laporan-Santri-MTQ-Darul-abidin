import React, { useState } from 'react';
import { 
  Cloud, 
  Download, 
  Upload, 
  ShieldCheck, 
  Key, 
  Palette, 
  Wifi, 
  WifiOff, 
  CheckCircle2, 
  RefreshCw,
  Sparkles,
  HardDrive
} from 'lucide-react';
import { ThemeVariant, UserSession } from '../types';
import { exportCloudBackupJSON, importCloudBackupJSON } from '../utils/storage';

interface CloudSyncSettingsProps {
  session: UserSession;
  currentTheme: ThemeVariant;
  onThemeChange: (theme: ThemeVariant) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  isCloudSynced: boolean;
  onTriggerSync: () => void;
  onReloadData: () => void;
}

export const CloudSyncSettings: React.FC<CloudSyncSettingsProps> = ({
  session,
  currentTheme,
  onThemeChange,
  isDarkMode,
  onToggleDarkMode,
  isCloudSynced,
  onTriggerSync,
  onReloadData
}) => {
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const success = importCloudBackupJSON(content);
      if (success) {
        setImportStatus('success');
        onReloadData();
        setTimeout(() => setImportStatus('idle'), 3000);
      } else {
        setImportStatus('error');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <Cloud className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Sinkronisasi Cloud, Cadangan & Pengaturan
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Cadangkan data secara otomatis ke Cloud atau impor dokumen cadangan secara mandiri.
          </p>
        </div>

        <button
          onClick={onTriggerSync}
          className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-md transition-all"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Sinkronkan Sekarang</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Cloud Backup & Import */}
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-sm">
            <HardDrive className="w-4 h-4 text-emerald-600" />
            <span>Cadangan & Impor Data Cloud</span>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Unduh file JSON berisi seluruh riwayat presensi, data santri, dan laporan capaian sebagai cadangan dokumen offline/online.
          </p>

          <div className="space-y-3 pt-2">
            <button
              onClick={exportCloudBackupJSON}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-sm transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Unduh Cadangan Lengkap (.json)</span>
            </button>

            <label className="w-full flex items-center justify-center gap-2 py-2.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 font-semibold text-xs rounded-xl cursor-pointer transition-all">
              <Upload className="w-4 h-4 text-emerald-600" />
              <span>Impor File Cadangan (.json)</span>
              <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
            </label>

            {importStatus === 'success' && (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 rounded-xl text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Berhasil memulihkan data dari file JSON!</span>
              </div>
            )}
            {importStatus === 'error' && (
              <div className="p-3 bg-red-50 dark:bg-red-950/40 text-red-600 text-xs">
                Format file tidak valid. Pastikan file JSON cadangan MTQ Darul Abidin.
              </div>
            )}
          </div>
        </div>

        {/* Security & Theme */}
        <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-slate-900 dark:text-slate-100 font-bold text-sm">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Keamanan & Pengaturan Tema</span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl flex items-center justify-between">
              <div>
                <div className="font-bold text-slate-800 dark:text-slate-200">Autentikasi Dua Faktor (2FA)</div>
                <div className="text-[11px] text-slate-400">Keamanan maksimal untuk akses guru</div>
              </div>
              <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded-md font-bold text-[10px]">
                {session.use2FA ? 'Aktif' : 'Tersedia'}
              </span>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl flex items-center justify-between">
              <div>
                <div className="font-bold text-slate-800 dark:text-slate-200">Mode Luring (Offline Mode)</div>
                <div className="text-[11px] text-slate-400">Otomatis menyimpan di browser saat koneksi terputus</div>
              </div>
              <Wifi className="w-4 h-4 text-emerald-600" />
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl flex items-center justify-between">
              <div>
                <div className="font-bold text-slate-800 dark:text-slate-200">Mode Gelap (Dark Mode)</div>
                <div className="text-[11px] text-slate-400">Kenyamanan mata saat penginputan malam hari</div>
              </div>
              <button
                onClick={onToggleDarkMode}
                className="px-3 py-1 bg-slate-200 dark:bg-slate-600 font-bold rounded-lg text-slate-800 dark:text-slate-100"
              >
                {isDarkMode ? 'Aktif' : 'Non-aktif'}
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
