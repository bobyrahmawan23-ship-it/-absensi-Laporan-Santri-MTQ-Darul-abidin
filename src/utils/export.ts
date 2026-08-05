import jsPDF from 'jspdf';
import 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { StudentReport, Santri, AttendanceRecord, AttendanceQualification } from '../types';

// Calculate attendance statistics and qualification
export const calculateSantriAttendance = (
  santriId: string,
  attendances: AttendanceRecord[],
  month?: number, // 0-indexed month
  year?: number
) => {
  const filtered = attendances.filter(a => {
    if (a.santriId !== santriId) return false;
    if (month !== undefined && year !== undefined) {
      const d = new Date(a.date);
      return d.getMonth() === month && d.getFullYear() === year;
    }
    return true;
  });

  const total = filtered.length;
  if (total === 0) {
    return {
      total: 0,
      hadir: 0,
      izin: 0,
      sakit: 0,
      alpa: 0,
      percentage: 100,
      qualification: 'Sangat Baik' as AttendanceQualification
    };
  }

  const hadir = filtered.filter(a => a.status === 'Hadir').length;
  const izin = filtered.filter(a => a.status === 'Izin').length;
  const sakit = filtered.filter(a => a.status === 'Sakit').length;
  const alpa = filtered.filter(a => a.status === 'Alpa').length;

  const percentage = Math.round((hadir / total) * 100);

  let qualification: AttendanceQualification = 'Sangat Baik';
  if (percentage >= 90) {
    qualification = 'Sangat Baik';
  } else if (percentage >= 75) {
    qualification = 'Baik';
  } else {
    qualification = 'Kurang Baik';
  }

  return { total, hadir, izin, sakit, alpa, percentage, qualification };
};

// Format Laporan Capaian Santri as exact text for WhatsApp
export const generateReportText = (report: StudentReport): string => {
  return `*Laporan Capaian Santri Bulan ${report.monthYear}*
Data diambil dari tanggal ${report.dataTakenDate}
Halaqoh. : ${report.halaqohName}
Nama Musyrif/ah: ${report.musyrifName}
Nama Santri: ${report.santriName}

1️⃣ *Program Perbaikan Bacaan* : ${report.bacaanProgram}
a. Jilid : ${report.jilid}
b. Halaman capaian terakhir: ${report.halamanCapaian}
c. Standardisasi Bacaan: ${report.standardisasiBacaan}
d. Capaian Khotmah: ${report.capaianKhotmah}

2️⃣ *Tahfidz*
a. Total Seluruh Hafalan : ${report.totalHafalan}
b. Hafalan terakhir: ${report.hafalanTerakhir}

3️⃣ *Program Itqon Hafalan*
a. Total Murojaah selama 1 bulan: ${report.totalMurojaahBulan}
b. Ujian Hafalan: ${report.ujianHafalan}
c. Tasmi': ${report.tasmi}

4️⃣ *Motivasi/saran dari Musyrif:*
${report.motivasiMusyrif}`;
};

// Open WhatsApp with prefilled message to Wali Santri or Musyrif
export const sendReportToWhatsApp = (report: StudentReport, targetPhone: string) => {
  const cleanPhone = targetPhone.replace(/[^0-9]/g, '');
  const text = generateReportText(report);
  const encoded = encodeURIComponent(text);
  const waUrl = `https://wa.me/${cleanPhone}?text=${encoded}`;
  window.open(waUrl, '_blank');
};

// Generate & Download PDF for Laporan Capaian Santri
export const exportReportPDF = (report: StudentReport) => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  // Header Banner
  doc.setFillColor(16, 185, 129); // Emerald color
  doc.rect(0, 0, 210, 28, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('MTQ DARUL ABIDIN', 105, 12, { align: 'center' });
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(`LAPORAN CAPAIAN SANTRI BULAN ${report.monthYear.toUpperCase()}`, 105, 20, { align: 'center' });

  // Metadata Box
  doc.setDrawColor(209, 213, 219);
  doc.setFillColor(249, 250, 251);
  doc.roundedRect(14, 34, 182, 32, 2, 2, 'FD');

  doc.setTextColor(31, 41, 55);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text(`Data diambil tanggal: `, 18, 42);
  doc.setFont('helvetica', 'normal');
  doc.text(`${report.dataTakenDate}`, 60, 42);

  doc.setFont('helvetica', 'bold');
  doc.text(`Halaqoh: `, 18, 49);
  doc.setFont('helvetica', 'normal');
  doc.text(`${report.halaqohName}`, 60, 49);

  doc.setFont('helvetica', 'bold');
  doc.text(`Nama Musyrif/ah: `, 18, 56);
  doc.setFont('helvetica', 'normal');
  doc.text(`${report.musyrifName}`, 60, 56);

  doc.setFont('helvetica', 'bold');
  doc.text(`Nama Santri: `, 18, 63);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(16, 185, 129);
  doc.text(`${report.santriName}`, 60, 63);

  let y = 74;

  // Section 1: Program Perbaikan Bacaan
  doc.setFillColor(236, 253, 245);
  doc.setDrawColor(16, 185, 129);
  doc.rect(14, y, 182, 8, 'F');
  doc.setTextColor(6, 78, 59);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('1. Program Perbaikan Bacaan', 18, y + 5.5);

  y += 12;
  const section1Data = [
    ['a. Program', report.bacaanProgram],
    ['b. Jilid', report.jilid],
    ['c. Halaman Capaian Terakhir', report.halamanCapaian],
    ['d. Standardisasi Bacaan', report.standardisasiBacaan],
    ['e. Capaian Khotmah', report.capaianKhotmah]
  ];

  (doc as any).autoTable({
    startY: y,
    margin: { left: 14, right: 14 },
    body: section1Data,
    theme: 'plain',
    styles: { fontSize: 10, cellPadding: 2 },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 70 }, 1: { cellWidth: 112 } }
  });

  y = (doc as any).lastAutoTable.finalY + 6;

  // Section 2: Tahfidz
  doc.setFillColor(236, 253, 245);
  doc.rect(14, y, 182, 8, 'F');
  doc.setTextColor(6, 78, 59);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('2. Tahfidz', 18, y + 5.5);

  y += 12;
  const section2Data = [
    ['a. Total Seluruh Hafalan', report.totalHafalan],
    ['b. Hafalan Terakhir', report.hafalanTerakhir]
  ];

  (doc as any).autoTable({
    startY: y,
    margin: { left: 14, right: 14 },
    body: section2Data,
    theme: 'plain',
    styles: { fontSize: 10, cellPadding: 2 },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 70 }, 1: { cellWidth: 112 } }
  });

  y = (doc as any).lastAutoTable.finalY + 6;

  // Section 3: Program Itqon Hafalan
  doc.setFillColor(236, 253, 245);
  doc.rect(14, y, 182, 8, 'F');
  doc.setTextColor(6, 78, 59);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('3. Program Itqon Hafalan', 18, y + 5.5);

  y += 12;
  const section3Data = [
    ['a. Total Murojaah 1 Bulan', report.totalMurojaahBulan],
    ['b. Ujian Hafalan', report.ujianHafalan],
    ['c. Tasmi\'', report.tasmi]
  ];

  (doc as any).autoTable({
    startY: y,
    margin: { left: 14, right: 14 },
    body: section3Data,
    theme: 'plain',
    styles: { fontSize: 10, cellPadding: 2 },
    columnStyles: { 0: { fontStyle: 'bold', cellWidth: 70 }, 1: { cellWidth: 112 } }
  });

  y = (doc as any).lastAutoTable.finalY + 6;

  // Section 4: Motivasi / Saran
  doc.setFillColor(236, 253, 245);
  doc.rect(14, y, 182, 8, 'F');
  doc.setTextColor(6, 78, 59);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('4. Motivasi & Saran dari Musyrif/ah', 18, y + 5.5);

  y += 12;
  doc.setDrawColor(209, 213, 219);
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(14, y, 182, 28, 2, 2, 'FD');

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10);
  doc.setTextColor(55, 65, 81);
  
  const splitMotivasi = doc.splitTextToSize(report.motivasiMusyrif, 174);
  doc.text(splitMotivasi, 18, y + 7);

  // Signatures
  const footerY = 250;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text('Mengetahui,', 30, footerY);
  doc.text('Koordinator Tahfidz', 30, footerY + 5);
  doc.text('(____________________)', 30, footerY + 25);

  doc.text('Musyrif / Musyrifah', 140, footerY + 5);
  doc.setFont('helvetica', 'bold');
  doc.text(`( ${report.musyrifName} )`, 140, footerY + 25);

  doc.save(`Laporan_Capaian_${report.santriName.replace(/[^a-zA-Z0-9]/g, '_')}_${report.monthYear}.pdf`);
};

// Export Monthly/Semester Attendance Recap to PDF
export const exportRecapPDF = (
  periodTitle: string,
  halaqohName: string,
  santris: Santri[],
  attendances: AttendanceRecord[],
  month?: number,
  year?: number
) => {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

  // Title Header
  doc.setFillColor(16, 185, 129);
  doc.rect(0, 0, 297, 24, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(`MTQ DARUL ABIDIN - REKAPITULASI KEHADIRAN ${periodTitle.toUpperCase()}`, 148.5, 10, { align: 'center' });
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.text(`Halaqoh: ${halaqohName} | Tanggal Cetak: ${new Date().toLocaleDateString('id-ID')}`, 148.5, 17, { align: 'center' });

  const tableData = santris.map((s, idx) => {
    const stats = calculateSantriAttendance(s.id, attendances, month, year);
    return [
      idx + 1,
      s.nis,
      s.name,
      stats.total,
      stats.hadir,
      stats.izin,
      stats.sakit,
      stats.alpa,
      `${stats.percentage}%`,
      stats.qualification
    ];
  });

  (doc as any).autoTable({
    startY: 30,
    head: [['No', 'NIS', 'Nama Santri', 'Total Pertemuan', 'Hadir', 'Izin', 'Sakit', 'Alpa', '% Kehadiran', 'Kualifikasi']],
    body: tableData,
    theme: 'grid',
    headStyles: { fillColor: [16, 185, 129], textColor: [255, 255, 255], fontStyle: 'bold' },
    styles: { fontSize: 9, halign: 'center' },
    columnStyles: { 2: { halign: 'left' } }
  });

  doc.save(`Rekap_Kehadiran_${halaqohName.replace(/[^a-zA-Z0-9]/g, '_')}_${periodTitle}.pdf`);
};

// Export to Excel (.xlsx)
export const exportToExcel = (data: any[], fileName: string, sheetName: string = 'Data') => {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};

// Export Laporan to Word (.doc formatted document)
export const exportReportToWord = (report: StudentReport) => {
  const content = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head><title>Laporan Capaian Santri</title>
    <style>
      body { font-family: Calibri, sans-serif; margin: 20px; }
      h2 { color: #047857; text-align: center; margin-bottom: 5px; }
      h4 { color: #065f46; text-align: center; margin-top: 0; }
      .meta { border: 1px solid #10b981; background: #ecfdf5; padding: 12px; border-radius: 6px; margin-bottom: 20px; }
      .section-title { background: #10b981; color: white; padding: 6px 12px; font-weight: bold; margin-top: 15px; }
      table { width: 100%; border-collapse: collapse; margin-top: 5px; }
      td { padding: 6px; border-bottom: 1px solid #e5e7eb; }
      td.label { font-weight: bold; width: 40%; }
      .motivasi { border: 1px solid #d1d5db; padding: 12px; background: #f9fafb; font-style: italic; margin-top: 8px; }
    </style>
    </head>
    <body>
      <h2>MTQ DARUL ABIDIN</h2>
      <h4>LAPORAN CAPAIAN SANTRI BULAN ${report.monthYear.toUpperCase()}</h4>
      
      <div class="meta">
        <p><b>Data diambil tanggal:</b> ${report.dataTakenDate}</p>
        <p><b>Halaqoh:</b> ${report.halaqohName}</p>
        <p><b>Nama Musyrif/ah:</b> ${report.musyrifName}</p>
        <p><b>Nama Santri:</b> ${report.santriName}</p>
      </div>

      <div class="section-title">1. Program Perbaikan Bacaan</div>
      <table>
        <tr><td class="label">Program</td><td>${report.bacaanProgram}</td></tr>
        <tr><td class="label">Jilid</td><td>${report.jilid}</td></tr>
        <tr><td class="label">Halaman Capaian Terakhir</td><td>${report.halamanCapaian}</td></tr>
        <tr><td class="label">Standardisasi Bacaan</td><td>${report.standardisasiBacaan}</td></tr>
        <tr><td class="label">Capaian Khotmah</td><td>${report.capaianKhotmah}</td></tr>
      </table>

      <div class="section-title">2. Tahfidz</div>
      <table>
        <tr><td class="label">Total Seluruh Hafalan</td><td>${report.totalHafalan}</td></tr>
        <tr><td class="label">Hafalan Terakhir</td><td>${report.hafalanTerakhir}</td></tr>
      </table>

      <div class="section-title">3. Program Itqon Hafalan</div>
      <table>
        <tr><td class="label">Total Murojaah 1 Bulan</td><td>${report.totalMurojaahBulan}</td></tr>
        <tr><td class="label">Ujian Hafalan</td><td>${report.ujianHafalan}</td></tr>
        <tr><td class="label">Tasmi'</td><td>${report.tasmi}</td></tr>
      </table>

      <div class="section-title">4. Motivasi/Saran dari Musyrif/ah</div>
      <div class="motivasi">${report.motivasiMusyrif}</div>

      <br/><br/>
      <table style="border:none;">
        <tr style="border:none;">
          <td style="border:none; text-align:center;">
            Mengetahui,<br/>Koordinator Tahfidz<br/><br/><br/><br/>( ____________________ )
          </td>
          <td style="border:none; text-align:center;">
            Musyrif / Musyrifah<br/><br/><br/><br/><b>( ${report.musyrifName} )</b>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  const blob = new Blob(['\ufeff', content], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Laporan_Capaian_${report.santriName.replace(/[^a-zA-Z0-9]/g, '_')}_${report.monthYear}.doc`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};
