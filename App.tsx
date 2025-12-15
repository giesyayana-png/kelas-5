/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useEffect, useMemo } from 'react';
import { AppState, Siswa } from './types';
import { BookOpen, Trophy, User, LogOut, School, GraduationCap, Award } from 'lucide-react';

// --- DATA SIMULASI (MOCK DATA) ---
const DATA_SISWA_RAW: Omit<Siswa, 'rataRata' | 'ranking'>[] = [
  { noAbsen: '1', nisn: '3124567890', nama: 'Aditya Pratama', kelas: '5', nilai: [{ nama: 'Matematika', nilai: 85, kkm: 70 }, { nama: 'B. Indonesia', nilai: 90, kkm: 75 }, { nama: 'IPA', nilai: 88, kkm: 70 }, { nama: 'IPS', nilai: 82, kkm: 75 }, { nama: 'PKn', nilai: 86, kkm: 75 }] },
  { noAbsen: '2', nisn: '3124567891', nama: 'Budi Santoso', kelas: '5', nilai: [{ nama: 'Matematika', nilai: 78, kkm: 70 }, { nama: 'B. Indonesia', nilai: 80, kkm: 75 }, { nama: 'IPA', nilai: 75, kkm: 70 }, { nama: 'IPS', nilai: 80, kkm: 75 }, { nama: 'PKn', nilai: 82, kkm: 75 }] },
  { noAbsen: '3', nisn: '3124567892', nama: 'Citra Dewi', kelas: '5', nilai: [{ nama: 'Matematika', nilai: 95, kkm: 70 }, { nama: 'B. Indonesia', nilai: 92, kkm: 75 }, { nama: 'IPA', nilai: 94, kkm: 70 }, { nama: 'IPS', nilai: 88, kkm: 75 }, { nama: 'PKn', nilai: 90, kkm: 75 }] },
  { noAbsen: '4', nisn: '3124567893', nama: 'Dimas Anggara', kelas: '5', nilai: [{ nama: 'Matematika', nilai: 65, kkm: 70 }, { nama: 'B. Indonesia', nilai: 78, kkm: 75 }, { nama: 'IPA', nilai: 70, kkm: 70 }, { nama: 'IPS', nilai: 75, kkm: 75 }, { nama: 'PKn', nilai: 75, kkm: 75 }] },
  { noAbsen: '5', nisn: '3124567894', nama: 'Eka Putri', kelas: '5', nilai: [{ nama: 'Matematika', nilai: 88, kkm: 70 }, { nama: 'B. Indonesia', nilai: 85, kkm: 75 }, { nama: 'IPA', nilai: 82, kkm: 70 }, { nama: 'IPS', nilai: 84, kkm: 75 }, { nama: 'PKn', nilai: 88, kkm: 75 }] },
  { noAbsen: '6', nisn: '3124567895', nama: 'Fajar Nugraha', kelas: '5', nilai: [{ nama: 'Matematika', nilai: 90, kkm: 70 }, { nama: 'B. Indonesia', nilai: 88, kkm: 75 }, { nama: 'IPA', nilai: 92, kkm: 70 }, { nama: 'IPS', nilai: 85, kkm: 75 }, { nama: 'PKn', nilai: 89, kkm: 75 }] },
  { noAbsen: '7', nisn: '3124567896', nama: 'Gita Pertiwi', kelas: '5', nilai: [{ nama: 'Matematika', nilai: 82, kkm: 70 }, { nama: 'B. Indonesia', nilai: 95, kkm: 75 }, { nama: 'IPA', nilai: 85, kkm: 70 }, { nama: 'IPS', nilai: 90, kkm: 75 }, { nama: 'PKn', nilai: 92, kkm: 75 }] },
  { noAbsen: '8', nisn: '3124567897', nama: 'Hendi Kurniawan', kelas: '5', nilai: [{ nama: 'Matematika', nilai: 70, kkm: 70 }, { nama: 'B. Indonesia', nilai: 72, kkm: 75 }, { nama: 'IPA', nilai: 68, kkm: 70 }, { nama: 'IPS', nilai: 75, kkm: 75 }, { nama: 'PKn', nilai: 78, kkm: 75 }] },
  { noAbsen: '9', nisn: '3124567898', nama: 'Indah Sari', kelas: '5', nilai: [{ nama: 'Matematika', nilai: 98, kkm: 70 }, { nama: 'B. Indonesia', nilai: 96, kkm: 75 }, { nama: 'IPA', nilai: 95, kkm: 70 }, { nama: 'IPS', nilai: 92, kkm: 75 }, { nama: 'PKn', nilai: 94, kkm: 75 }] },
  { noAbsen: '10', nisn: '3124567899', nama: 'Joko Susilo', kelas: '5', nilai: [{ nama: 'Matematika', nilai: 75, kkm: 70 }, { nama: 'B. Indonesia', nilai: 80, kkm: 75 }, { nama: 'IPA', nilai: 78, kkm: 70 }, { nama: 'IPS', nilai: 76, kkm: 75 }, { nama: 'PKn', nilai: 80, kkm: 75 }] },
];

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LOGIN);
  const [inputAbsen, setInputAbsen] = useState('');
  const [currentUser, setCurrentUser] = useState<Siswa | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Hitung Ranking dan Rata-rata saat aplikasi dimuat
  const processedData: Siswa[] = useMemo(() => {
    const dataWithAvg = DATA_SISWA_RAW.map(siswa => {
      const totalNilai = siswa.nilai.reduce((sum, item) => sum + item.nilai, 0);
      const rataRata = totalNilai / siswa.nilai.length;
      return { ...siswa, rataRata };
    });

    // Sort berdasarkan rata-rata tertinggi ke terendah
    const sortedData = [...dataWithAvg].sort((a, b) => b.rataRata - a.rataRata);

    // Assign ranking
    return sortedData.map((siswa, index) => ({
      ...siswa,
      ranking: index + 1
    }));
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputAbsen.trim()) {
      setErrorMsg('Mohon masukkan nomor absen.');
      return;
    }

    const siswa = processedData.find(s => s.noAbsen === inputAbsen.trim());
    
    if (siswa) {
      setCurrentUser(siswa);
      setAppState(AppState.DASHBOARD);
      setErrorMsg('');
      setInputAbsen('');
    } else {
      setErrorMsg('Nomor absen tidak ditemukan.');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setAppState(AppState.LOGIN);
  };

  // --- KOMPONEN LOGIN ---
  if (appState === AppState.LOGIN) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="flex flex-col items-center mb-8">
            <div className="bg-blue-100 p-4 rounded-full mb-4">
              <School className="w-12 h-12 text-blue-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800 text-center">SDN Randugunting Bergas</h1>
            <p className="text-gray-500 text-sm mt-1">Portal Nilai Sumatif Akhir Semester 1</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="absen" className="block text-sm font-medium text-gray-700 mb-2">
                Nomor Absen
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="number"
                  id="absen"
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="Contoh: 1, 2, 3..."
                  value={inputAbsen}
                  onChange={(e) => setInputAbsen(e.target.value)}
                />
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-100 border border-red-200 text-red-700 rounded-lg text-sm text-center">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all hover:scale-[1.02]"
            >
              Lihat Nilai
            </button>
          </form>
          
          <div className="mt-6 text-center text-xs text-gray-400">
            &copy; {new Date().getFullYear()} SDN Randugunting Bergas. Kelas 5.
          </div>
        </div>
      </div>
    );
  }

  // --- KOMPONEN DASHBOARD ---
  if (appState === AppState.DASHBOARD && currentUser) {
    return (
      <div className="min-h-screen bg-slate-50 font-sans">
        {/* Header */}
        <header className="bg-blue-600 text-white shadow-lg sticky top-0 z-10">
          <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <BookOpen className="w-6 h-6" />
              <span className="font-bold text-lg hidden sm:block">Raport Digital</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold">{currentUser.nama}</p>
                <p className="text-xs text-blue-100">Kelas {currentUser.kelas} | No. {currentUser.noAbsen}</p>
              </div>
              <button 
                onClick={handleLogout}
                className="bg-blue-700 hover:bg-blue-800 p-2 rounded-lg transition-colors flex items-center gap-2 text-sm"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Keluar</span>
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8 space-y-6">
          
          {/* Kartu Profil Siswa */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col sm:flex-row gap-6 items-center">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center border-4 border-white shadow-md">
              <User className="w-10 h-10 text-blue-600" />
            </div>
            <div className="flex-1 text-center sm:text-left space-y-2 w-full">
              <h2 className="text-2xl font-bold text-slate-800">{currentUser.nama}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider">NISN</p>
                  <p className="font-mono text-slate-800 text-lg">{currentUser.nisn}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider">No Absen</p>
                  <p className="font-mono text-slate-800 text-lg">{currentUser.noAbsen}</p>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider">Kelas</p>
                  <p className="font-mono text-slate-800 text-lg">{currentUser.kelas}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Kartu Ringkasan Nilai & Ranking */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
              <div className="flex items-start justify-between relative z-10">
                <div>
                  <p className="text-indigo-100 font-medium mb-1">Peringkat Kelas</p>
                  <h3 className="text-4xl font-bold">Ranking {currentUser.ranking}</h3>
                  <p className="text-sm text-indigo-200 mt-2">Dari {processedData.length} Siswa</p>
                </div>
                <div className="bg-white/20 p-3 rounded-xl">
                  <Trophy className="w-8 h-8 text-yellow-300" />
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
              <div className="flex items-start justify-between relative z-10">
                <div>
                  <p className="text-emerald-100 font-medium mb-1">Nilai Akhir Rata-Rata</p>
                  <h3 className="text-4xl font-bold">{currentUser.rataRata?.toFixed(1)}</h3>
                  <p className="text-sm text-emerald-200 mt-2">Hasil Sumatif Akhir Semester 1</p>
                </div>
                <div className="bg-white/20 p-3 rounded-xl">
                  <Award className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Tabel Detail Nilai */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-blue-500" />
                Detail Nilai Mata Pelajaran
              </h3>
              <span className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full font-medium">Semester 1</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Mata Pelajaran</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-center">KKM</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-center">Nilai</th>
                    <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentUser.nilai.map((mapel, index) => (
                    <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-slate-800">{mapel.nama}</td>
                      <td className="px-6 py-4 text-sm text-slate-500 text-center">{mapel.kkm}</td>
                      <td className="px-6 py-4 text-sm font-bold text-slate-800 text-center">{mapel.nilai}</td>
                      <td className="px-6 py-4 text-center">
                        {mapel.nilai >= mapel.kkm ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                            Tuntas
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            Belum Tuntas
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-slate-50 p-4 text-center">
              <p className="text-xs text-slate-500">Nilai ini adalah hasil murni Sumatif Akhir Semester 1 Tahun Ajaran 2024/2025.</p>
            </div>
          </div>

        </main>
      </div>
    );
  }

  return null;
};

export default App;