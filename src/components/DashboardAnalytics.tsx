import React from 'react';
import { 
  Users, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  TrendingUp, 
  Award, 
  Sparkles, 
  Send, 
  Calendar,
  BookOpen,
  Zap
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { Santri, Musyrif, AttendanceRecord, StudentReport } from '../types';
import { calculateSantriAttendance } from '../utils/export';

interface DashboardAnalyticsProps {
  santris: Santri[];
  musyrifs: Musyrif[];
  attendances: AttendanceRecord[];
  reports: StudentReport[];
  onNavigateToTab: (tab: any) => void;
}

export const DashboardAnalytics: React.FC<DashboardAnalyticsProps> = ({
  santris,
  musyrifs,
  attendances,
  reports,
  onNavigateToTab
}) => {
  const todayStr = new Date().toISOString().split('T')[0];

  // Overall attendance statistics
  let totalHadirAll = 0;
  let totalIzinAll = 0;
  let totalSakitAll = 0;
  let totalAlpaAll = 0;

  santris.forEach(s => {
    const stats = calculateSantriAttendance(s.id, attendances);
    totalHadirAll += stats.hadir;
    totalIzinAll += stats.izin;
    totalSakitAll += stats.sakit;
    totalAlpaAll += stats.alpa;
  });

  const grandTotal = totalHadirAll + totalIzinAll + totalSakitAll + totalAlpaAll;
  const overallPercentage = grandTotal > 0 ? Math.round((totalHadirAll / grandTotal) * 100) : 100;

  // Today's attendance
  const todayRecords = attendances.filter(a => a.date === todayStr);
  const todayAbsents = todayRecords.filter(a => a.status === 'Sakit' || a.status === 'Izin' || a.status === 'Alpa');

  // Qualifications counts
  let sangatBaikCount = 0;
  let baikCount = 0;
  let kurangBaikCount = 0;

  santris.forEach(s => {
    const stats = calculateSantriAttendance(s.id, attendances);
    if (stats.qualification === 'Sangat Baik') sangatBaikCount++;
    else if (stats.qualification === 'Baik') baikCount++;
    else kurangBaikCount++;
  });

  // Chart data: Attendance per Halaqoh
  const halaqohChartData = musyrifs.map(m => {
    const halaqohSantris = santris.filter(s => s.halaqohId === m.id);
    let hadir = 0;
    let total = 0;
    halaqohSantris.forEach(s => {
      const stats = calculateSantriAttendance(s.id, attendances);
      hadir += stats.hadir;
      total += stats.total;
    });
    const pct = total > 0 ? Math.round((hadir / total) * 100) : 100;
    return {
      name: m.halaqohName.replace('Halaqoh ', ''),
      musyrif: m.name,
      percentage: pct,
      santriCount: halaqohSantris.length
    };
  });

  // Pie Chart Data: Overall status
  const pieData = [
    { name: 'Hadir', value: totalHadirAll, color: '#10b981' },
    { name: 'Izin', value: totalIzinAll, color: '#f59e0b' },
    { name: 'Sakit', value: totalSakitAll, color: '#3b82f6' },
    { name: 'Alpa', value: totalAlpaAll, color: '#ef4444' }
  ];

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="p-6 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white rounded-3xl shadow-lg relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/15 backdrop-blur-md rounded-full text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Dasbor Performa Real-Time MTQ</span>
            </div>
            <h2 className="text-xl md:text-2xl font-black tracking-tight">
              Sistem Kehadiran & Laporan MTQ Darul Abidin
            </h2>
            <p className="text-xs text-emerald-100 mt-1 max-w-xl leading-relaxed">
              Pantau performa 9 halaqoh musyrif/ah, rekapitulasi presensi, dan laporan capaian santri secara langsung.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onNavigateToTab('attendance')}
              className="px-4 py-2.5 bg-white text-emerald-800 hover:bg-emerald-50 font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Input Presensi</span>
            </button>
            <button
              onClick={() => onNavigateToTab('report')}
              className="px-4 py-2.5 bg-emerald-800/60 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 border border-white/20"
            >
              <BookOpen className="w-4 h-4" />
              <span>Laporan Capaian</span>
            </button>
          </div>
        </div>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Santri */}
        <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Santri Aktif</div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{santris.length}</div>
            <div className="text-[11px] text-emerald-600 font-medium mt-0.5">Tersebar di 9 Halaqoh</div>
          </div>
          <div className="p-3 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 rounded-2xl">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Attendance Rate */}
        <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Rata-Rata Kehadiran</div>
            <div className="text-2xl font-extrabold text-emerald-600 mt-1">{overallPercentage}%</div>
            <div className="text-[11px] text-slate-400 font-medium mt-0.5">Seluruh Pertemuan</div>
          </div>
          <div className="p-3 bg-teal-100 dark:bg-teal-950 text-teal-600 rounded-2xl">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        {/* Qualification Stats */}
        <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Predikat Sangat Baik</div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{sangatBaikCount} <span className="text-xs font-normal text-slate-400">Santri</span></div>
            <div className="text-[11px] text-emerald-600 font-medium mt-0.5">Kehadiran ≥90%</div>
          </div>
          <div className="p-3 bg-amber-100 dark:bg-amber-950 text-amber-600 rounded-2xl">
            <Award className="w-6 h-6" />
          </div>
        </div>

        {/* Total Reports */}
        <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Laporan Terbit</div>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">{reports.length}</div>
            <div className="text-[11px] text-blue-600 font-medium mt-0.5">Siap Kirim WA / PDF</div>
          </div>
          <div className="p-3 bg-blue-100 dark:bg-blue-950 text-blue-600 rounded-2xl">
            <BookOpen className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Bar Chart: Attendance per Halaqoh (8 cols) */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Persentase Kehadiran per Halaqoh
              </h3>
              <p className="text-xs text-slate-400">Perbandingan tingkat keaktifan santri di 9 halaqoh</p>
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-1 rounded-lg">
              9 Halaqoh Aktif
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={halaqohChartData}>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={10} domain={[0, 100]} unit="%" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                />
                <Bar dataKey="percentage" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart: Overall Status Distribution (4 cols) */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Distribusi Status Kehadiran
            </h3>
            <p className="text-xs text-slate-400">Komposisi Hadir, Izin, Sakit & Alpa</p>
          </div>

          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={4}>
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100 dark:border-slate-700">
            {pieData.map((p) => (
              <div key={p.name} className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }} />
                <span className="text-slate-600 dark:text-slate-400 font-medium">{p.name}: <strong>{p.value}</strong></span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Today's Absences & Quick WA Alert Action */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Peringatan Ketidakhadiran Hari Ini ({todayStr})
            </h3>
          </div>
          <span className="text-xs font-medium text-slate-400">
            {todayAbsents.length} Santri Berhalangan
          </span>
        </div>

        {todayAbsents.length === 0 ? (
          <div className="p-6 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900 rounded-2xl text-center text-xs text-emerald-700 dark:text-emerald-300 font-semibold">
            ✨ Masya Allah! Seluruh santri yang tercatat hadir penuh hari ini.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {todayAbsents.map(att => {
              const santriObj = santris.find(s => s.id === att.santriId);
              const halaqohObj = musyrifs.find(m => m.id === santriObj?.halaqohId);

              return (
                <div key={att.id} className="p-3.5 bg-amber-50/50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-2xl flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-slate-100">{santriObj?.name}</div>
                    <div className="text-[11px] text-slate-500">{halaqohObj?.halaqohName} • <span className="font-bold text-amber-700">{att.status}</span></div>
                  </div>

                  <a
                    href={`https://wa.me/${santriObj?.parentPhone}?text=${encodeURIComponent(`Assalamu'alaikum Warahmatullah. Menginformasikan ketidakhadiran ananda ${santriObj?.name} pada kegiatan MTQ Darul Abidin hari ini (${att.date}) dengan keterangan: ${att.status}.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 bg-green-600 hover:bg-green-700 text-white rounded-xl shadow-sm transition-all"
                    title="Kirim Notifikasi WA ke Orang Tua"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </a>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
};
