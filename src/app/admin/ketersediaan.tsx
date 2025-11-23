"use client";
import React, { useState, useEffect } from 'react';

import {
    IconBed, IconChevronLeft, IconChevronRight, IconFileTypePdf, IconFileTypeXls
} from '@tabler/icons-react';

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';

// --- INTERFACE (TETAP SAMA) ---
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

interface KetersediaanDashboardProps {
    rooms: Room[];
    bookings: Booking[];
    onCellClick: (roomId: number, date: string) => void;
}
// --- AKHIR INTERFACE ---

export default function KetersediaanDashboard({ rooms, bookings, onCellClick }: KetersediaanDashboardProps) {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const singleBedRooms = rooms.filter(room => room.tipe === 'Single Bed');
    const twinBedRooms = rooms.filter(room => room.tipe === 'Twin Bed');

    const handleNavigateDate = (days: number) => {
        if (!startDate || !endDate) return;
        const newStartDate = new Date(startDate);
        const newEndDate = new Date(endDate);
        newStartDate.setDate(newStartDate.getDate() + days);
        newEndDate.setDate(newEndDate.getDate() + days);
        setStartDate(newStartDate.toISOString().slice(0, 10));
        setEndDate(newEndDate.toISOString().slice(0, 10));
    };

    // --- LOGIKA STATUS (SUDAH BENAR) ---
    const getBookingStatus = (room: Room, dateStr: string): string => {
        const dailyBookings = bookings.filter(b =>
            b.id_ruangan === room.id &&
            dateStr >= b.tanggal_mulai &&
            dateStr < b.tanggal_selesai
        );

        const bookingCount = dailyBookings.length;

        if (bookingCount === 0) {
            return 'available'; // Hijau
        }
        if (bookingCount >= 2) {
            return 'twin-full'; // Merah Tua
        }
        if (bookingCount === 1) {
            const booking = dailyBookings[0];
            switch (booking.status) {
                case 'Reservasi Single Bed':
                    return 'single-bed-full'; // Kuning
                case 'Reservasi Twin Bed (Private)':
                    return 'twin-single-private'; // Oranye
                case 'Reservasi Twin Bed (Shared)':
                    return 'twin-shared-half'; // Merah Muda
                case 'Reservasi Twin Bed (Full)':
                    return 'twin-full'; // Merah Tua
                default:
                    return 'available';
            }
        }
        return 'available';
    };
    // --- AKHIR LOGIKA STATUS ---

    const generateDates = () => {
        if (!startDate || !endDate) return [];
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

    // --- TEKS EKSPOR (SUDAH BENAR) ---
    const getStatusTextForExport = (statusClass: string) => {
        switch (statusClass) {
            case 'available': return 'Tersedia';
            case 'single-bed-full': return 'Reservasi Single Bed';
            case 'twin-single-private': return 'Reservasi Twin Bed (Private)';
            case 'twin-shared-half': return 'Reservasi Twin Bed (Shared)';
            case 'twin-full': return 'Reservasi Twin Bed (Full)';
            default: return '';
        }
    };
    // --- AKHIR TEKS EKSPOR ---
    
    // --- FUNGSI PDF (SUDAH BENAR) ---
    const handlePrintPdf = () => {
        if (!startDate || !endDate) { alert("Silakan pilih rentang tanggal terlebih dahulu."); return; }
        const doc = new jsPDF({ orientation: 'landscape' }); const pageWidth = doc.internal.pageSize.getWidth(); const margin = 15;
        const img = "/img/esdm.png"; doc.addImage(img, "PNG", margin, 10, 22, 22); const textBlockX = margin + 25;
        doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.text('PPSDM KEBTKE', textBlockX, 16.7);
        doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.text('Wisma Konservasi', textBlockX, 21.7);
        doc.setFontSize(7); doc.text('Jl. Raya Poncol No.39 12, RT.12/RW.7', textBlockX, 25.7); doc.text('Telp: (+62) 812-1121-2044 | Email: informasi.ppsdmkebtke@esdm.go.id', textBlockX, 29.7);
        doc.setFont('helvetica', 'bold'); doc.setFontSize(14); doc.text('Data Ketersediaan Kamar', pageWidth - margin, 16.7, { align: 'right' });
        doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.text(`Periode: ${startDate} s.d. ${endDate}`, pageWidth - margin, 21.7, { align: 'right' });
        doc.setDrawColor(180, 180, 180); doc.line(margin, 40, pageWidth - margin, 40);

        const tableHead = ["Nomor Kamar", ...dates.map(d => `${d.getDate()}/${d.getMonth() + 1}`)];
        const tableBody: (string | { content: string; colSpan: number; styles: any })[][] = [];
        
        tableBody.push([{ content: 'Single Bed', colSpan: tableHead.length, styles: { fontStyle: 'bold', fillColor: '#d0d3d4', textColor: '#2c3e50', halign: 'left' } }]);
        singleBedRooms.forEach(room => { 
            tableBody.push([ 
                room.nama_ruangan, 
                ...dates.map(date => getStatusTextForExport(getBookingStatus(room, date.toISOString().slice(0, 10)))) 
            ]); 
        });
        tableBody.push([{ content: 'Twin Bed', colSpan: tableHead.length, styles: { fontStyle: 'bold', fillColor: '#d0d3d4', textColor: '#2c3e50', halign: 'left' } }]);
        twinBedRooms.forEach(room => { 
            tableBody.push([ 
                room.nama_ruangan, 
                ...dates.map(date => getStatusTextForExport(getBookingStatus(room, date.toISOString().slice(0, 10)))) 
            ]); 
        });
        
        const firstColWidth = 35; const tableTotalWidth = pageWidth - (margin * 2); const remainingWidth = tableTotalWidth - firstColWidth;
        const dateColCount = dates.length; const dateColWidth = remainingWidth / dateColCount;
        const dynamicColumnStyles: { [key: number]: any } = { 0: { halign: 'left', cellWidth: firstColWidth }, };
        for (let i = 1; i <= dateColCount; i++) { dynamicColumnStyles[i] = { cellWidth: dateColWidth }; }
        
        autoTable(doc, { head: [tableHead], body: tableBody, startY: 45, theme: 'grid', headStyles: { fillColor: [44, 62, 80], textColor: 255, fontStyle: 'bold', fontSize: 8, cellPadding: 2, halign: 'center' }, bodyStyles: { halign: 'center', fontSize: 5.2, cellPadding: 1.5 }, styles: { valign: 'middle', lineWidth: 0.1, lineColor: [189, 195, 199] }, tableWidth: 'wrap', columnStyles: dynamicColumnStyles, didDrawPage: function (data) { doc.setFontSize(10); doc.text('Halaman ' + String(data.pageNumber), doc.internal.pageSize.getWidth() - data.settings.margin.right, doc.internal.pageSize.getHeight() - 10, { align: 'right' }); } });
        const fileName = `Data Ketersediaan Kamar Wisma Konservasi (${startDate} s.d. ${endDate}).pdf`; doc.save(fileName);
    };
    
    // ========================================================================
    // --- FUNGSI EXCEL DENGAN PERBAIKAN TATA LETAK & LEBAR KOLOM ---
    // ========================================================================
    const handlePrintExcel = () => {
        if (!startDate || !endDate) { alert("Silakan pilih rentang tanggal terlebih dahulu."); return; }
        const tableHeader = ["Nomor Kamar", ...dates.map(d => `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`)];
        const tableData: (string[])[] = [];

        // Pengisian Data (Sudah Benar)
        tableData.push(['Single Bed']); 
        singleBedRooms.forEach(room => { 
            tableData.push([room.nama_ruangan, ...dates.map(date => getStatusTextForExport(getBookingStatus(room, date.toISOString().slice(0, 10))))]); 
        });
        tableData.push([]); 
        tableData.push(['Twin Bed']); 
        twinBedRooms.forEach(room => { 
            tableData.push([room.nama_ruangan, ...dates.map(date => getStatusTextForExport(getBookingStatus(room, date.toISOString().slice(0, 10))))]); 
        });
        
        const numColumns = tableHeader.length;
        if (numColumns === 0) return; // Guard

        // --- Header (Sudah Benar) ---
        const excelHeader: (string | null)[][] = [];
        
        let row0 = Array(numColumns).fill(null);
        row0[0] = 'PPSDM KEBTKE';
        row0[numColumns - 1] = 'Data Ketersediaan Kamar'; // Teks di kolom TERAKHIR
        excelHeader.push(row0);

        let row1 = Array(numColumns).fill(null);
        row1[0] = 'Wisma Konservasi';
        row1[numColumns - 1] = `Periode: ${startDate} s.d. ${endDate}`; // Teks di kolom TERAKHIR
        excelHeader.push(row1);
        
        let row2 = Array(numColumns).fill(null);
        row2[0] = 'Jl. Raya Poncol No.39 12, RT.12/RW.7';
        excelHeader.push(row2);
        
        let row3 = Array(numColumns).fill(null);
        row3[0] = 'Telp: (+62) 812-1121-2044 | Email: informasi.ppsdmkebtke@esdm.go.id';
        excelHeader.push(row3);
        
        excelHeader.push(Array(numColumns).fill(null)); // Baris 4 (Pemisah)
        // --- Akhir Header ---

        const fullData = [...excelHeader, tableHeader, ...tableData];
        const worksheet = XLSX.utils.aoa_to_sheet(fullData);

        // --- AWAL PERBAIKAN MERGE ---
        const merges = [];
        const leftMergeSpan = 3; 
        const leftMergeEndCol = Math.min(leftMergeSpan - 1, numColumns - 1);

        // Merge Kiri (A-C)
        merges.push({ s: { r: 0, c: 0 }, e: { r: 0, c: leftMergeEndCol } }); // A1
        merges.push({ s: { r: 1, c: 0 }, e: { r: 1, c: leftMergeEndCol } }); // A2
        
        // ** HAPUS MERGE KANAN **
        // Merges untuk header kanan dihapus agar teks bisa rata kanan di sel terakhir.

        // Merges Alamat & Kontak
        merges.push({ s: { r: 2, c: 0 }, e: { r: 2, c: Math.min(numColumns - 1, 4) } }); // A3
        merges.push({ s: { r: 3, c: 0 }, e: { r: 3, c: Math.min(numColumns - 1, 5) } }); // A4
            
        worksheet['!merges'] = merges;
        // --- AKHIR PERBAIKAN MERGE ---
        
        // --- Style (Sudah Benar) ---
        const styleOrgTitle = { font: { sz: 12, bold: true }, alignment: { horizontal: 'left', vertical: 'center' } };
        const styleOrgSubtitle = { font: { sz: 10 }, alignment: { horizontal: 'left', vertical: 'center' } };
        const styleOrgInfo = { font: { sz: 8 }, alignment: { horizontal: 'left', vertical: 'center' } };
        const styleHeaderTitle = { font: { sz: 14, bold: true }, alignment: { horizontal: 'right', vertical: 'center' } }; 
        const styleHeaderSubtitle = { font: { sz: 10 }, alignment: { horizontal: 'right', vertical: 'center' } }; 
        const lineStyle = { border: { bottom: { style: 'thin', color: { rgb: "000000" } } } };
        
        const applyStyle = (r: number, c: number, style: any) => { 
            const cellAddress = XLSX.utils.encode_cell({ r, c }); 
            if (!worksheet[cellAddress]) worksheet[cellAddress] = {}; 
            worksheet[cellAddress].s = style; 
        };

        applyStyle(0, 0, styleOrgTitle); 
        applyStyle(1, 0, styleOrgSubtitle); 
        applyStyle(2, 0, styleOrgInfo); 
        applyStyle(3, 0, styleOrgInfo);
        applyStyle(0, numColumns - 1, styleHeaderTitle); // Style Kanan
        applyStyle(1, numColumns - 1, styleHeaderSubtitle); // Style Kanan
        for (let i = 0; i < numColumns; i++) { 
            applyStyle(4, i, lineStyle); 
        } 
        // --- Akhir Style ---
        
        // ========================================================================
        // --- AWAL PERBAIKAN LEBAR KOLOM ---
        const colWidths = tableHeader.map((h, i) => {
            if (i === 0) {
                return { wch: 20 }; // Kolom "Nomor Kamar"
            }
            // Kolom tanggal, buat lebar 30 untuk memuat teks status
            return { wch: 30 }; 
        });
        worksheet["!cols"] = colWidths;
        // --- AKHIR PERBAIKAN LEBAR KOLOM ---
        // ========================================================================
        
        const workbook = XLSX.utils.book_new(); 
        XLSX.utils.book_append_sheet(workbook, worksheet, "Ketersediaan Kamar");
        const fileName = `Data Ketersediaan Kamar Wisma Konservasi (${startDate} s.d. ${endDate}).xlsx`; 
        XLSX.writeFile(workbook, fileName);
    };
    // ========================================================================
    // --- AKHIR FUNGSI EXCEL ---
    // ========================================================================

    // --- RENDER BARIS RUANGAN (SUDAH BENAR) ---
    const RoomRows = ({ rooms: roomList }: { rooms: Room[] }) => (
        <>
            {roomList.map(room => (
                <React.Fragment key={room.id}>
                    <div className="grid-room-name">{room.nama_ruangan}</div>
                    {dates.map(date => {
                        const ymd = date.toISOString().slice(0, 10);
                        const statusClass = getBookingStatus(room, ymd);
                        const isClickable = statusClass === 'twin-shared-half';
                        return (
                            <div
                                key={`${room.id}-${ymd}`}
                                className={`grid-cell ${statusClass} ${isClickable ? 'clickable' : ''}`}
                                onClick={isClickable ? () => onCellClick(room.id, ymd) : undefined}
                                data-tooltip={isClickable ? `Reservasi Twin Bed (Shared) ` : getStatusTextForExport(statusClass)}
                            ></div>
                        );
                    })}
                </React.Fragment>
            ))}
        </>
    );
    // --- AKHIR RENDER BARIS ---

    return (
        <div id="admin-dashboard-wrapper" className="management-card" style={{ marginTop: '25px' }}>
            <h4 style={{ marginBottom: '20px' }}>Dashboard Ketersediaan Kamar</h4>
            <div className="title-bar" style={{padding: '15px'}}>
                <div className="controls-wrapper" style={{width: '100%', justifyContent: 'space-between'}}>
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

            <div className="grid-wrapper" style={{marginTop: '20px'}}>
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
                            <IconBed size={18} style={{ marginRight: '8px' }} /> <span>Single Bed</span>
                        </div>
                        <RoomRows rooms={singleBedRooms} />

                        <div className="grid-group-header">
                            <IconBed size={18} style={{ marginRight: '8px' }} /> <span>Twin Bed</span>
                        </div>
                        <RoomRows rooms={twinBedRooms} />
                    </div>
                ) : (
                    <div className="prompt-message">
                        <p>Silakan Pilih Rentang Tanggal untuk Melihat Ketersediaan Kamar.</p>
                    </div>
                )}
            </div>
            
            {/* --- LEGENDA (SUDAH BENAR) --- */}
            <div className="legend" style={{justifyContent: 'center', marginTop: '20px', gap: '15px'}}>
                <div className="legend-item"><span className="color-box available"></span> Tersedia</div>
                <div className="legend-item"><span className="color-box single-bed-full"></span> Reservasi Single Bed</div>
                <div className="legend-item"><span className="color-box twin-single-private"></span> Reservasi Twin Bed (Private)</div>
                <div className="legend-item"><span className="color-box twin-shared-half"></span> Reservasi Twin Bed (Shared)</div>
                <div className="legend-item"><span className="color-box twin-full"></span> Reservasi Twin Bed (Full)</div>
            </div>
            {/* --- AKHIR LEGENDA --- */}
        </div>
    );
}