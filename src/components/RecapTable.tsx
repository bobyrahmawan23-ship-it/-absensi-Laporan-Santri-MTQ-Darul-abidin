import React, { useState } from 'react';
import { 
  BarChart3, 
  Download, 
  FileSpreadsheet, 
  FileText, 
  Award, 
  Filter, 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  XCircle,
  Sparkles
} from 'lucide-react';
import { Santri, Musyrif, AttendanceRecord, AttendanceQualification } from '../types';
import { calculateSantriAttendance, exportRecapPDF, exportToExcel } from '../utils/export';

interface RecapTableProps {
  santris: Santri[];
  musyrifs: Musyrif[];
  attendances: AttendanceRecord[];
  activeHalaqohId: string;
}

export const RecapTable: React.FC<RecapTableProps> = ({
  santris,
  musyrifs,
  attendances,
  activeHalaqohId
}) => {
  const [recapMode, setRecapMode] = useState<'monthly' | 'semester'>('monthly');
  const [selectedHalaqoh, setSelectedHalaqoh] = useState<string>(activeHalaqohId === 'ALL' ? (musyrifs[0]?.id || '') : activeHalaqohId);
  const [selectedMonth, setSelectedMonth] = useState<number>(new Date().getMonth()); // 0-indexed
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [searchQuery, setSearchQuery] = useState('');

  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const currentMusyrif = musyrifs.find(m => m.id === selectedHalaqoh) || musyrifs[0];

  // Filter santri
  const filteredSantris = santris.filter(s => {
    const matchesHalaqoh = selectedHalaqoh === 'ALL' || s.halaqohId === selectedHalaqoh;
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.nis.includes(searchQuery);
    return matchesHalaqoh && matchesSearch;
  });

  // Export handlers
  const handleExportPDF = () => {
    const periodTitle = recapMode === 'monthly'
      ? `Bulan ${months[selectedMonth]} ${selectedYear}`
      : `Semester Genap ${selectedYear}`;
    
    exportRecapPDF(
      periodTitle,
      currentMusyrif?.halaqohName || 'Semua Halaqoh',
      filteredSantris,
      attendances,
      recapMode === 'monthly' ? selectedMonth : undefined,
      selectedYear
    );
  };

  const handleExportExcel = () => {
    const excelData = filteredSantris.map((s, idx) => {
      const stats = calculateSantriAttendance(
        s.id, 
        attendances, 
        recapMode === 'monthly' ? selectedMonth : undefined, 
        selectedYear
      );
      return {
        'No': idx + 1,
        'NIS': s.nis,
        'Nama Santri': s.name,
        'Halaqoh': musyrifs.find(m => m.id === s.halaqohId)?.halaqohName || '',
        'Total Pertemuan': stats.total,
        'Hadir': stats.hadir,
        'Izin': stats.izin,
        'Sakit': stats.sakit,
        'Alpa': stats.alpa,
        'Persentase Kehadiran': `${stats.percentage}%`,
        'Kualifikasi': stats.qualification
      };
    });

    const periodName = recapMode === 'monthly' ? `${months[selectedMonth]}_${selectedYear}` : `Semester_${selectedYear}`;
    exportToExcel(excelData, `Rekap_Kehadiran_MTQ_${periodName}`);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <BarChart3 className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Rekapitulasi Kehadiran & Kualifikasi
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Rekap presensi bulanan & semester dengan predikat Sangat Baik, Baik, dan Kurang Baik.
          </p>
        </div>

        {/* Export Buttons */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <button
            onClick={handleExportPDF}
            className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-sm transition-all"
          >
            <FileText className="w-4 h-4" />
            <span>Ekspor PDF</span>
          </button>
          <button
            onClick={handleExportExcel}
            className="flex items-center gap-1.5 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-sm transition-all"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Ekspor Excel (.xlsx)</span>
          </button>
        </div>
      </div>

      {/* Control Filters & Mode Tabs */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
        
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-700">
          
          {/* Mode Tabs */}
          <div className="flex bg-slate-100 dark:bg-slate-700 p-1 rounded-xl text-xs font-semibold">
            <button
              onClick={() => setRecapMode('monthly')}
              className={`px-4 py-1.5 rounded-lg transition-all ${
                recapMode === 'monthly'
                  ? 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800'
              }`}
            >
              Rekap Bulanan
            </button>
            <button
              onClick={() => setRecapMode('semester')}
              className={`px-4 py-1.5 rounded-lg transition-all ${
                recapMode === 'semester'
                  ? 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800'
              }`}
            >
              Rekap Semester
            </button>
          </div>

          {/* Qualification Legend Badges */}
          <div className="flex items-center gap-2 text-[11px]">
            <span className="font-semibold text-slate-400">Predikat:</span>
            <span className="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 rounded-md font-bold">
              Sangat Baik (≥90%)
            </span>
            <span className="px-2 py-0.5 bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 rounded-md font-bold">
              Baik (75-89%)
            </span>
            <span className="px-2 py-0.5 bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 rounded-md font-bold">
              Kurang Baik (&lt;75%)
            </span>
          </div>

        </div>

        {/* Filter selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Filter Halaqoh:
            </label>
            <select
              value={selectedHalaqoh}
              onChange={(e) => setSelectedHalaqoh(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
            >
              <option value="ALL">Semua Halaqoh</option>
              {musyrifs.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.halaqohName} ({m.name})
                </option>
              ))}
            </select>
          </div>

          {recapMode === 'monthly' && (
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Bulan:
              </label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(Number(e.target.value))}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
              >
                {months.map((m, idx) => (
                  <option key={m} value={idx}>{m}</option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
              Tahun Ajaran:
            </label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
            >
              <option value={2026}>2026</option>
              <option value={2025}>2025</option>
            </select>
          </div>
        </div>

      </div>

      {/* Table Content */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="py-3.5 px-4 w-12 text-center">No</th>
                <th className="py-3.5 px-4">NIS</th>
                <th className="py-3.5 px-4">Nama Santri</th>
                <th className="py-3.5 px-4">Halaqoh / Musyrif</th>
                <th className="py-3.5 px-4 text-center">Total Pertemuan</th>
                <th className="py-3.5 px-4 text-center text-emerald-600">Hadir</th>
                <th className="py-3.5 px-4 text-center text-amber-600">Izin</th>
                <th className="py-3.5 px-4 text-center text-blue-600">Sakit</th>
                <th className="py-3.5 px-4 text-center text-red-600">Alpa</th>
                <th className="py-3.5 px-4 text-center">% Kehadiran</th>
                <th className="py-3.5 px-4 text-center">Kualifikasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60 text-slate-800 dark:text-slate-200">
              {filteredSantris.length === 0 ? (
                <tr>
                  <td colSpan={11} className="text-center py-8 text-slate-400">
                    Tidak ada data santri ditemukan.
                  </td>
                </tr>
              ) : (
                filteredSantris.map((s, idx) => {
                  const stats = calculateSantriAttendance(
                    s.id,
                    attendances,
                    recapMode === 'monthly' ? selectedMonth : undefined,
                    selectedYear
                  );

                  const halaqohObj = musyrifs.find(m => m.id === s.halaqohId);

                  return (
                    <tr key={s.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-700/30 transition-colors">
                      <td className="py-3 px-4 text-center font-medium text-slate-400">{idx + 1}</td>
                      <td className="py-3 px-4 font-mono text-[11px] text-slate-500">{s.nis}</td>
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-slate-100">{s.name}</td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                        {halaqohObj?.halaqohName} ({halaqohObj?.name})
                      </td>
                      <td className="py-3 px-4 text-center font-semibold">{stats.total}</td>
                      <td className="py-3 px-4 text-center font-bold text-emerald-600">{stats.hadir}</td>
                      <td className="py-3 px-4 text-center font-bold text-amber-600">{stats.izin}</td>
                      <td className="py-3 px-4 text-center font-bold text-blue-600">{stats.sakit}</td>
                      <td className="py-3 px-4 text-center font-bold text-red-600">{stats.alpa}</td>
                      <td className="py-3 px-4 text-center">
                        <span className="font-extrabold text-slate-900 dark:text-slate-100">{stats.percentage}%</span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        {stats.qualification === 'Sangat Baik' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                            <Award className="w-3 h-3 text-emerald-600" />
                            Sangat Baik
                          </span>
                        )}
                        {stats.qualification === 'Baik' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold bg-amber-100 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800">
                            Baik
                          </span>
                        )}
                        {stats.qualification === 'Kurang Baik' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold bg-red-100 dark:bg-red-950/80 text-red-700 dark:text-red-300 border border-red-300 dark:border-red-800">
                            Kurang Baik
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
