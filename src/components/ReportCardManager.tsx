import React, { useState } from 'react';
import { 
  FileText, 
  Send, 
  Download, 
  Plus, 
  Edit3, 
  Trash2, 
  Check, 
  FileCheck, 
  MessageSquare,
  Sparkles,
  Search,
  Share2
} from 'lucide-react';
import { StudentReport, Santri, Musyrif } from '../types';
import { 
  exportReportPDF, 
  exportReportToWord, 
  sendReportToWhatsApp, 
  generateReportText 
} from '../utils/export';

interface ReportCardManagerProps {
  reports: StudentReport[];
  santris: Santri[];
  musyrifs: Musyrif[];
  onSaveReport: (report: StudentReport) => void;
  onDeleteReport: (id: string) => void;
  activeHalaqohId: string;
}

export const ReportCardManager: React.FC<ReportCardManagerProps> = ({
  reports,
  santris,
  musyrifs,
  onSaveReport,
  onDeleteReport,
  activeHalaqohId
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReportId, setSelectedReportId] = useState<string>(reports[0]?.id || '');
  const [isEditing, setIsEditing] = useState(false);

  // Form State
  const [formData, setFormData] = useState<Partial<StudentReport>>({
    monthYear: 'April 2026',
    dataTakenDate: '31/07/2026',
    santriId: santris[0]?.id || '',
    bacaanProgram: 'Pra Tahsin',
    jilid: '1 (satu)',
    halamanCapaian: 'Halaman 49',
    standardisasiBacaan: 'Proses',
    capaianKhotmah: 'QS. Al Alaq:1-12',
    totalHafalan: '10 halaman (Juz 30)',
    hafalanTerakhir: 'QS.Asy-Syams :14',
    totalMurojaahBulan: '-',
    ujianHafalan: '-',
    tasmi: '-',
    motivasiMusyrif: 'Masya Allah, pertahankan semangat dan tingkatkan fokus dalam belajarnya, ya. Semoga Allah SWT memberi ananda kemudahan dalam setiap urusan. Baarakallaahu fiik. 🤍'
  });

  // Filter reports
  const filteredReports = reports.filter(r => {
    const matchesSearch = r.santriName.toLowerCase().includes(searchQuery.toLowerCase()) || r.halaqohName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesHalaqoh = activeHalaqohId === 'ALL' || santris.find(s => s.id === r.santriId)?.halaqohId === activeHalaqohId;
    return matchesSearch && matchesHalaqoh;
  });

  const activeReport = reports.find(r => r.id === selectedReportId) || reports[0];

  const handleOpenCreateNew = () => {
    const defaultSantri = santris[0];
    const defaultMusyrif = musyrifs.find(m => m.id === defaultSantri?.halaqohId) || musyrifs[0];

    setFormData({
      id: `rep-${Date.now()}`,
      santriId: defaultSantri?.id || '',
      santriName: defaultSantri?.name || '',
      halaqohName: defaultMusyrif?.halaqohName || 'Pra Tahfidz 1',
      musyrifName: defaultMusyrif?.name || 'Syahda Nisa',
      monthYear: 'April 2026',
      dataTakenDate: new Date().toLocaleDateString('id-ID'),
      bacaanProgram: 'Pra Tahsin',
      jilid: '1 (satu)',
      halamanCapaian: 'Halaman 1',
      standardisasiBacaan: 'Proses',
      capaianKhotmah: 'QS. Al Alaq:1-12',
      totalHafalan: '10 halaman (Juz 30)',
      hafalanTerakhir: 'QS. Asy-Syams:1',
      totalMurojaahBulan: '-',
      ujianHafalan: '-',
      tasmi: '-',
      motivasiMusyrif: 'Masya Allah, pertahankan semangat dan tingkatkan fokus dalam belajarnya, ya. Baarakallaahu fiik. 🤍',
      createdAt: new Date().toISOString()
    });
    setIsEditing(true);
  };

  const handleOpenEdit = (report: StudentReport) => {
    setFormData({ ...report });
    setIsEditing(true);
  };

  const handleSantriSelectionChange = (santriId: string) => {
    const s = santris.find(item => item.id === santriId);
    if (!s) return;
    const m = musyrifs.find(item => item.id === s.halaqohId) || musyrifs[0];
    setFormData(prev => ({
      ...prev,
      santriId: s.id,
      santriName: s.name,
      halaqohName: m.halaqohName,
      musyrifName: m.name
    }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.santriName) return;

    const newReport: StudentReport = {
      id: formData.id || `rep-${Date.now()}`,
      santriId: formData.santriId || santris[0].id,
      monthYear: formData.monthYear || 'April 2026',
      dataTakenDate: formData.dataTakenDate || new Date().toLocaleDateString('id-ID'),
      halaqohName: formData.halaqohName || 'Pra Tahfidz 1',
      musyrifName: formData.musyrifName || 'Syahda Nisa',
      santriName: formData.santriName || 'Santri MTQ',
      bacaanProgram: (formData.bacaanProgram as any) || 'Pra Tahsin',
      jilid: formData.jilid || '1 (satu)',
      halamanCapaian: formData.halamanCapaian || 'Halaman 1',
      standardisasiBacaan: (formData.standardisasiBacaan as any) || 'Proses',
      capaianKhotmah: formData.capaianKhotmah || '-',
      totalHafalan: formData.totalHafalan || '-',
      hafalanTerakhir: formData.hafalanTerakhir || '-',
      totalMurojaahBulan: formData.totalMurojaahBulan || '-',
      ujianHafalan: formData.ujianHafalan || '-',
      tasmi: formData.tasmi || '-',
      motivasiMusyrif: formData.motivasiMusyrif || 'Masya Allah, pertahankan semangat belajarnya!',
      createdAt: new Date().toISOString()
    };

    onSaveReport(newReport);
    setSelectedReportId(newReport.id);
    setIsEditing(false);
  };

  const targetSantri = santris.find(s => s.id === activeReport?.santriId);

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <FileText className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Laporan Capaian Santri Bulanan
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Format resmi capaian Tahsin, Tahfidz & Itqon. Kirim langsung via WhatsApp Wali Santri atau ekspor PDF / Word.
          </p>
        </div>

        <button
          onClick={handleOpenCreateNew}
          className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-md transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Laporan Baru</span>
        </button>
      </div>

      {/* Main Grid: Left List & Right Active Report */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Search & Report List (4 cols) */}
        <div className="lg:col-span-4 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari laporan santri..."
              className="w-full pl-9 pr-3 py-2.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
            />
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm max-h-[600px] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700">
            {filteredReports.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-400">
                Belum ada laporan santri.
              </div>
            ) : (
              filteredReports.map((r) => {
                const isSelected = r.id === selectedReportId;
                return (
                  <div
                    key={r.id}
                    onClick={() => {
                      setSelectedReportId(r.id);
                      setIsEditing(false);
                    }}
                    className={`p-3.5 cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 border-l-4 border-emerald-600 text-slate-900 dark:text-slate-100 font-semibold'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-700/40 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold truncate">{r.santriName}</span>
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950 rounded-md">
                        {r.monthYear}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
                      <span>{r.halaqohName}</span>
                      <span>Musyrif: {r.musyrifName}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Side: Detailed Preview or Form Editor (8 cols) */}
        <div className="lg:col-span-8">
          {isEditing ? (
            /* Form Editor */
            <form onSubmit={handleFormSubmit} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-700">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  {formData.id ? 'Edit Laporan Capaian Santri' : 'Input Laporan Capaian Santri Baru'}
                </h3>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="text-xs text-slate-400 hover:text-slate-600"
                >
                  Batal
                </button>
              </div>

              {/* General Metadata */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Pilih Santri:
                  </label>
                  <select
                    value={formData.santriId}
                    onChange={(e) => handleSantriSelectionChange(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                  >
                    {santris.map(s => (
                      <option key={s.id} value={s.id}>{s.name} ({s.nis})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Bulan & Tahun Laporan:
                  </label>
                  <input
                    type="text"
                    value={formData.monthYear || ''}
                    onChange={(e) => setFormData({ ...formData, monthYear: e.target.value })}
                    placeholder="Contoh: April 2026"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Tanggal Pengambilan Data:
                  </label>
                  <input
                    type="text"
                    value={formData.dataTakenDate || ''}
                    onChange={(e) => setFormData({ ...formData, dataTakenDate: e.target.value })}
                    placeholder="Contoh: 31/07/2026"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Nama Musyrif / Musyrifah:
                  </label>
                  <input
                    type="text"
                    value={formData.musyrifName || ''}
                    onChange={(e) => setFormData({ ...formData, musyrifName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              {/* 1️⃣ Program Perbaikan Bacaan */}
              <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-2xl border border-emerald-100 dark:border-emerald-900 space-y-3">
                <h4 className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wide">
                  1️⃣ Program Perbaikan Bacaan
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">Program:</label>
                    <select
                      value={formData.bacaanProgram || 'Pra Tahsin'}
                      onChange={(e) => setFormData({ ...formData, bacaanProgram: e.target.value as any })}
                      className="w-full px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-xs"
                    >
                      <option value="Pra Tahsin">Pra Tahsin</option>
                      <option value="Tahsin">Tahsin</option>
                      <option value="Al-Qur'an">Al-Qur'an</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">Jilid:</label>
                    <input
                      type="text"
                      value={formData.jilid || ''}
                      onChange={(e) => setFormData({ ...formData, jilid: e.target.value })}
                      placeholder="Contoh: 1 (satu)"
                      className="w-full px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">Halaman Capaian Terakhir:</label>
                    <input
                      type="text"
                      value={formData.halamanCapaian || ''}
                      onChange={(e) => setFormData({ ...formData, halamanCapaian: e.target.value })}
                      placeholder="Contoh: Halaman 49"
                      className="w-full px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">Standardisasi Bacaan:</label>
                    <select
                      value={formData.standardisasiBacaan || 'Proses'}
                      onChange={(e) => setFormData({ ...formData, standardisasiBacaan: e.target.value as any })}
                      className="w-full px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-xs"
                    >
                      <option value="Proses">Proses</option>
                      <option value="Lulus">Lulus</option>
                      <option value="Perbaikan">Perbaikan</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">Capaian Khotmah:</label>
                    <input
                      type="text"
                      value={formData.capaianKhotmah || ''}
                      onChange={(e) => setFormData({ ...formData, capaianKhotmah: e.target.value })}
                      placeholder="Contoh: QS. Al Alaq:1-12"
                      className="w-full px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* 2️⃣ Tahfidz */}
              <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-2xl border border-emerald-100 dark:border-emerald-900 space-y-3">
                <h4 className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wide">
                  2️⃣ Tahfidz
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">Total Seluruh Hafalan:</label>
                    <input
                      type="text"
                      value={formData.totalHafalan || ''}
                      onChange={(e) => setFormData({ ...formData, totalHafalan: e.target.value })}
                      placeholder="Contoh: 10 halaman (Juz 30)"
                      className="w-full px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">Hafalan Terakhir:</label>
                    <input
                      type="text"
                      value={formData.hafalanTerakhir || ''}
                      onChange={(e) => setFormData({ ...formData, hafalanTerakhir: e.target.value })}
                      placeholder="Contoh: QS.Asy-Syams :14"
                      className="w-full px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* 3️⃣ Program Itqon Hafalan */}
              <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-2xl border border-emerald-100 dark:border-emerald-900 space-y-3">
                <h4 className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wide">
                  3️⃣ Program Itqon Hafalan
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">Total Murojaah 1 Bulan:</label>
                    <input
                      type="text"
                      value={formData.totalMurojaahBulan || ''}
                      onChange={(e) => setFormData({ ...formData, totalMurojaahBulan: e.target.value })}
                      placeholder="Contoh: -"
                      className="w-full px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">Ujian Hafalan:</label>
                    <input
                      type="text"
                      value={formData.ujianHafalan || ''}
                      onChange={(e) => setFormData({ ...formData, ujianHafalan: e.target.value })}
                      placeholder="Contoh: -"
                      className="w-full px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">Tasmi':</label>
                    <input
                      type="text"
                      value={formData.tasmi || ''}
                      onChange={(e) => setFormData({ ...formData, tasmi: e.target.value })}
                      placeholder="Contoh: -"
                      className="w-full px-3 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-xs"
                    />
                  </div>
                </div>
              </div>

              {/* 4️⃣ Motivasi / Saran */}
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  4️⃣ Motivasi / Saran dari Musyrif/ah:
                </label>
                <textarea
                  rows={3}
                  value={formData.motivasiMusyrif || ''}
                  onChange={(e) => setFormData({ ...formData, motivasiMusyrif: e.target.value })}
                  placeholder="Tuliskan kata motivasi untuk santri..."
                  className="w-full p-3 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-5 py-2.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl shadow-md"
                >
                  Simpan Laporan Capaian
                </button>
              </div>
            </form>
          ) : activeReport ? (
            /* Live Card Preview according to exact format */
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
              
              {/* Card Action Header */}
              <div className="p-4 bg-slate-50 dark:bg-slate-700/50 border-b border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                    Pratinjau Dokumen Resmi Capaian
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => handleOpenEdit(activeReport)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 font-semibold text-xs rounded-xl"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Data</span>
                  </button>

                  <button
                    onClick={() => exportReportPDF(activeReport)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>PDF</span>
                  </button>

                  <button
                    onClick={() => exportReportToWord(activeReport)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-sm"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Word (.doc)</span>
                  </button>

                  <button
                    onClick={() => sendReportToWhatsApp(activeReport, targetSantri?.parentPhone || '6281234567890')}
                    className="flex items-center gap-1.5 px-4 py-1.5 bg-green-600 hover:bg-green-700 text-white font-bold text-xs rounded-xl shadow-sm"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Kirim WA Wali Santri</span>
                  </button>
                </div>
              </div>

              {/* Exact Paper Document Output */}
              <div className="p-6 md:p-8 space-y-6 text-slate-800 dark:text-slate-200 font-sans leading-relaxed">
                
                {/* Header Title */}
                <div className="text-center pb-4 border-b border-emerald-500/20">
                  <h2 className="text-base font-extrabold text-emerald-800 dark:text-emerald-400 tracking-tight">
                    MTQ DARUL ABIDIN
                  </h2>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                    Laporan Capaian Santri Bulan {activeReport.monthYear}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Data diambil dari tanggal {activeReport.dataTakenDate}
                  </p>
                </div>

                {/* Metadata Box */}
                <div className="p-4 bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-2xl text-xs space-y-1">
                  <div><strong>Halaqoh. :</strong> {activeReport.halaqohName}</div>
                  <div><strong>Nama Musyrif/ah:</strong> {activeReport.musyrifName}</div>
                  <div><strong>Nama Santri:</strong> <span className="text-emerald-700 dark:text-emerald-300 font-bold">{activeReport.santriName}</span></div>
                </div>

                {/* 1️⃣ Program Perbaikan Bacaan */}
                <div className="space-y-2">
                  <div className="font-bold text-xs text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                    <span>1️⃣ Program Perbaikan Bacaan :</span>
                    <span className="text-slate-900 dark:text-slate-100 font-semibold">{activeReport.bacaanProgram}</span>
                  </div>
                  <div className="pl-4 text-xs space-y-1">
                    <div><span className="font-medium text-slate-500">a. Jilid :</span> {activeReport.jilid}</div>
                    <div><span className="font-medium text-slate-500">b. Halaman capaian terakhir:</span> {activeReport.halamanCapaian}</div>
                    <div><span className="font-medium text-slate-500">c. Standardisasi Bacaan:</span> {activeReport.standardisasiBacaan}</div>
                    <div><span className="font-medium text-slate-500">d. Capaian Khotmah:</span> {activeReport.capaianKhotmah}</div>
                  </div>
                </div>

                {/* 2️⃣ Tahfidz */}
                <div className="space-y-2">
                  <div className="font-bold text-xs text-emerald-700 dark:text-emerald-400">
                    2️⃣ Tahfidz
                  </div>
                  <div className="pl-4 text-xs space-y-1">
                    <div><span className="font-medium text-slate-500">a. Total Seluruh Hafalan :</span> {activeReport.totalHafalan}</div>
                    <div><span className="font-medium text-slate-500">b. Hafalan terakhir:</span> {activeReport.hafalanTerakhir}</div>
                  </div>
                </div>

                {/* 3️⃣ Program Itqon Hafalan */}
                <div className="space-y-2">
                  <div className="font-bold text-xs text-emerald-700 dark:text-emerald-400">
                    3️⃣ Program Itqon Hafalan
                  </div>
                  <div className="pl-4 text-xs space-y-1">
                    <div><span className="font-medium text-slate-500">a. Total Murojaah selama 1 bulan:</span> {activeReport.totalMurojaahBulan}</div>
                    <div><span className="font-medium text-slate-500">b. Ujian Hafalan:</span> {activeReport.ujianHafalan}</div>
                    <div><span className="font-medium text-slate-500">c. Tasmi':</span> {activeReport.tasmi}</div>
                  </div>
                </div>

                {/* 4️⃣ Motivasi/saran dari Musyrif */}
                <div className="space-y-1.5">
                  <div className="font-bold text-xs text-emerald-700 dark:text-emerald-400">
                    4️⃣ Motivasi/saran dari Musyrif:
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs italic text-slate-700 dark:text-slate-200">
                    "{activeReport.motivasiMusyrif}"
                  </div>
                </div>

                {/* Raw WhatsApp Message Code Box Preview */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                  <div className="text-[11px] font-semibold text-slate-400 mb-2">Teks Pesan WhatsApp Siap Kirim:</div>
                  <pre className="p-3 bg-slate-900 text-emerald-300 text-[11px] rounded-xl overflow-x-auto whitespace-pre-wrap font-mono">
                    {generateReportText(activeReport)}
                  </pre>
                </div>

              </div>

            </div>
          ) : (
            <div className="bg-white dark:bg-slate-800 p-12 text-center text-slate-400 rounded-2xl border border-slate-200 dark:border-slate-700">
              Pilih laporan di sebelah kiri atau buat laporan baru.
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
