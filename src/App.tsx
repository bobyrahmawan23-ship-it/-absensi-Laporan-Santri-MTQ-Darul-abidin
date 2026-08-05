import React, { useState, useEffect } from 'react';
import { 
  Musyrif, 
  Santri, 
  StudentReport, 
  AttendanceRecord, 
  MusyrifAttendance, 
  TeamTask, 
  SharedNote, 
  NotificationItem, 
  ThemeVariant, 
  UserSession 
} from './types';
import { loadStoredData, saveData, STORAGE_KEYS } from './utils/storage';
import { AuthModal } from './components/AuthModal';
import { Navbar } from './components/Navbar';
import { Sidebar, NavTab } from './components/Sidebar';
import { DashboardAnalytics } from './components/DashboardAnalytics';
import { AttendanceManager } from './components/AttendanceManager';
import { RecapTable } from './components/RecapTable';
import { ReportCardManager } from './components/ReportCardManager';
import { SantriManagement } from './components/SantriManagement';
import { TeamCollaboration } from './components/TeamCollaboration';
import { CloudSyncSettings } from './components/CloudSyncSettings';

export default function App() {
  // Load initial data from localStorage or seeds
  const [data, setData] = useState(() => loadStoredData());
  const [session, setSession] = useState<UserSession>({
    isAuthenticated: false,
    role: 'musyrif',
    musyrifName: ''
  });

  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [activeHalaqohId, setActiveHalaqohId] = useState<string>('ALL');
  const [currentTheme, setCurrentTheme] = useState<ThemeVariant>('emerald');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem(STORAGE_KEYS.DARK_MODE) === 'true';
  });
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isCloudSynced, setIsCloudSynced] = useState(true);

  // Sync dark mode class to <html>
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem(STORAGE_KEYS.DARK_MODE, 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem(STORAGE_KEYS.DARK_MODE, 'false');
    }
  }, [isDarkMode]);

  // Reload state helper
  const handleReloadData = () => {
    setData(loadStoredData());
  };

  // Handlers for updating state & saving
  const handleSaveAttendances = (
    newRecords: AttendanceRecord[], 
    newMusyrifRecord?: MusyrifAttendance
  ) => {
    // Merge new records with existing
    const existingMap = new Map(data.attendances.map(a => [a.id, a]));
    newRecords.forEach(r => existingMap.set(r.id, r));
    const updatedAttendances = Array.from(existingMap.values());

    let updatedMusyrifAttendances = [...data.musyrifAttendances];
    if (newMusyrifRecord) {
      const idx = updatedMusyrifAttendances.findIndex(m => m.id === newMusyrifRecord.id);
      if (idx >= 0) updatedMusyrifAttendances[idx] = newMusyrifRecord;
      else updatedMusyrifAttendances.push(newMusyrifRecord);
    }

    // Check if any santri was marked Sakit / Izin / Alpa to trigger automated notification
    const newAbsences = newRecords.filter(r => r.status !== 'Hadir');
    let updatedNotifications = [...data.notifications];

    if (newAbsences.length > 0) {
      const sample = newAbsences[0];
      const santriObj = data.santris.find(s => s.id === sample.santriId);
      const newNotif: NotificationItem = {
        id: `notif-${Date.now()}`,
        title: 'Peringatan Ketidakhadiran Santri',
        message: `${santriObj?.name || 'Santri'} dicatat ${sample.status} pada tanggal ${sample.date}.`,
        timestamp: new Date().toLocaleString('id-ID'),
        type: 'absence',
        read: false
      };
      updatedNotifications = [newNotif, ...updatedNotifications];
      saveData(STORAGE_KEYS.NOTIFICATIONS, updatedNotifications);
    }

    setData(prev => ({
      ...prev,
      attendances: updatedAttendances,
      musyrifAttendances: updatedMusyrifAttendances,
      notifications: updatedNotifications
    }));

    saveData(STORAGE_KEYS.ATTENDANCES, updatedAttendances);
    saveData(STORAGE_KEYS.MUSYRIF_ATTENDANCES, updatedMusyrifAttendances);
  };

  const handleSaveReport = (report: StudentReport) => {
    const idx = data.reports.findIndex(r => r.id === report.id);
    let updated: StudentReport[];
    if (idx >= 0) {
      updated = [...data.reports];
      updated[idx] = report;
    } else {
      updated = [report, ...data.reports];
    }

    setData(prev => ({ ...prev, reports: updated }));
    saveData(STORAGE_KEYS.REPORTS, updated);
  };

  const handleDeleteReport = (id: string) => {
    const updated = data.reports.filter(r => r.id !== id);
    setData(prev => ({ ...prev, reports: updated }));
    saveData(STORAGE_KEYS.REPORTS, updated);
  };

  const handleAddSantri = (newSantri: Santri) => {
    const updated = [...data.santris, newSantri];
    setData(prev => ({ ...prev, santris: updated }));
    saveData(STORAGE_KEYS.SANTRIS, updated);
  };

  const handleUpdateSantri = (updatedSantri: Santri) => {
    const updated = data.santris.map(s => s.id === updatedSantri.id ? updatedSantri : s);
    setData(prev => ({ ...prev, santris: updated }));
    saveData(STORAGE_KEYS.SANTRIS, updated);
  };

  const handleDeleteSantri = (id: string) => {
    const updated = data.santris.filter(s => s.id !== id);
    setData(prev => ({ ...prev, santris: updated }));
    saveData(STORAGE_KEYS.SANTRIS, updated);
  };

  const handleAddTask = (newTask: TeamTask) => {
    const updated = [newTask, ...data.tasks];
    setData(prev => ({ ...prev, tasks: updated }));
    saveData(STORAGE_KEYS.TASKS, updated);
  };

  const handleToggleTask = (taskId: string) => {
    const updated = data.tasks.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t);
    setData(prev => ({ ...prev, tasks: updated }));
    saveData(STORAGE_KEYS.TASKS, updated);
  };

  const handleAddNote = (newNote: SharedNote) => {
    const updated = [newNote, ...data.notes];
    setData(prev => ({ ...prev, notes: updated }));
    saveData(STORAGE_KEYS.NOTES, updated);
  };

  const handleMarkNotificationRead = (id: string) => {
    const updated = data.notifications.map(n => n.id === id ? { ...n, read: true } : n);
    setData(prev => ({ ...prev, notifications: updated }));
    saveData(STORAGE_KEYS.NOTIFICATIONS, updated);
  };

  const handleTriggerSync = () => {
    setIsCloudSynced(false);
    setTimeout(() => setIsCloudSynced(true), 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 font-sans transition-colors selection:bg-emerald-500 selection:text-white">
      
      {/* Password Auth Modal if not authenticated */}
      {!session.isAuthenticated && (
        <AuthModal
          musyrifs={data.musyrifs}
          onLoginSuccess={(newSession) => {
            setSession(newSession);
            if (newSession.activeMusyrifId) {
              setActiveHalaqohId(newSession.activeMusyrifId);
            }
          }}
        />
      )}

      {/* Top Navbar */}
      <Navbar
        session={session}
        musyrifs={data.musyrifs}
        activeHalaqohId={activeHalaqohId}
        onHalaqohChange={(id) => setActiveHalaqohId(id)}
        notifications={data.notifications}
        onMarkNotificationRead={handleMarkNotificationRead}
        currentTheme={currentTheme}
        onThemeChange={(th) => setCurrentTheme(th)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
        onLogout={() => setSession({ isAuthenticated: false, role: 'musyrif' })}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen(true)}
        isCloudSynced={isCloudSynced}
        onTriggerSync={handleTriggerSync}
      />

      {/* Main Full-Width App Body */}
      <div className="max-w-7xl mx-auto flex min-h-[calc(100vh-4rem)]">
        
        {/* Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={(tab) => setActiveTab(tab)}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
          totalSantri={data.santris.length}
        />

        {/* Dynamic Page Workspace View */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {activeTab === 'dashboard' && (
            <DashboardAnalytics
              santris={data.santris}
              musyrifs={data.musyrifs}
              attendances={data.attendances}
              reports={data.reports}
              onNavigateToTab={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'attendance' && (
            <AttendanceManager
              santris={data.santris}
              musyrifs={data.musyrifs}
              activeHalaqohId={activeHalaqohId}
              attendances={data.attendances}
              musyrifAttendances={data.musyrifAttendances}
              onSaveAttendances={handleSaveAttendances}
              activeMusyrifId={session.activeMusyrifId}
            />
          )}

          {activeTab === 'recap' && (
            <RecapTable
              santris={data.santris}
              musyrifs={data.musyrifs}
              attendances={data.attendances}
              activeHalaqohId={activeHalaqohId}
            />
          )}

          {activeTab === 'report' && (
            <ReportCardManager
              reports={data.reports}
              santris={data.santris}
              musyrifs={data.musyrifs}
              onSaveReport={handleSaveReport}
              onDeleteReport={handleDeleteReport}
              activeHalaqohId={activeHalaqohId}
            />
          )}

          {activeTab === 'santri' && (
            <SantriManagement
              santris={data.santris}
              musyrifs={data.musyrifs}
              onAddSantri={handleAddSantri}
              onUpdateSantri={handleUpdateSantri}
              onDeleteSantri={handleDeleteSantri}
              activeHalaqohId={activeHalaqohId}
            />
          )}

          {activeTab === 'team' && (
            <TeamCollaboration
              tasks={data.tasks}
              notes={data.notes}
              musyrifs={data.musyrifs}
              onAddTask={handleAddTask}
              onToggleTaskComplete={handleToggleTask}
              onAddNote={handleAddNote}
            />
          )}

          {activeTab === 'sync' && (
            <CloudSyncSettings
              session={session}
              currentTheme={currentTheme}
              onThemeChange={(th) => setCurrentTheme(th)}
              isDarkMode={isDarkMode}
              onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
              isCloudSynced={isCloudSynced}
              onTriggerSync={handleTriggerSync}
              onReloadData={handleReloadData}
            />
          )}
        </main>

      </div>
    </div>
  );
}
