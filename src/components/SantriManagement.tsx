import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  Edit, 
  Trash2, 
  Search, 
  Phone, 
  Save, 
  X, 
  CheckCircle2, 
  Sparkles,
  CloudUpload
} from 'lucide-react';
import { Santri, Musyrif } from '../types';

interface SantriManagementProps {
  santris: Santri[];
  musyrifs: Musyrif[];
  onAddSantri: (newSantri: Santri) => void;
  onUpdateSantri: (updatedSantri: Santri) => void;
  onDeleteSantri: (id: string) => void;
  activeHalaqohId: string;
}

export const SantriManagement: React.FC<SantriManagementProps> = ({
  santris,
  musyrifs,
  onAddSantri,
  onUpdateSantri,
  onDeleteSantri,
  activeHalaqohId
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHalaqoh, setSelectedHalaqoh] = useState<string>(activeHalaqohId === 'ALL' ? (musyrifs[0]?.id || '') : activeHalaqohId);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSantri, setEditingSantri] = useState<Santri | null>(null);

  // Form State
  const [formState, setFormState] = useState<Partial<Santri>>({
    name: '',
    nis: '',
    halaqohId: musyrifs[0]?.id || '',
    gender: 'P',
    parentPhone: '628',
    musyrifPhone: '628',
    joinedDate: new Date().toISOString().split('T')[0]
  });

  const filteredSantris = santris.filter(s => {
    const matchesHalaqoh = selectedHalaqoh === 'ALL' || s.halaqohId === selectedHalaqoh;
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.nis.includes(searchQuery);
    return matchesHalaqoh && matchesSearch;
  });

  const handleOpenAdd = () => {
    setEditingSantri(null);
    setFormState({
      name: '',
      nis: `2026${Math.floor(1000 + Math.random() * 9000)}`,
      halaqohId: selectedHalaqoh === 'ALL' ? musyrifs[0]?.id : selectedHalaqoh,
      gender: 'P',
      parentPhone: '6281234567800',
      musyrifPhone: musyrifs.find(m => m.id === selectedHalaqoh)?.phone || '6281234567800',
      joinedDate: new Date().toISOString().split('T')[0]
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (santri: Santri) => {
    setEditingSantri(santri);
    setFormState({ ...santri });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name) return;

    if (editingSantri) {
      onUpdateSantri(formState as Santri);
    } else {
      const newSantri: Santri = {
        id: `s-${Date.now()}`,
        name: formState.name || 'Santri Baru',
        nis: formState.nis || `2026${Math.floor(1000 + Math.random() * 9000)}`,
        halaqohId: formState.halaqohId || musyrifs[0].id,
        gender: (formState.gender as any) || 'P',
        parentPhone: formState.parentPhone || '6281234567890',
        musyrifPhone: formState.musyrifPhone || '6281234567890',
        joinedDate: formState.joinedDate || new Date().toISOString().split('T')[0]
      };
      onAddSantri(newSantri);
    }

    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <Users className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Manajemen Data Santri & Cloud
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Tambah data santri baru, perbarui kontak wali santri, dan hapus data lama secara mudah.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-md transition-all"
        >
          <UserPlus className="w-4 h-4" />
          <span>Tambah Santri Baru</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Filter Halaqoh:</label>
          <select
            value={selectedHalaqoh}
            onChange={(e) => setSelectedHalaqoh(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
          >
            <option value="ALL">Semua Halaqoh</option>
            {musyrifs.map(m => (
              <option key={m.id} value={m.id}>{m.halaqohName} ({m.name})</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Cari Santri:</label>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama atau NIS santri..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="py-3.5 px-4 w-12 text-center">No</th>
                <th className="py-3.5 px-4">NIS</th>
                <th className="py-3.5 px-4">Nama Santri</th>
                <th className="py-3.5 px-4">Halaqoh & Musyrif</th>
                <th className="py-3.5 px-4">Kontak Wali Santri</th>
                <th className="py-3.5 px-4">Kontak Musyrif</th>
                <th className="py-3.5 px-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60 text-slate-800 dark:text-slate-200">
              {filteredSantris.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-slate-400">
                    Tidak ada santri ditemukan.
                  </td>
                </tr>
              ) : (
                filteredSantris.map((s, idx) => {
                  const halaqohObj = musyrifs.find(m => m.id === s.halaqohId);

                  return (
                    <tr key={s.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-700/30 transition-colors">
                      <td className="py-3 px-4 text-center font-medium text-slate-400">{idx + 1}</td>
                      <td className="py-3 px-4 font-mono text-[11px] text-slate-500">{s.nis}</td>
                      <td className="py-3 px-4 font-bold text-slate-900 dark:text-slate-100">{s.name}</td>
                      <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                        {halaqohObj?.halaqohName} ({halaqohObj?.name})
                      </td>
                      <td className="py-3 px-4">
                        <a href={`https://wa.me/${s.parentPhone}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-emerald-600 hover:underline font-mono">
                          <Phone className="w-3 h-3" />
                          +{s.parentPhone}
                        </a>
                      </td>
                      <td className="py-3 px-4">
                        <a href={`https://wa.me/${s.musyrifPhone}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-teal-600 hover:underline font-mono">
                          <Phone className="w-3 h-3" />
                          +{s.musyrifPhone}
                        </a>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleOpenEdit(s)}
                            className="p-1.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950 rounded-lg transition-colors"
                            title="Edit Santri"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Yakin ingin menghapus data santri "${s.name}"?`)) {
                                onDeleteSantri(s.id);
                              }
                            }}
                            className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950 rounded-lg transition-colors"
                            title="Hapus Santri"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Add / Edit */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {editingSantri ? 'Edit Data Santri' : 'Tambah Santri Baru'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Nama Lengkap Santri:</label>
                <input
                  type="text"
                  value={formState.name || ''}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Contoh: Almeera Rafifah Sholehul Kandi ✨"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">NIS Santri:</label>
                  <input
                    type="text"
                    value={formState.nis || ''}
                    onChange={(e) => setFormState({ ...formState, nis: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">Halaqoh:</label>
                  <select
                    value={formState.halaqohId || ''}
                    onChange={(e) => {
                      const hId = e.target.value;
                      const musyrifObj = musyrifs.find(m => m.id === hId);
                      setFormState({ 
                        ...formState, 
                        halaqohId: hId,
                        musyrifPhone: musyrifObj?.phone || formState.musyrifPhone
                      });
                    }}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                  >
                    {musyrifs.map(m => (
                      <option key={m.id} value={m.id}>{m.halaqohName} ({m.name})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">No. WA Orang Tua (Wali):</label>
                  <input
                    type="text"
                    value={formState.parentPhone || ''}
                    onChange={(e) => setFormState({ ...formState, parentPhone: e.target.value })}
                    placeholder="Contoh: 6285711223344"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">No. WA Musyrif/ah:</label>
                  <input
                    type="text"
                    value={formState.musyrifPhone || ''}
                    onChange={(e) => setFormState({ ...formState, musyrifPhone: e.target.value })}
                    placeholder="Contoh: 6281234567804"
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl shadow-md"
                >
                  Simpan Santri
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
