import { Musyrif, Santri, StudentReport, AttendanceRecord, TeamTask, SharedNote, NotificationItem } from '../types';

export const INITIAL_MUSYRIFS: Musyrif[] = [
  { id: 'm-1', name: 'U. Razan', gender: 'L', halaqohName: 'Halaqoh U. Razan', phone: '6281234567801', pin: '1234' },
  { id: 'm-2', name: 'U. Alya', gender: 'P', halaqohName: 'Halaqoh U. Alya', phone: '6281234567802', pin: '1234' },
  { id: 'm-3', name: 'U. Sri', gender: 'P', halaqohName: 'Halaqoh U. Sri', phone: '6281234567803', pin: '1234' },
  { id: 'm-4', name: 'Syahda Nisa', gender: 'P', halaqohName: 'Pra Tahfidz 1', phone: '6281234567804', pin: '1234' },
  { id: 'm-5', name: 'U. Hendar', gender: 'L', halaqohName: 'Halaqoh U. Hendar', phone: '6281234567805', pin: '1234' },
  { id: 'm-6', name: 'U. Nakami', gender: 'L', halaqohName: 'Halaqoh U. Nakami', phone: '6281234567806', pin: '1234' },
  { id: 'm-7', name: 'U. Yani', gender: 'P', halaqohName: 'Halaqoh U. Yani', phone: '6281234567807', pin: '1234' },
  { id: 'm-8', name: 'U. Zenita', gender: 'P', halaqohName: 'Halaqoh U. Zenita', phone: '6281234567808', pin: '1234' },
  { id: 'm-9', name: 'U. Syawal', gender: 'L', halaqohName: 'Halaqoh U. Syawal', phone: '6281234567809', pin: '1234' },
];

export const INITIAL_SANTRIS: Santri[] = [
  // Syahda Nisa (Pra Tahfidz 1)
  { id: 's-101', name: 'Almeera Rafifah Sholehul Kandi ✨', nis: '202601001', halaqohId: 'm-4', gender: 'P', parentPhone: '6285711223344', musyrifPhone: '6281234567804', joinedDate: '2025-07-15' },
  { id: 's-102', name: 'Aisyah Humaira', nis: '202601002', halaqohId: 'm-4', gender: 'P', parentPhone: '6285711223345', musyrifPhone: '6281234567804', joinedDate: '2025-07-15' },
  { id: 's-103', name: 'Khadijah Zahra', nis: '202601003', halaqohId: 'm-4', gender: 'P', parentPhone: '6285711223346', musyrifPhone: '6281234567804', joinedDate: '2025-07-15' },

  // U. Razan
  { id: 's-201', name: 'Muhammad Al-Fatih', nis: '202602001', halaqohId: 'm-1', gender: 'L', parentPhone: '6281299887711', musyrifPhone: '6281234567801', joinedDate: '2025-07-15' },
  { id: 's-202', name: 'Zaid bin Tsabit', nis: '202602002', halaqohId: 'm-1', gender: 'L', parentPhone: '6281299887712', musyrifPhone: '6281234567801', joinedDate: '2025-07-15' },

  // U. Alya
  { id: 's-301', name: 'Fatimah Az-Zahra', nis: '202603001', halaqohId: 'm-2', gender: 'P', parentPhone: '6281388776622', musyrifPhone: '6281234567802', joinedDate: '2025-07-15' },
  { id: 's-302', name: 'Nayla Azzahra', nis: '202603002', halaqohId: 'm-2', gender: 'P', parentPhone: '6281388776623', musyrifPhone: '6281234567802', joinedDate: '2025-07-15' },

  // U. Sri
  { id: 's-401', name: 'Maryam An-Nisa', nis: '202604001', halaqohId: 'm-3', gender: 'P', parentPhone: '6281477665533', musyrifPhone: '6281234567803', joinedDate: '2025-07-15' },

  // U. Hendar
  { id: 's-501', name: 'Abdullah Azzam', nis: '202605001', halaqohId: 'm-5', gender: 'L', parentPhone: '6281566554422', musyrifPhone: '6281234567805', joinedDate: '2025-07-15' },

  // U. Nakami
  { id: 's-601', name: 'Umar bin Khattab', nis: '202606001', halaqohId: 'm-6', gender: 'L', parentPhone: '6281655443311', musyrifPhone: '6281234567806', joinedDate: '2025-07-15' },

  // U. Yani
  { id: 's-701', name: 'Safiyyah Nuha', nis: '202607001', halaqohId: 'm-7', gender: 'P', parentPhone: '6281744332200', musyrifPhone: '6281234567807', joinedDate: '2025-07-15' },

  // U. Zenita
  { id: 's-801', name: 'Hafsah Binti Umar', nis: '202608001', halaqohId: 'm-8', gender: 'P', parentPhone: '6281833221199', musyrifPhone: '6281234567808', joinedDate: '2025-07-15' },

  // U. Syawal
  { id: 's-901', name: 'Ali bin Abi Thalib', nis: '202609001', halaqohId: 'm-9', gender: 'L', parentPhone: '6281922110088', musyrifPhone: '6281234567809', joinedDate: '2025-07-15' },
];

export const INITIAL_REPORTS: StudentReport[] = [
  {
    id: 'rep-101',
    santriId: 's-101',
    monthYear: 'April 2026',
    dataTakenDate: '31/07/2026',
    halaqohName: 'Pra Tahfidz 1',
    musyrifName: 'Syahda Nisa',
    santriName: 'Almeera Rafifah Sholehul Kandi ✨',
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
    motivasiMusyrif: 'Masya Allah, pertahankan semangat dan tingkatkan fokus dalam belajarnya, ya. Semoga Allah SWT memberi ananda kemudahan dalam setiap urusan. Baarakallaahu fiik. 🤍',
    createdAt: '2026-04-30T10:00:00Z'
  }
];

export const INITIAL_TASKS: TeamTask[] = [
  { id: 't-1', title: 'Input Rekap Kehadiran Bulan April 2026', assignedToMusyrifId: 'm-4', dueDate: '2026-08-05', completed: false, priority: 'High', category: 'Absensi' },
  { id: 't-2', title: 'Penyusunan Laporan Capaian Santri Semester Genap', assignedToMusyrifId: 'm-1', dueDate: '2026-08-10', completed: false, priority: 'Medium', category: 'Laporan' },
  { id: 't-3', title: 'Rapat Koordinasi Musyrif/ah Bulanan', assignedToMusyrifId: 'm-5', dueDate: '2026-08-08', completed: true, priority: 'High', category: 'Rapat' }
];

export const INITIAL_NOTES: SharedNote[] = [
  { id: 'n-1', authorName: 'U. Hendar', content: 'Diharapkan seluruh Musyrif/ah menyelesaikan input presensi harian sebelum pukul 17.00 WIB setiap hari.', timestamp: '2026-08-01 08:30', category: 'Pengumuman' },
  { id: 'n-2', authorName: 'Syahda Nisa', content: 'Halaqoh Pra Tahfidz 1 sudah menyelesaikan setoran hafalan Juz 30 pekan ini.', timestamp: '2026-08-02 11:15', category: 'Catatan Halaqoh' }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  { id: 'notif-1', title: 'Peringatan Ketidakhadiran', message: 'Aisyah Humaira (Pra Tahfidz 1) dicatat Sakit hari ini.', timestamp: '2026-08-03 08:00', type: 'absence', read: false },
  { id: 'notif-2', title: 'Pengingat Tenggat Waktu', message: 'Tenggat input laporan capaian santri bulan berjalan sisa 2 hari lagi.', timestamp: '2026-08-03 09:30', type: 'deadline', read: false },
  { id: 'notif-3', title: 'Sinkronisasi Cloud Selesai', message: 'Data cadangan otomatis telah diperbarui di Cloud Database MTQ.', timestamp: '2026-08-03 12:00', type: 'sync', read: true }
];
