import React, { useState } from 'react';
import { 
  Users2, 
  CheckSquare, 
  Plus, 
  MessageSquare, 
  Clock, 
  FileText, 
  Download, 
  Sparkles, 
  AlertCircle,
  Calendar,
  Send
} from 'lucide-react';
import { TeamTask, SharedNote, Musyrif } from '../types';
import { exportToExcel } from '../utils/export';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

interface TeamCollaborationProps {
  tasks: TeamTask[];
  notes: SharedNote[];
  musyrifs: Musyrif[];
  onAddTask: (newTask: TeamTask) => void;
  onToggleTaskComplete: (taskId: string) => void;
  onAddNote: (newNote: SharedNote) => void;
}

export const TeamCollaboration: React.FC<TeamCollaborationProps> = ({
  tasks,
  notes,
  musyrifs,
  onAddTask,
  onToggleTaskComplete,
  onAddNote
}) => {
  const [taskTitle, setTaskTitle] = useState('');
  const [taskMusyrifId, setTaskMusyrifId] = useState(musyrifs[0]?.id || '');
  const [taskDueDate, setTaskDueDate] = useState(new Date().toISOString().split('T')[0]);
  const [taskPriority, setTaskPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');

  const [noteContent, setNoteContent] = useState('');
  const [noteCategory, setNoteCategory] = useState<'Pengumuman' | 'Catatan Halaqoh' | 'Evaluasi'>('Catatan Halaqoh');

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle) return;

    const newTask: TeamTask = {
      id: `task-${Date.now()}`,
      title: taskTitle,
      assignedToMusyrifId: taskMusyrifId,
      dueDate: taskDueDate,
      completed: false,
      priority: taskPriority,
      category: 'Absensi'
    };

    onAddTask(newTask);
    setTaskTitle('');
  };

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteContent) return;

    const newNote: SharedNote = {
      id: `note-${Date.now()}`,
      authorName: musyrifs.find(m => m.id === taskMusyrifId)?.name || 'Musyrif MTQ',
      content: noteContent,
      timestamp: new Date().toLocaleString('id-ID'),
      category: noteCategory
    };

    onAddNote(newNote);
    setNoteContent('');
  };

  // Export Weekly Progress Report PDF
  const exportWeeklyProgressPDF = () => {
    const doc = new jsPDF();
    doc.setFillColor(16, 185, 129);
    doc.rect(0, 0, 210, 24, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text('LAPORAN PROGRES MINGGUAN MUSYRIF MTQ DARUL ABIDIN', 105, 12, { align: 'center' });
    doc.setFontSize(10);
    doc.text(`Tanggal Cetak: ${new Date().toLocaleDateString('id-ID')}`, 105, 18, { align: 'center' });

    const taskRows = tasks.map((t, idx) => {
      const musyrif = musyrifs.find(m => m.id === t.assignedToMusyrifId)?.name || '-';
      return [idx + 1, t.title, musyrif, t.dueDate, t.priority, t.completed ? 'Selesai' : 'Belum Selesai'];
    });

    (doc as any).autoTable({
      startY: 30,
      head: [['No', 'Tugas / Proyek', 'Musyrif Penanggung Jawab', 'Tenggat Waktu', 'Prioritas', 'Status']],
      body: taskRows,
      theme: 'grid',
      headStyles: { fillColor: [16, 185, 129] }
    });

    doc.save(`Laporan_Progres_Mingguan_MTQ_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  // Export Weekly Progress CSV / Excel
  const exportWeeklyProgressCSV = () => {
    const data = tasks.map((t, idx) => {
      const musyrif = musyrifs.find(m => m.id === t.assignedToMusyrifId)?.name || '-';
      return {
        'No': idx + 1,
        'Tugas Proyek': t.title,
        'Penanggung Jawab': musyrif,
        'Tenggat Waktu': t.dueDate,
        'Prioritas': t.priority,
        'Status': t.completed ? 'Selesai' : 'Belum'
      };
    });
    exportToExcel(data, `Progres_Mingguan_MTQ_${new Date().toISOString().split('T')[0]}`);
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-xl">
              <Users2 className="w-5 h-5" />
            </span>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Kolaborasi Tim Musyrif/ah & Laporan Progres Mingguan
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Kelola tugas halaqoh, pengingat tenggat waktu otomatis, dan ekspor laporan mingguan (PDF / CSV).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={exportWeeklyProgressPDF}
            className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-sm transition-all"
          >
            <FileText className="w-4 h-4" />
            <span>PDF Progres Mingguan</span>
          </button>
          <button
            onClick={exportWeeklyProgressCSV}
            className="flex items-center gap-1.5 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-xl shadow-sm transition-all"
          >
            <Download className="w-4 h-4" />
            <span>CSV / Excel</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Col: Task Manager (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-emerald-600" />
              <span>Daftar Tugas & Tenggat Waktu Musyrif</span>
            </h3>

            {/* Form Add Task */}
            <form onSubmit={handleCreateTask} className="p-3 bg-slate-50 dark:bg-slate-700/40 rounded-xl space-y-3">
              <div>
                <input
                  type="text"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="Judul tugas / agenda kegiatan halaqoh..."
                  className="w-full px-3 py-2 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <select
                  value={taskMusyrifId}
                  onChange={(e) => setTaskMusyrifId(e.target.value)}
                  className="px-2.5 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-xs"
                >
                  {musyrifs.map(m => (
                    <option key={m.id} value={m.id}>{m.name}</option>
                  ))}
                </select>

                <input
                  type="date"
                  value={taskDueDate}
                  onChange={(e) => setTaskDueDate(e.target.value)}
                  className="px-2.5 py-1.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-xs"
                />

                <button
                  type="submit"
                  className="py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-sm flex items-center justify-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Tugas</span>
                </button>
              </div>
            </form>

            {/* Task List */}
            <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
              {tasks.map((t) => {
                const assignedMusyrif = musyrifs.find(m => m.id === t.assignedToMusyrifId);

                return (
                  <div
                    key={t.id}
                    className={`p-3 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                      t.completed
                        ? 'bg-slate-50 dark:bg-slate-700/20 border-slate-200 dark:border-slate-700 opacity-60'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-sm'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={t.completed}
                        onChange={() => onToggleTaskComplete(t.id)}
                        className="mt-1 w-4 h-4 accent-emerald-600 rounded cursor-pointer"
                      />
                      <div>
                        <div className={`text-xs font-bold ${t.completed ? 'line-through text-slate-400' : 'text-slate-900 dark:text-slate-100'}`}>
                          {t.title}
                        </div>
                        <div className="text-[11px] text-slate-400 flex items-center gap-2 mt-0.5">
                          <span>PJ: {assignedMusyrif?.name}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-red-500" />
                            Tenggat: {t.dueDate}
                          </span>
                        </div>
                      </div>
                    </div>

                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      t.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {t.priority}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Col: Shared Bulletin Notes (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>Papan Catatan & Diskusi Musyrif</span>
            </h3>

            <form onSubmit={handleCreateNote} className="space-y-2">
              <textarea
                rows={2}
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                placeholder="Tuliskan pengumuman atau catatan rapat halaqoh..."
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 text-slate-800 dark:text-slate-100"
              />
              <div className="flex justify-between items-center">
                <select
                  value={noteCategory}
                  onChange={(e) => setNoteCategory(e.target.value as any)}
                  className="px-2.5 py-1 bg-slate-100 dark:bg-slate-700 text-xs rounded-lg border-0"
                >
                  <option value="Catatan Halaqoh">Catatan Halaqoh</option>
                  <option value="Pengumuman">Pengumuman</option>
                  <option value="Evaluasi">Evaluasi</option>
                </select>

                <button
                  type="submit"
                  className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-sm flex items-center gap-1"
                >
                  <Send className="w-3 h-3" />
                  <span>Kirim</span>
                </button>
              </div>
            </form>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {notes.map((n) => (
                <div key={n.id} className="p-3 bg-slate-50 dark:bg-slate-700/40 rounded-xl border border-slate-100 dark:border-slate-700 text-xs space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-emerald-600">{n.authorName}</span>
                    <span className="text-slate-400">{n.timestamp}</span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-200 leading-relaxed">{n.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
