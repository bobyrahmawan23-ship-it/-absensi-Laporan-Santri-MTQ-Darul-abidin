export type AttendanceStatus = 'Hadir' | 'Izin' | 'Sakit' | 'Alpa';

export type AttendanceQualification = 'Sangat Baik' | 'Baik' | 'Kurang Baik';

export interface Musyrif {
  id: string;
  name: string;
  gender: 'L' | 'P';
  halaqohName: string;
  phone: string;
  pin: string;
}

export interface Santri {
  id: string;
  name: string;
  nis: string;
  halaqohId: string; // matches Musyrif id or name
  gender: 'L' | 'P';
  parentPhone: string;
  musyrifPhone: string;
  joinedDate: string;
}

export interface AttendanceRecord {
  id: string;
  date: string; // YYYY-MM-DD
  santriId: string;
  status: AttendanceStatus;
  note?: string;
  markedByMusyrifId: string;
}

export interface MusyrifAttendance {
  id: string;
  date: string; // YYYY-MM-DD
  musyrifId: string;
  status: AttendanceStatus;
  note?: string;
}

export interface StudentReport {
  id: string;
  santriId: string;
  monthYear: string; // e.g., "April 2026"
  dataTakenDate: string; // e.g., "31/07/2026"
  halaqohName: string;
  musyrifName: string;
  santriName: string;
  
  // 1️⃣ Program Perbaikan Bacaan
  bacaanProgram: 'Pra Tahsin' | 'Tahsin' | 'Al-Qur\'an';
  jilid: string; // e.g., "1 (satu)"
  halamanCapaian: string; // e.g., "Halaman 49"
  standardisasiBacaan: 'Proses' | 'Lulus' | 'Perbaikan';
  capaianKhotmah: string; // e.g., "QS. Al Alaq:1-12"

  // 2️⃣ Tahfidz
  totalHafalan: string; // e.g., "10 halaman (Juz 30)"
  hafalanTerakhir: string; // e.g., "QS.Asy-Syams :14"

  // 3️⃣ Program Itqon Hafalan
  totalMurojaahBulan: string; // e.g., "-" or "5 Juz"
  ujianHafalan: string; // e.g., "-" or "95 (Sangat Baik)"
  tasmi: string; // e.g., "-" or "1 Juz Sekali Duduk"

  // 4️⃣ Motivasi / Saran
  motivasiMusyrif: string;

  createdAt: string;
}

export interface TeamTask {
  id: string;
  title: string;
  assignedToMusyrifId: string;
  dueDate: string;
  completed: boolean;
  priority: 'High' | 'Medium' | 'Low';
  category: 'Absensi' | 'Laporan' | 'Kegiatan' | 'Rapat';
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type: 'absence' | 'deadline' | 'sync' | 'system';
  read: boolean;
}

export interface SharedNote {
  id: string;
  authorName: string;
  content: string;
  timestamp: string;
  category: 'Pengumuman' | 'Catatan Halaqoh' | 'Evaluasi';
}

export type ThemeVariant = 'emerald' | 'indigo' | 'amber' | 'teal';

export interface UserSession {
  isAuthenticated: boolean;
  role: 'admin' | 'musyrif';
  activeMusyrifId?: string;
  musyrifName?: string;
  use2FA?: boolean;
}
