"use client";

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// --- IMPOR IKON BARU DARI TABLER ICONS ---
import {
    IconBed,
    IconCalendar,
    IconChevronLeft,
    IconChevronRight,
    IconFileTypePdf,
    IconFileTypeXls
} from '@tabler/icons-react';

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

// --- Types ---
interface Booking {
    id: number;
    id_ruangan: number;
    tanggal_mulai: string;
    tanggal_selesai: string;
    status: string;
}

interface Room {
    id: number;
    nama_ruangan: string;
    tipe: 'Single Bed' | 'Twin Bed';
}

// Data kamar tetap sama
const roomData: Room[] = [
    { id: 101, nama_ruangan: 'Kamar 101', tipe: 'Single Bed' },
    { id: 102, nama_ruangan: 'Kamar 102', tipe: 'Single Bed' },
    { id: 103, nama_ruangan: 'Kamar 103', tipe: 'Single Bed' },
    { id: 104, nama_ruangan: 'Kamar 104', tipe: 'Single Bed' },
    { id: 105, nama_ruangan: 'Kamar 105', tipe: 'Single Bed' },
    { id: 106, nama_ruangan: 'Kamar 106', tipe: 'Single Bed' },
    { id: 107, nama_ruangan: 'Kamar 107', tipe: 'Single Bed' },
    { id: 108, nama_ruangan: 'Kamar 108', tipe: 'Single Bed' },
    { id: 109, nama_ruangan: 'Kamar 109', tipe: 'Single Bed' },
    { id: 110, nama_ruangan: 'Kamar 110', tipe: 'Single Bed' },
    { id: 111, nama_ruangan: 'Kamar 111', tipe: 'Single Bed' },
    { id: 112, nama_ruangan: 'Kamar 112', tipe: 'Single Bed' },
    { id: 113, nama_ruangan: 'Kamar 113', tipe: 'Single Bed' },
    { id: 114, nama_ruangan: 'Kamar 114', tipe: 'Single Bed' },
    { id: 115, nama_ruangan: 'Kamar 115', tipe: 'Single Bed' },
    { id: 201, nama_ruangan: 'Kamar 201', tipe: 'Twin Bed' },
    { id: 202, nama_ruangan: 'Kamar 202', tipe: 'Twin Bed' },
    { id: 203, nama_ruangan: 'Kamar 203', tipe: 'Twin Bed' },
    { id: 204, nama_ruangan: 'Kamar 204', tipe: 'Twin Bed' },
    { id: 205, nama_ruangan: 'Kamar 205', tipe: 'Twin Bed' },
    { id: 206, nama_ruangan: 'Kamar 206', tipe: 'Twin Bed' },
    { id: 207, nama_ruangan: 'Kamar 207', tipe: 'Twin Bed' },
    { id: 208, nama_ruangan: 'Kamar 208', tipe: 'Twin Bed' },
    { id: 209, nama_ruangan: 'Kamar 209', tipe: 'Twin Bed' },
    { id: 210, nama_ruangan: 'Kamar 210', tipe: 'Twin Bed' },
    { id: 211, nama_ruangan: 'Kamar 211', tipe: 'Twin Bed' },
    { id: 212, nama_ruangan: 'Kamar 212', tipe: 'Twin Bed' },
    { id: 213, nama_ruangan: 'Kamar 213', tipe: 'Twin Bed' },
    { id: 214, nama_ruangan: 'Kamar 214', tipe: 'Twin Bed' },
    { id: 215, nama_ruangan: 'Kamar 215', tipe: 'Twin Bed' },
    { id: 216, nama_ruangan: 'Kamar 216', tipe: 'Twin Bed' },
    { id: 217, nama_ruangan: 'Kamar 217', tipe: 'Twin Bed' },
    { id: 218, nama_ruangan: 'Kamar 218', tipe: 'Twin Bed' },
    { id: 219, nama_ruangan: 'Kamar 219', tipe: 'Twin Bed' },
    { id: 220, nama_ruangan: 'Kamar 220', tipe: 'Twin Bed' },
    { id: 221, nama_ruangan: 'Kamar 221', tipe: 'Twin Bed' },
    { id: 222, nama_ruangan: 'Kamar 222', tipe: 'Twin Bed' },
    { id: 223, nama_ruangan: 'Kamar 223', tipe: 'Twin Bed' },
    { id: 224, nama_ruangan: 'Kamar 224', tipe: 'Twin Bed' },
    { id: 225, nama_ruangan: 'Kamar 225', tipe: 'Twin Bed' },
    { id: 226, nama_ruangan: 'Kamar 226', tipe: 'Twin Bed' },
    { id: 227, nama_ruangan: 'Kamar 227', tipe: 'Twin Bed' },
    { id: 228, nama_ruangan: 'Kamar 228', tipe: 'Twin Bed' },
    { id: 229, nama_ruangan: 'Kamar 229', tipe: 'Twin Bed' },
    { id: 230, nama_ruangan: 'Kamar 230', tipe: 'Twin Bed' },
    { id: 231, nama_ruangan: 'Kamar 231', tipe: 'Twin Bed' },
    { id: 232, nama_ruangan: 'Kamar 232', tipe: 'Twin Bed' }
];

export default function KetersediaanPage() {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const singleBedRooms = roomData.filter(room => room.tipe === 'Single Bed');
    const twinBedRooms = roomData.filter(room => room.tipe === 'Twin Bed');

    useEffect(() => {
        const storedBookings = JSON.parse(localStorage.getItem('roomBookings') || '[]');
        setBookings(storedBookings);
    }, []);

    const handleNavigateDate = (days: number) => {
        if (!startDate || !endDate) return;
        const newStartDate = new Date(startDate);
        const newEndDate = new Date(endDate);
        newStartDate.setDate(newStartDate.getDate() + days);
        newEndDate.setDate(newEndDate.getDate() + days);
        setStartDate(newStartDate.toISOString().slice(0, 10));
        setEndDate(newEndDate.toISOString().slice(0, 10));
    };
    
    const getBookingStatus = (roomId: number, dateStr: string): string => {
        const relevantBookings = bookings.filter(b =>
            b.id_ruangan === roomId &&
            dateStr >= b.tanggal_mulai &&
            dateStr < b.tanggal_selesai
        );

        if (relevantBookings.length > 0) {
            return 'not-available';
        }

        return 'available';
    };

    const generateDates = () => {
        if (!startDate || !endDate) {
            return [];
        }
        const dates = [];
        let currentDate = new Date(startDate + 'T00:00:00');
        const lastDate = new Date(endDate + 'T00:00:00');
        while (currentDate <= lastDate) {
            dates.push(new Date(currentDate));
            currentDate.setDate(currentDate.getDate() + 1);
        }
        return dates;
    };

    const dates = generateDates();
    const days = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

    useEffect(() => {
        setIsLoading(true);
        const delay = (startDate && endDate) ? 300 : 50;
        const timer = setTimeout(() => setIsLoading(false), delay);
        return () => clearTimeout(timer);
    }, [startDate, endDate, bookings]);
    
    const getStatusTextForExport = (statusClass: string) => {
        if (statusClass === 'available') return 'Tersedia';
        if (statusClass === 'not-available') return 'Tidak Tersedia';
        return '';
    };

    const handlePrintPdf = () => {
        if (!startDate || !endDate) {
            alert("Silakan pilih rentang tanggal terlebih dahulu.");
            return;
        }

        const doc = new jsPDF({ orientation: 'landscape' });
        const pageWidth = doc.internal.pageSize.getWidth();
        const margin = 15;

        // --- HEADER ---
        const img = "/img/esdm.png";
        doc.addImage(img, "PNG", margin, 10, 22, 22);
        
        const textBlockX = margin + 25;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(12);
        doc.text('PPSDM KEBTKE', textBlockX, 16.7);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.text('Wisma Konservasi', textBlockX, 21.7);
        doc.setFontSize(7);
        doc.text('Jl. Raya Poncol No.39 12, RT.12/RW.7', textBlockX, 25.7);
        doc.text('Telp: (+62) 812-1121-2044 | Email: informasi.ppsdmkebtke@esdm.go.id', textBlockX, 29.7);
        
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(14);
        doc.text('Data Ketersediaan Kamar', pageWidth - margin, 16.7, { align: 'right' });
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.text(`Periode: ${startDate} s.d. ${endDate}`, pageWidth - margin, 21.7, { align: 'right' });

        doc.setDrawColor(180, 180, 180);
        doc.line(margin, 40, pageWidth - margin, 40);

        // --- KONTEN TABEL ---
        const tableHead = ["Nomor Kamar", ...dates.map(d => `${d.getDate()}/${d.getMonth() + 1}`)];
        const tableBody: (string | { content: string; colSpan: number; styles: any })[][] = [];

        tableBody.push([{ content: 'Single Bed', colSpan: tableHead.length, styles: { fontStyle: 'bold', fillColor: '#d0d3d4', textColor: '#2c3e50', halign: 'left' } }]);
        singleBedRooms.forEach(room => {
            tableBody.push([
                room.nama_ruangan,
                ...dates.map(date => getStatusTextForExport(getBookingStatus(room.id, date.toISOString().slice(0, 10))))
            ]);
        });

        tableBody.push([{ content: 'Twin Bed', colSpan: tableHead.length, styles: { fontStyle: 'bold', fillColor: '#d0d3d4', textColor: '#2c3e50', halign: 'left' } }]);
        twinBedRooms.forEach(room => {
             tableBody.push([
                room.nama_ruangan,
                ...dates.map(date => getStatusTextForExport(getBookingStatus(room.id, date.toISOString().slice(0, 10))))
            ]);
        });
        
        // --- PENGATURAN LEBAR KOLOM ---
        const firstColWidth = 35; 
        const tableTotalWidth = pageWidth - (margin * 2); 
        const remainingWidth = tableTotalWidth - firstColWidth;
        const dateColCount = dates.length; 
        const dateColWidth = remainingWidth / dateColCount;

        const dynamicColumnStyles: { [key: number]: any } = {
            0: { halign: 'left', cellWidth: firstColWidth }, 
        };

        for (let i = 1; i <= dateColCount; i++) {
            dynamicColumnStyles[i] = { cellWidth: dateColWidth };
        }
        
        autoTable(doc, {
            head: [tableHead],
            body: tableBody,
            startY: 45,
            theme: 'grid',
            headStyles: { fillColor: [44, 62, 80], textColor: 255, fontStyle: 'bold', fontSize: 8, cellPadding: 2, halign: 'center' },
            bodyStyles: { halign: 'center', fontSize: 5.2, cellPadding: 1.5 },
            styles: { valign: 'middle', lineWidth: 0.1, lineColor: [189, 195, 199] },
            tableWidth: 'wrap',
            columnStyles: dynamicColumnStyles,
            didDrawPage: function (data) {
                doc.setFontSize(10);
                doc.text('Halaman ' + String(data.pageNumber), doc.internal.pageSize.getWidth() - data.settings.margin.right, doc.internal.pageSize.getHeight() - 10, { align: 'right' });
            }
        });

        const fileName = `Data Ketersediaan Kamar Wisma Konservasi (${startDate} s.d. ${endDate}).pdf`;
        doc.save(fileName);
    };

    // --- 
    // --- ⚠️ FUNGSI YANG DIPERBARUI UNTUK TATA LETAK PDF & KOLOM LEBAR ⚠️
    // --- 
    const handlePrintExcel = () => {
        if (!startDate || !endDate) {
            alert("Silakan pilih rentang tanggal terlebih dahulu.");
            return;
        }

        // --- 1. Siapkan Data ---
        const tableHeader = ["Nomor Kamar", ...dates.map(d => `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`)];
        const numColumns = tableHeader.length;
        const maxCol = numColumns - 1; // Indeks kolom terakhir UNTUK TABEL
        const spacer = (count: number) => Array(Math.max(0, count)).fill(null);

        // --- 2. Siapkan Baris Header (Tata Letak Side-by-Side) ---
        const rightHeaderCol = 6; // Kolom G (indeks 6)
        
        const headerRow1: (string | null)[] = ['PPSDM KEBTKE'];
        headerRow1[rightHeaderCol] = 'Data Ketersediaan Kamar';
        
        const headerRow2: (string | null)[] = ['Wisma Konservasi'];
        headerRow2[rightHeaderCol] = `Periode: ${startDate} s.d. ${endDate}`;
        
        const headerRow3: (string | null)[] = ['Jl. Raya Poncol No.39 12, RT.12/RW.7'];
        const headerRow4: (string | null)[] = ['Telp: (+62) 812-1121-2044 | Email: informasi.ppsdmkebtke@esdm.go.id'];
        
        const headerData = [
            headerRow1,
            headerRow2,
            headerRow3,
            headerRow4,
            spacer(Math.max(numColumns, rightHeaderCol + 3)), // Baris kosong untuk garis pemisah
        ];
        
        const headerRowCount = headerData.length; // 5 baris

        // --- 3. Siapkan Baris Data Tabel ---
        const tableBodyRows: (string | null)[][] = [];

        // <-- DIHAPUS: Baris kosong sebelum "Single Bed" dihapus
        // tableBodyRows.push(spacer(numColumns)); 

        tableBodyRows.push(["Single Bed", ...spacer(maxCol)]);
        
        // <-- DIPERBARUI: Indeks disesuaikan karena baris kosong di atasnya dihapus
        const singleBedHeaderRowIndex = headerRowCount + 1; 

        singleBedRooms.forEach(room => {
            tableBodyRows.push([room.nama_ruangan, ...dates.map(date => getStatusTextForExport(getBookingStatus(room.id, date.toISOString().slice(0, 10))))]);
        });

        // <-- BARU: Tambahkan baris kosong sebelum "Twin Bed" (INI TETAP ADA)
        tableBodyRows.push(spacer(numColumns));

        tableBodyRows.push(["Twin Bed", ...spacer(maxCol)]);
        // <-- DIPERBARUI: Indeks disesuaikan karena ada baris kosong di atasnya
        const twinBedHeaderRowIndex = singleBedHeaderRowIndex + singleBedRooms.length + 2;

        twinBedRooms.forEach(room => {
            tableBodyRows.push([room.nama_ruangan, ...dates.map(date => getStatusTextForExport(getBookingStatus(room.id, date.toISOString().slice(0, 10))))]);
        });

        // --- 4. Gabungkan Semua Data dan Buat Worksheet ---
        const fullData = [
            ...headerData,
            tableHeader,
            ...tableBodyRows
        ];
        const worksheet = XLSX.utils.aoa_to_sheet(fullData);

        // --- 5. Tentukan Batas Area Cetak (Print Area) ---
        const lastRow = fullData.length - 1;
        
        // ⭐ PERUBAHAN DI SINI: Tentukan kolom maksimum yang SEBENARNYA
        // Kita ambil mana yang lebih besar: akhir tabel (maxCol) ATAU akhir header kanan (rightHeaderCol + 2)
        const trueMaxCol = Math.max(maxCol, rightHeaderCol + 2);

        // ⭐ PERUBAHAN DI SINI: Gunakan trueMaxCol, bukan maxCol
        worksheet['!ref'] = XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: lastRow, c: trueMaxCol } });

        // --- 6. Terapkan Merge (Penggabungan Sel) ---
        const merges = [
            // Header Info Kiri
            { s: { r: 0, c: 0 }, e: { r: 0, c: 4 } }, // A1:E1
            { s: { r: 1, c: 0 }, e: { r: 1, c: 4 } }, // A2:E2
            { s: { r: 2, c: 0 }, e: { r: 2, c: 5 } }, // A3:F3
            { s: { r: 3, c: 0 }, e: { r: 3, c: 5 } }, // A4:F4

            // Header Info Kanan (Mulai dari Kolom G)
            // Gunakan trueMaxCol di sini juga untuk konsistensi
            { s: { r: 0, c: rightHeaderCol }, e: { r: 0, c: trueMaxCol } }, 
            { s: { r: 1, c: rightHeaderCol }, e: { r: 1, c: trueMaxCol } },

            // Header Grup Tabel (Full Width)
            { s: { r: singleBedHeaderRowIndex, c: 0 }, e: { r: singleBedHeaderRowIndex, c: maxCol } },
            { s: { r: twinBedHeaderRowIndex, c: 0 }, e: { r: twinBedHeaderRowIndex, c: maxCol } }
        ];
        worksheet['!merges'] = merges;

        // --- 7. Terapkan Styling --- 
        // (Tidak ada perubahan di bagian styling, jadi saya singkat)
        const styleOrgTitle = { font: { sz: 12, bold: true }, alignment: { vertical: 'center' } };
        const styleOrgSubtitle = { font: { sz: 10 }, alignment: { vertical: 'center' } };
        const styleOrgInfo = { font: { sz: 8 }, alignment: { vertical: 'center' } };
        const styleHeaderTitleRight = { font: { sz: 14, bold: true }, alignment: { horizontal: 'right', vertical: 'center' } };
        const styleHeaderSubtitleRight = { font: { sz: 10 }, alignment: { horizontal: 'right', vertical: 'center' } };
        const lineStyle = { border: { bottom: { style: 'thin', color: { rgb: "000000" } } } };
        const styleTableHeader = { 
            font: { sz: 10, bold: true, color: { rgb: "FFFFFF" } }, 
            alignment: { horizontal: 'center', vertical: 'center' },
            fill: { fgColor: { rgb: "2C3E50" } } 
        };
        const styleGroupHeader = { 
            font: { sz: 11, bold: true, color: { rgb: "2C3E50" } }, 
            alignment: { horizontal: 'left', vertical: 'center', indent: 1 },
            fill: { fgColor: { rgb: "D0D3D4" } } 
        };
        const styleDataCell = {
            alignment: { horizontal: 'center', vertical: 'center' }
        };
        const styleRoomCell = {
            alignment: { horizontal: 'left', vertical: 'center', indent: 1 }
        };

        const applyStyle = (r: number, c: number, style: any) => {
            const cellAddress = XLSX.utils.encode_cell({ r, c });
            if (!worksheet[cellAddress]) worksheet[cellAddress] = { t: 's', v: '' };
            if (worksheet[cellAddress].t === 'z') worksheet[cellAddress].t = 's';
            worksheet[cellAddress].s = style;
        };

        // Terapkan style header info KIRI
        applyStyle(0, 0, styleOrgTitle);
        applyStyle(1, 0, styleOrgSubtitle);
        applyStyle(2, 0, styleOrgInfo);
        applyStyle(3, 0, styleOrgInfo);
        
        // Terapkan style header info KANAN
        applyStyle(0, rightHeaderCol, styleHeaderTitleRight);
        applyStyle(1, rightHeaderCol, styleHeaderSubtitleRight);

        // Terapkan garis pemisah 
        for (let c = 0; c <= trueMaxCol; c++) { // Gunakan trueMaxCol
            applyStyle(4, c, lineStyle);
        }

        const tableHeaderRow = headerRowCount; // Baris 6 (indeks 5)

        // Terapkan style header tabel
        for (let c = 0; c < numColumns; c++) {
            applyStyle(tableHeaderRow, c, styleTableHeader);
        }

        // Terapkan style header grup
        applyStyle(singleBedHeaderRowIndex, 0, styleGroupHeader);
        applyStyle(twinBedHeaderRowIndex, 0, styleGroupHeader);

        // Terapkan style sel data
        [...singleBedRooms, ...twinBedRooms].forEach((room, i) => {
            const dataRowIndex = (i < singleBedRooms.length)
                ? singleBedHeaderRowIndex + 1 + i
                : twinBedHeaderRowIndex + 1 + (i - singleBedRooms.length);
            
            applyStyle(dataRowIndex, 0, styleRoomCell); 
            for (let c = 1; c < numColumns; c++) {
                applyStyle(dataRowIndex, c, styleDataCell);
            }
        });

        // --- 8. Atur Lebar Kolom ---
        const colWidths = [{ wch: 30 }]; // Kolom pertama (Nama Kamar)
        for (let i = 1; i < numColumns; i++) {
            colWidths.push({ wch: 30 }); // Kolom tanggal
        }
        // Pastikan kolom untuk header kanan juga ada
        while(colWidths.length <= trueMaxCol) { // Gunakan trueMaxCol
            colWidths.push({ wch: 15 });
        }
        worksheet["!cols"] = colWidths;

        // --- 9. Buat dan Unduh File Excel ---
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Ketersediaan Kamar");
        
        const fileName = `Data Ketersediaan Kamar Wisma Konservasi (${startDate} s.d. ${endDate}).xlsx`;
        XLSX.writeFile(workbook, fileName);
    };

    const RoomRows = ({ rooms }: { rooms: Room[] }) => (
        <>
            {rooms.map(room => (
                <React.Fragment key={room.id}>
                    <div className="grid-room-name">{room.nama_ruangan}</div>
                    {dates.map(date => {
                        const ymd = date.toISOString().slice(0, 10);
                        const statusClass = getBookingStatus(room.id, ymd);
                        return (
                            <div
                                key={`${room.id}-${ymd}`}
                                className={`grid-cell ${statusClass}`}
                                data-tooltip={getStatusTextForExport(statusClass)}
                            ></div>
                        );
                    })}
                </React.Fragment>
            ))}
        </>
    );

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '101vh' }}>
            <Header links={[{ href: '/', label: 'Beranda' }]} />

            <main className="ketersediaan-main">
                <div className="container">
                    <h1 className="page-title">Dashboard Ketersediaan Kamar</h1>
                    <div className="title-bar">
                        <h2 style={{ display: 'flex', alignItems: 'center', margin: 0 }}>
                            <IconCalendar
                                size={28}
                                style={{
                                    marginRight: '10px',
                                    position: 'relative',
                                    top: '-2px'
                                }}
                            />
                            <span>Lihat Kamar</span>
                        </h2>
                        <div className="controls-wrapper">
                            <div className="date-controls">
                                <button onClick={() => handleNavigateDate(-7)} className="date-nav-btn" disabled={!startDate || !endDate}>
                                    <IconChevronLeft size={20} />
                                </button>
                                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                                <span>s.d.</span>
                                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                                <button onClick={() => handleNavigateDate(7)} className="date-nav-btn" disabled={!startDate || !endDate}>
                                    <IconChevronRight size={20} />
                                </button>
                            </div>
                            <div className="export-controls">
                                <button onClick={handlePrintPdf} className="btn-export pdf" disabled={!startDate || !endDate}>
                                    <IconFileTypePdf size={18} style={{ marginRight: '6px' }} /> Cetak PDF
                                </button>
                                <button onClick={handlePrintExcel} className="btn-export excel" disabled={!startDate || !endDate}>
                                    <IconFileTypeXls size={18} style={{ marginRight: '6px' }} /> Cetak Excel
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="grid-wrapper">
                        {isLoading ? (
                            <div className="loader" style={{ display: 'block' }}></div>
                        ) : dates.length > 0 ? (
                            <div id="availability-grid" style={{ gridTemplateColumns: `minmax(200px, 1fr) repeat(${dates.length}, 1fr)` }}>
                                <div className="grid-header"></div>
                                {dates.map(date => (
                                    <div key={date.toISOString()} className="grid-header">
                                        <b>{days[date.getDay()]}</b><br />
                                        <small>{date.getDate()}/{date.getMonth() + 1}</small>
                                    </div>
                                ))}
                                
                                <div className="grid-group-header">
                                    <IconBed style={{ marginRight: '8px' }} />
                                    <span>Single Bed</span>
                                </div>
                                <RoomRows rooms={singleBedRooms} />

                                <div className="grid-group-header">
                                    <IconBed style={{ marginRight: '8px' }} />
                                    <span>Twin Bed</span>
                                </div>
                                <RoomRows rooms={twinBedRooms} />

                            </div>
                        ) : (
                            <div className="prompt-message">
                                <p>Silakan Pilih Rentang Tanggal untuk Melihat Ketersediaan Kamar.</p>
                            </div>
                        )}
                    </div>
                    <div className="legend">
                        <div className="legend-item"><span className="color-box available"></span> Tersedia</div>
                        <div className="legend-item"><span className="color-box not-available"></span> Tidak Tersedia</div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}