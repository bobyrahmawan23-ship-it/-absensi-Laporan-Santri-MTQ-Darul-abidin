import React, { useState } from 'react';
import { 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  AlertCircle, 
  Search, 
  UserCheck, 
  Save, 
  Sparkles,
  Filter,
  Users
} from 'lucide-react';
import { Santri, Musyrif, AttendanceRecord, MusyrifAttendance, AttendanceStatus } from '../types';

interface AttendanceManagerProps {
  santris: Santri[];
  musyrifs: Musyrif[];
  activeHalaqohId: string;
  attendances: AttendanceRecord[];
  musyrifAttendances: MusyrifAttendance[];
  onSaveAttendances: (newRecords: AttendanceRecord[], newMusyrifRecord?: MusyrifAttendance) => void;
  activeMusyrifId?: string;
}

export const AttendanceManager: React.FC<AttendanceManagerProps> = ({
  santris,
  musyrifs,
  activeHalaqohId,
  attendances,
  musyrifAttendances,
  onSaveAttendances,
  activeMusyrifId
}) => {
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHalaqoh, setSelectedHalaqoh] = useState<string>(activeHalaqohId === 'ALL' ? (musyrifs[0]?.id || '') : activeHalaqohId);

  // Filter santri for selected halaqoh
  const currentHalaqohMusyrif = musyrifs.find(m => m.id === selectedHalaqoh) || musyrifs[0];
  const filteredSantris = santris.filter(s => {
    const matchesHalaqoh = selectedHalaqoh === 'ALL' || s.halaqohId === selectedHalaqoh;
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.nis.includes(searchQuery);
    return matchesHalaqoh && matchesSearch;
  });

  // Local state for editing attendances for selected date
  const [localStatuses, setLocalStatuses] = useState<{ [santriId: string]: { status: AttendanceStatus; note: string } }>(() => {
    const initialMap: { [santriId: string]: { status: AttendanceStatus; note: string } } = {};
    santris.forEach(s => {
      const existing = attendances.find(a => a.santriId === s.id && a.date === selectedDate);
      initialMap[s.id] = {
        status: existing?.status || 'Hadir',
        note: existing?.note || ''
      };
    });
    return initialMap;
  });

  // Musyrif attendance for selected date
  const [musyrifStatus, setMusyrifStatus] = useState<AttendanceStatus>(() => {
    const existing = musyrifAttendances.find(m => m.musyrifId === selectedHalaqoh && m.date === selectedDate);
    return existing?.status || 'Hadir';
  });

  // Handle date change
  const handleDateChange = (newDate: string) => {
    setSelectedDate(newDate);
    const updatedMap: { [santriId: string]: { status: AttendanceStatus; note: string } } = {};
    santris.forEach(s => {
      const existing = attendances.find(a => a.santriId === s.id && a.date === newDate);
      updatedMap[s.id] = {
        status: existing?.status || 'Hadir',
        note: existing?.note || ''
      };
    });
    setLocalStatuses(updatedMap);

    const existingMusyrif = musyrifAttendances.find(m => m.musyrifId === selectedHalaqoh && m.date === newDate);
    setMusyrifStatus(existingMusyrif?.status || 'Hadir');
  };

  // Bulk set all visible santri to Hadir
  const handleBulkHadir = () => {
    const nextMap = { ...localStatuses };
    filteredSantris.forEach(s => {
      nextMap[s.id] = { status: 'Hadir', note: '' };
    });
    setLocalStatuses(nextMap);
  };

  // Update status for individual santri
  const handleStatusChange = (santriId: string, status: AttendanceStatus) => {
    setLocalStatuses(prev => ({
      ...prev,
      [santriId]: {
        ...prev[santriId],
        status
      }
    }));
  };

  // Save all changes
  const [saveSuccess, setSaveSuccess] = useState(false);
  const handleSaveAll = () => {
    const newRecords: AttendanceRecord[] = santris.map(s => {
      const entry = localStatuses[s.id] || { status: 'Hadir', note: '' };
      return {
        id: `att-${s.id}-${selectedDate}`,
        date: selectedDate,
        santriId: s.id,
        status: entry.status,
        note: entry.note,
        markedByMusyrifId: s.halaqohId
      };
    });

    const musyrifRecord: MusyrifAttendance = {
      id: `matt-${selectedHalaqoh}-${selectedDate}`,
      date: selectedDate,
      musyrifId: selectedHalaqoh,
      status: musyrifStatus
    };

    onSaveAttendances(newRecords, musyrifRecord);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  // Count stats
  const totalInView = filteredSantris.length;
  const hadirCount = filteredSantris.filter(s => localStatuses[s.id]?.status === 'Hadir').length;
  const izinCount = filteredSantris.filter(s => localStatuses[s.id]?.status === 'Izin').length;
  const sakitCount = filteredSantris.filter(s => localStatuses[s.id]?.status === 'Sakit').length;
  const alpaCount = filteredSantris.filter(s => localStatuses[s.id]?.status === 'Alpa').length;

  return (
    <div className="space-y-6">
      
      {/* Title & Date Controls Header */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <ClipboardCheck className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Input Presensi Harian Kehadiran
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Catat kehadiran Musyrif/ah dan Santri per halaqoh secara real-time.
          </p>
        </div>

        {/* Date Selector & Save Button */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-700 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200">
            <Calendar className="w-4 h-4 text-emerald-600" />
            <span>Tanggal:</span>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => handleDateChange(e.target.value)}
              className="bg-transparent border-0 font-bold focus:outline-none cursor-pointer"
            />
          </div>

          <button
            onClick={handleSaveAll}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold text-xs rounded-xl shadow-md transition-all"
          >
            <Save className="w-4 h-4" />
            <span>{saveSuccess ? 'Tersimpan!' : 'Simpan Presensi'}</span>
          </button>
        </div>
      </div>

      {/* Filter Bar & Musyrif Attendance Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        
        {/* Musyrif Attendance Card */}
        <div className="p-4 bg-gradient-to-br from-emerald-600 to-teal-700 text-white rounded-2xl shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold bg-white/20 px-2.5 py-0.5 rounded-full uppercase tracking-wide">
                Kehadiran Musyrif/ah
              </span>
              <UserCheck className="w-5 h-5 opacity-80" />
            </div>
            <h3 className="text-base font-bold">{currentHalaqohMusyrif?.name || 'Musyrif'}</h3>
            <p className="text-xs opacity-90">{currentHalaqohMusyrif?.halaqohName}</p>
          </div>

          <div className="mt-4 pt-3 border-t border-white/20">
            <label className="block text-[11px] font-medium mb-1.5 opacity-90">Status Kehadiran Hari Ini:</label>
            <div className="grid grid-cols-4 gap-1.5">
              {(['Hadir', 'Izin', 'Sakit', 'Alpa'] as AttendanceStatus[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setMusyrifStatus(st)}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                    musyrifStatus === st
                      ? 'bg-white text-emerald-800 shadow-md scale-105'
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Halaqoh Switcher & Search Bar */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-col justify-between gap-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Pilih Halaqoh Musyrif/ah:
              </label>
              <select
                value={selectedHalaqoh}
                onChange={(e) => setSelectedHalaqoh(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
              >
                <option value="ALL">Semua Halaqoh</option>
                {musyrifs.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.halaqohName} - {m.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                Cari Santri:
              </label>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Ketik nama atau NIS..."
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                />
              </div>
            </div>
          </div>

          {/* Statistics summary bar */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                Total: <strong className="text-slate-900 dark:text-slate-100">{totalInView}</strong> Santri
              </span>
              <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                Hadir: <strong>{hadirCount}</strong>
              </span>
              <span className="text-amber-600 dark:text-amber-400 font-semibold">
                Izin: <strong>{izinCount}</strong>
              </span>
              <span className="text-blue-600 dark:text-blue-400 font-semibold">
                Sakit: <strong>{sakitCount}</strong>
              </span>
              <span className="text-red-600 dark:text-red-400 font-semibold">
                Alpa: <strong>{alpaCount}</strong>
              </span>
            </div>

            <button
              onClick={handleBulkHadir}
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Set Hadir Semua</span>
            </button>
          </div>
        </div>

      </div>

      {/* Attendance Input Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="py-3.5 px-4 w-12 text-center">No</th>
                <th className="py-3.5 px-4">Nama Santri & NIS</th>
                <th className="py-3.5 px-4">Halaqoh</th>
                <th className="py-3.5 px-4 text-center">Status Kehadiran</th>
                <th className="py-3.5 px-4">Catatan / Keterangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60 text-slate-800 dark:text-slate-200">
              {filteredSantris.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-slate-400">
                    Tidak ada santri ditemukan untuk halaqoh ini.
                  </td>
                </tr>
              ) : (
                filteredSantris.map((s, idx) => {
                  const currentStatus = localStatuses[s.id]?.status || 'Hadir';
                  const halaqohObj = musyrifs.find(m => m.id === s.halaqohId);

                  return (
                    <tr key={s.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-700/30 transition-colors">
                      <td className="py-3 px-4 text-center font-medium text-slate-400">{idx + 1}</td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900 dark:text-slate-100">{s.name}</div>
                        <div className="text-[11px] text-slate-400">NIS: {s.nis}</div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded-md text-[11px] font-medium">
                          {halaqohObj?.halaqohName || 'Pra Tahfidz'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-center gap-1.5">
                          {[
                            { code: 'Hadir', label: 'Hadir', color: 'bg-emerald-600 text-white hover:bg-emerald-700' },
                            { code: 'Izin', label: 'Izin', color: 'bg-amber-500 text-white hover:bg-amber-600' },
                            { code: 'Sakit', label: 'Sakit', color: 'bg-blue-500 text-white hover:bg-blue-600' },
                            { code: 'Alpa', label: 'Alpa', color: 'bg-red-600 text-white hover:bg-red-700' }
                          ].map(item => (
                            <button
                              key={item.code}
                              type="button"
                              onClick={() => handleStatusChange(s.id, item.code as AttendanceStatus)}
                              className={`px-3 py-1.5 rounded-xl font-bold transition-all text-xs ${
                                currentStatus === item.code
                                  ? `${item.color} shadow-sm scale-105 ring-2 ring-emerald-500/30`
                                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                              }`}
                            >
                              {item.label}
                            </button>
                          ))}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <input
                          type="text"
                          value={localStatuses[s.id]?.note || ''}
                          onChange={(e) => {
                            const val = e.target.value;
                            setLocalStatuses(prev => ({
                              ...prev,
                              [s.id]: {
                                ...prev[s.id],
                                note: val
                              }
                            }));
                          }}
                          placeholder="Keterangan (opsional)..."
                          className="w-full px-2.5 py-1.5 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                        />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="p-4 bg-slate-50 dark:bg-slate-700/30 border-t border-slate-200 dark:border-slate-700 flex justify-end">
          <button
            onClick={handleSaveAll}
            className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Rekap Presensi Tanggal Ini</span>
          </button>
        </div>
      </div>

    </div>
  );
};
