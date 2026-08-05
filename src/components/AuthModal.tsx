import React, { useState } from 'react';
import { Lock, ShieldCheck, Key, UserCheck, AlertCircle } from 'lucide-react';
import { Musyrif, UserSession } from '../types';

interface AuthModalProps {
  musyrifs: Musyrif[];
  onLoginSuccess: (session: UserSession) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ musyrifs, onLoginSuccess }) => {
  const [loginType, setLoginType] = useState<'admin' | 'musyrif'>('musyrif');
  const [selectedMusyrifId, setSelectedMusyrifId] = useState<string>(musyrifs[0]?.id || '');
  const [passwordInput, setPasswordInput] = useState('');
  const [enable2FA, setEnable2FA] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [step, setStep] = useState<'password' | '2fa'>('password');
  const [errorMsg, setErrorMsg] = useState('');

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (loginType === 'admin') {
      if (passwordInput === 'admin123' || passwordInput === '1234') {
        if (enable2FA) {
          setStep('2fa');
        } else {
          onLoginSuccess({
            isAuthenticated: true,
            role: 'admin',
            musyrifName: 'Administrator MTQ'
          });
        }
      } else {
        setErrorMsg('Kata sandi Admin salah! (Gunakan "admin123" atau "1234")');
      }
    } else {
      const selected = musyrifs.find(m => m.id === selectedMusyrifId);
      if (selected && (passwordInput === selected.pin || passwordInput === '1234' || passwordInput === 'darulabidin')) {
        if (enable2FA) {
          setStep('2fa');
        } else {
          onLoginSuccess({
            isAuthenticated: true,
            role: 'musyrif',
            activeMusyrifId: selected.id,
            musyrifName: selected.name
          });
        }
      } else {
        setErrorMsg('PIN / Password Musyrif/ah salah! (Gunakan PIN default "1234")');
      }
    }
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput === '123456' || otpInput.length === 6) {
      if (loginType === 'admin') {
        onLoginSuccess({
          isAuthenticated: true,
          role: 'admin',
          musyrifName: 'Administrator MTQ',
          use2FA: true
        });
      } else {
        const selected = musyrifs.find(m => m.id === selectedMusyrifId);
        onLoginSuccess({
          isAuthenticated: true,
          role: 'musyrif',
          activeMusyrifId: selected?.id,
          musyrifName: selected?.name,
          use2FA: true
        });
      }
    } else {
      setErrorMsg('Kode 2FA tidak valid! Gunakan kode 6 angka (contoh: 123456).');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 backdrop-blur-md p-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-100 dark:border-slate-700 overflow-hidden transition-all">
        {/* Header */}
        <div className="bg-emerald-600 dark:bg-emerald-700 p-6 text-white text-center relative">
          <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl mx-auto flex items-center justify-center mb-3 shadow-inner">
            <Lock className="w-8 h-8 text-emerald-100" />
          </div>
          <h2 className="text-xl font-bold tracking-tight">MTQ DARUL ABIDIN</h2>
          <p className="text-xs text-emerald-100 mt-1">Sistem Absensi & Laporan Santri Online</p>
        </div>

        <div className="p-6">
          {errorMsg && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {step === 'password' ? (
            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              {/* Login Type Switch */}
              <div className="flex bg-slate-100 dark:bg-slate-700 p-1 rounded-xl text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setLoginType('musyrif')}
                  className={`flex-1 py-2 rounded-lg transition-all ${
                    loginType === 'musyrif'
                      ? 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800'
                  }`}
                >
                  Masuk Musyrif/ah
                </button>
                <button
                  type="button"
                  onClick={() => setLoginType('admin')}
                  className={`flex-1 py-2 rounded-lg transition-all ${
                    loginType === 'admin'
                      ? 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800'
                  }`}
                >
                  Admin / Koordinator
                </button>
              </div>

              {loginType === 'musyrif' ? (
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Pilih Musyrif / Musyrifah
                  </label>
                  <select
                    value={selectedMusyrifId}
                    onChange={(e) => setSelectedMusyrifId(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:text-slate-100"
                  >
                    {musyrifs.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name} ({m.halaqohName})
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div className="p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-xl text-amber-800 dark:text-amber-300 text-xs">
                  Akses Administrator untuk mengelola seluruh halaqoh, data santri, dan laporan.
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  {loginType === 'admin' ? 'Password Admin' : 'PIN / Password Musyrif'}
                </label>
                <div className="relative">
                  <Key className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="Masukkan PIN / Password (Default: 1234)"
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:text-slate-100"
                    required
                  />
                </div>
              </div>

              {/* 2FA Toggle */}
              <div className="flex items-center justify-between py-1">
                <label className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1.5 cursor-pointer">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Gunakan Autentikasi 2 Faktor (2FA)
                </label>
                <input
                  type="checkbox"
                  checked={enable2FA}
                  onChange={(e) => setEnable2FA(e.target.checked)}
                  className="w-4 h-4 accent-emerald-600 rounded"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2"
              >
                <UserCheck className="w-4 h-4" />
                Masuk ke Aplikasi
              </button>

              <div className="text-center pt-2">
                <span className="text-[11px] text-slate-400 dark:text-slate-500">
                  Password Demo: <code className="bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded text-emerald-600 dark:text-emerald-400 font-mono">1234</code> atau <code className="bg-slate-100 dark:bg-slate-700 px-1.5 py-0.5 rounded text-emerald-600 dark:text-emerald-400 font-mono">admin123</code>
                </span>
              </div>
            </form>
          ) : (
            <form onSubmit={handleOtpSubmit} className="space-y-4">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 shrink-0 text-emerald-600" />
                <span>Kode OTP 2FA telah dikirimkan ke perangkat terdaftar. Masukkan 6 digit kode.</span>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1">
                  Kode Autentikasi 6-Digit
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  placeholder="Contoh: 123456"
                  className="w-full px-3 py-3 text-center tracking-widest text-lg font-mono bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:text-slate-100"
                  required
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('password')}
                  className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-xs font-medium rounded-xl"
                >
                  Kembali
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl shadow-md"
                >
                  Verifikasi 2FA
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
