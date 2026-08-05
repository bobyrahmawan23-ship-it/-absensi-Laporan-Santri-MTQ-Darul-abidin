import { Musyrif, Santri, StudentReport, AttendanceRecord, MusyrifAttendance, TeamTask, SharedNote, NotificationItem } from '../types';
import { INITIAL_MUSYRIFS, INITIAL_SANTRIS, INITIAL_REPORTS, INITIAL_TASKS, INITIAL_NOTES, INITIAL_NOTIFICATIONS } from '../data/initialData';

const STORAGE_KEYS = {
  MUSYRIFS: 'mtq_musyrifs_v1',
  SANTRIS: 'mtq_santris_v1',
  REPORTS: 'mtq_reports_v1',
  ATTENDANCES: 'mtq_attendances_v1',
  MUSYRIF_ATTENDANCES: 'mtq_musyrif_attendances_v1',
  TASKS: 'mtq_tasks_v1',
  NOTES: 'mtq_notes_v1',
  NOTIFICATIONS: 'mtq_notifications_v1',
  CLOUD_LAST_SYNC: 'mtq_cloud_last_sync_v1',
  THEME: 'mtq_theme_v1',
  DARK_MODE: 'mtq_dark_mode_v1'
};

export const loadStoredData = () => {
  const musyrifs: Musyrif[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.MUSYRIFS) || 'null') || INITIAL_MUSYRIFS;
  const santris: Santri[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.SANTRIS) || 'null') || INITIAL_SANTRIS;
  const reports: StudentReport[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.REPORTS) || 'null') || INITIAL_REPORTS;
  const attendances: AttendanceRecord[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.ATTENDANCES) || 'null') || generateInitialAttendances(santris);
  const musyrifAttendances: MusyrifAttendance[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.MUSYRIF_ATTENDANCES) || 'null') || [];
  const tasks: TeamTask[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.TASKS) || 'null') || INITIAL_TASKS;
  const notes: SharedNote[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTES) || 'null') || INITIAL_NOTES;
  const notifications: NotificationItem[] = JSON.parse(localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) || 'null') || INITIAL_NOTIFICATIONS;

  return { musyrifs, santris, reports, attendances, musyrifAttendances, tasks, notes, notifications };
};

export const saveData = (key: string, value: any) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    localStorage.setItem(STORAGE_KEYS.CLOUD_LAST_SYNC, new Date().toISOString());
  } catch (err) {
    console.error('Error saving data to localStorage', err);
  }
};

export const exportCloudBackupJSON = () => {
  const data = loadStoredData();
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `MTQ_Darul_Abidin_Backup_${new Date().toISOString().split('T')[0]}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
};

export const importCloudBackupJSON = (jsonString: string): boolean => {
  try {
    const data = JSON.parse(jsonString);
    if (data.musyrifs) localStorage.setItem(STORAGE_KEYS.MUSYRIFS, JSON.stringify(data.musyrifs));
    if (data.santris) localStorage.setItem(STORAGE_KEYS.SANTRIS, JSON.stringify(data.santris));
    if (data.reports) localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(data.reports));
    if (data.attendances) localStorage.setItem(STORAGE_KEYS.ATTENDANCES, JSON.stringify(data.attendances));
    if (data.musyrifAttendances) localStorage.setItem(STORAGE_KEYS.MUSYRIF_ATTENDANCES, JSON.stringify(data.musyrifAttendances));
    if (data.tasks) localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(data.tasks));
    if (data.notes) localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(data.notes));
    if (data.notifications) localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(data.notifications));
    return true;
  } catch (e) {
    console.error('Failed to import JSON', e);
    return false;
  }
};

function generateInitialAttendances(santris: Santri[]): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  const today = new Date();
  
  // Generate sample attendance records for past 30 days
  for (let i = 0; i < 30; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    
    // Skip Sundays
    if (d.getDay() === 0) continue;
    
    const dateStr = d.toISOString().split('T')[0];

    santris.forEach(s => {
      // Deterministic pseudo-random status
      const charCode = s.name.charCodeAt(0) + i;
      let status: AttendanceRecord['status'] = 'Hadir';
      if (charCode % 17 === 0) status = 'Izin';
      else if (charCode % 23 === 0) status = 'Sakit';
      else if (charCode % 37 === 0) status = 'Alpa';

      records.push({
        id: `att-${s.id}-${dateStr}`,
        date: dateStr,
        santriId: s.id,
        status: status,
        markedByMusyrifId: s.halaqohId
      });
    });
  }

  return records;
}

export { STORAGE_KEYS };
