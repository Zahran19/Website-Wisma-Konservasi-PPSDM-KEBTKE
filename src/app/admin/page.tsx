"use client";
import React, { useState, useEffect, useMemo, useRef } from 'react';
// --- PERUBAHAN: Impor StylesConfig ---
import Select, { StylesConfig } from 'react-select';
import * as Layout from './layout';

// --- IMPOR MODAL KONFIRMASI (BARU) ---
import ConfirmationModal from '@/components/ConfirmationModal'; // <-- BARU

// --- IMPOR IKON BARU DARI TABLER ICONS ---
import {
    IconPlus, IconPencil, IconTrash, IconBed, IconCalendarCheck,
    IconUsers, IconFileTypePdf, IconDownload, IconMinus,
    IconRotateClockwise, IconPrinter, IconDoorEnter, IconDoorExit,
    IconUser, IconListNumbers
} from '@tabler/icons-react';

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import KetersediaanDashboard from './ketersediaan';

// --- Types ---
interface FileAttachment {
    name: string;
    data: string;
}
interface Booking {
    id: number;
    id_ruangan: number;
    tanggal_mulai: string;
    tanggal_selesai: string;
    status: string;
    namaPenggunaLayanan: string;
    namaPelanggan: string;
    nomorHp: string;
    jenisIdentitas: string;
    nomorIdentitas: string;
    fileAttachment: FileAttachment | null;
    jenisLayanan: string;
    namaPelatihan: string;
    jenisPeserta: string;
    pic: string;
    bagianPokja: string;
    bulan: string;
    totalHari: number;
    jenisKamar: string;
    pembayaran: string;
    keterangan: string;
}
interface Room {
    id: number;
    nama_ruangan: string;
    tipe: 'Single Bed' | 'Twin Bed';
}
type FormData = Omit<Booking, 'id'> & { id?: number };

// --- Tipe data baru untuk react-select
type RoomOptionType = {
    value: string | number;
    label: string;
    isDisabled?: boolean;
};

const roomData: Room[] = [
    // ... (data kamar tetap sama) ...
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

// ==========================================================
// --- PERUBAHAN: opBulan dipindah ke scope global ---
// ==========================================================
const opBulan = [
    { value: 'Januari', label: 'Januari' }, { value: 'Februari', label: 'Februari' },
    { value: 'Maret', label: 'Maret' }, { value: 'April', label: 'April' },
    { value: 'Mei', label: 'Mei' }, { value: 'Juni', label: 'Juni' },
    { value: 'Juli', label: 'Juli' }, { value: 'Agustus', label: 'Agustus' },
    { value: 'September', label: 'September' }, { value: 'Oktober', label: 'Oktober' },
    { value: 'November', label: 'November' }, { value: 'Desember', label: 'Desember' },
];
// --- AKHIR PERUBAHAN ---

// === Booking Modal Component ===
// ... (Kode BookingModal Anda tidak berubah)
interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (booking: FormData) => void;
    booking: Booking | null;
    rooms: Room[];
    // ==========================================================
    // --- PERUBAHAN: Tambahkan prop 'bookings' ---
    // ==========================================================
    bookings: Booking[];
}

// ==========================================================
// --- PERUBAHAN: Terima prop 'bookings' ---
// ==========================================================
const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, onSave, booking, rooms, bookings }) => {
    const getInitialFormData = (): FormData => ({
        id_ruangan: 0, tanggal_mulai: '', tanggal_selesai: '', status: '', namaPenggunaLayanan: '',
        namaPelanggan: '', nomorHp: '', jenisIdentitas: '', nomorIdentitas: '', fileAttachment: null,
        jenisLayanan: '', namaPelatihan: '', jenisPeserta: '', pic: '', bagianPokja: '', bulan: '',
        totalHari: 0, jenisKamar: '', pembayaran: '', keterangan: ''
    });

    const [formData, setFormData] = useState<FormData>(getInitialFormData());
    const [availableRooms, setAvailableRooms] = useState<Room[]>(rooms);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const opJenisIdentitas = [
        { value: 'KTP', label: 'KTP' },
        { value: 'SIM', label: 'SIM' },
        { value: 'Paspor', label: 'Paspor' },
        { value: 'NIP', label: 'NIP' },
    ];
    const opJenisLayanan = [
        { value: 'Peserta Pelatihan', label: 'Peserta Pelatihan' },
        { value: 'Peserta Sertifikasi', label: 'Peserta Sertifikasi' },
        { value: 'Panitia', label: 'Panitia' },
    ];
    const opJenisPeserta = [
        { value: 'Masyarakat', label: 'Masyarakat' },
        { value: 'Industri', label: 'Industri' },
        { value: 'ASN', label: 'ASN' },
    ];
    
    // ==========================================================
    // --- PERUBAHAN: Definisi opBulan dihapus dari sini ---
    // ==========================================================
    // const opBulan = [ ... ]; // <-- DIHAPUS, KARENA SUDAH GLOBAL

    const opJenisKamar = [
        { value: 'Single', label: 'Single' },
        { value: 'Twin', label: 'Twin' },
        { value: 'Triple', label: 'Triple' }, // <--- PERUBAHAN: Tambah Triple
    ];
    const opStatus = [
        { value: 'Reservasi Single Bed', label: 'Reservasi Single Bed' },
        { value: 'Reservasi Twin Bed (Private)', label: 'Reservasi Twin Bed (Private)' },
        { value: 'Reservasi Twin Bed (Shared)', label: 'Reservasi Twin Bed (Shared)' },
        { value: 'Reservasi Twin Bed (Full)', label: 'Reservasi Twin Bed (Full)' },
        { value: 'Reservasi Triple Bed (Full)', label: 'Reservasi Triple Bed (Full)' }, // <--- PERUBAHAN: Tambah Status Triple
    ];

    const filteredOpStatus = useMemo(() => {
        const jenis = formData.jenisKamar;
        if (jenis === 'Single') {
            return opStatus.filter(opt => opt.value === 'Reservasi Single Bed');
        }
        if (jenis === 'Twin') {
            return opStatus.filter(opt => opt.value !== 'Reservasi Single Bed' && opt.value !== 'Reservasi Triple Bed (Full)');
        }
        // --- PERUBAHAN: Logika untuk Triple ---
        if (jenis === 'Triple') {
            return opStatus.filter(opt => opt.value === 'Reservasi Triple Bed (Full)');
        }
        return [];
    }, [formData.jenisKamar]);

    // ==========================================================
    // --- PERUBAHAN: Tambahkan style untuk Opsi Nonaktif ---
    // ==========================================================
    const reactSelectStyles: StylesConfig<any, false> = {
        control: (baseStyles: any, state: any) => ({
            ...baseStyles,
            minHeight: '48px',
            borderColor: state.isFocused ? 'var(--secondary-color)' : '#ccc',
            boxShadow: state.isFocused ? '0 0 0 3px var(--secondary-color-glow)' : 'none',
            '&:hover': {
                borderColor: state.isFocused ? 'var(--secondary-color)' : '#ccc',
            },
        }),
        menu: (baseStyles: any) => ({
            ...baseStyles,
            zIndex: 1051,
        }),
        // --- STYLE BARU UNTUK OPSI ---
        option: (baseStyles, state) => ({
            ...baseStyles,
            color: state.isDisabled ? '#999' : '#333',
            cursor: state.isDisabled ? 'not-allowed' : 'default',
            backgroundColor: state.isDisabled ? '#f5f5f5' : (state.isFocused ? '#f0f0f0' : 'white'),
            '&:hover': {
                backgroundColor: state.isDisabled ? '#f5f5f5' : '#e9ecef',
            }
        }),
    };

    useEffect(() => { if (booking) { const mapped: FormData = { ...getInitialFormData(), ...booking }; setFormData(mapped); } else { setFormData(getInitialFormData()); } }, [booking, isOpen]);
    useEffect(() => { const { tanggal_mulai, tanggal_selesai } = formData; if (tanggal_mulai && tanggal_selesai) { const startDate = new Date(tanggal_mulai); const endDate = new Date(tanggal_selesai); if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime())) { if (endDate > startDate) { const diffTime = endDate.getTime() - startDate.getTime(); const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); setFormData(prev => ({ ...prev, totalHari: diffDays })); } else { setFormData(prev => ({ ...prev, totalHari: 0 })); } } } }, [formData.tanggal_mulai, formData.tanggal_selesai]);
    useEffect(() => {
        if (formData.jenisKamar) {
            // --- PERUBAHAN: Logika filter room ---
            // Jika Triple, gunakan tipe 'Twin Bed' (karena nomor kamarnya sama dengan Twin)
            const searchType = formData.jenisKamar === 'Single' ? 'Single Bed' : 'Twin Bed';
            const filtered = rooms.filter(room => room.tipe === searchType);
            setAvailableRooms(filtered);

            // ==========================================================
            // --- PERUBAHAN: Cek validitas kamar yg dipilih ---
            // ==========================================================
            const selectedRoom = filtered.find(r => r.id === formData.id_ruangan);
            if (!selectedRoom) {
                setFormData(prev => ({ ...prev, id_ruangan: 0 }));
            }
            // --- AKHIR PERUBAHAN ---

        } else {
            setAvailableRooms(rooms);
        }
    }, [formData.jenisKamar, rooms, formData.id_ruangan]); // Tambahkan formData.id_ruangan

    const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); onSave(formData); };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const newState = { ...prev, [name]: value };
            if (name === 'tanggal_mulai' && value) {
                try {
                    const parts = value.split('-');
                    if (parts.length === 3) {
                        const monthIndex = parseInt(parts[1], 10) - 1; 
                        if (opBulan[monthIndex]) { // <-- Menggunakan opBulan global
                            newState.bulan = opBulan[monthIndex].value; 
                        }
                    }
                } catch (error) {
                    console.error("Gagal parse tanggal untuk set bulan:", value, error);
                }
            }

            // ==========================================================
            // --- PERUBAHAN: Reset id_ruangan jika dependensi berubah ---
            // ==========================================================
            if (['jenisKamar', 'tanggal_mulai', 'tanggal_selesai', 'status'].includes(name)) {
                newState.id_ruangan = 0;
            }
            // --- AKHIR PERUBAHAN ---


            if (name === 'jenisKamar') {
                newState.id_ruangan = 0; 
                if (value === 'Single') {
                    newState.status = 'Reservasi Single Bed';
                } else if (value === 'Twin') {
                    if (newState.status === 'Reservasi Single Bed' || newState.status === 'Reservasi Triple Bed (Full)') {
                        newState.status = '';
                    }
                } else if (value === 'Triple') { // <--- PERUBAHAN: Logika Triple
                    newState.status = 'Reservasi Triple Bed (Full)';
                } else {
                    newState.status = '';
                }
            }
            return newState;
        });
    };

    const handleSelectChange = (name: string, selectedOption: { value: string | number, label: string } | null) => {
        const syntheticEvent = {
            target: {
                name: name,
                value: selectedOption ? selectedOption.value : ''
            }
        } as React.ChangeEvent<HTMLSelectElement>;
        handleInputChange(syntheticEvent);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file) {
            const reader = new FileReader();
            reader.onload = (loadEvent) => {
                if (loadEvent.target?.result) {
                    setFormData(prev => ({ ...prev, fileAttachment: { name: file.name, data: loadEvent.target!.result as string } }));
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveFile = () => {
        setFormData(prev => ({ ...prev, fileAttachment: null }));
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    // ==========================================================
    // --- PERUBAHAN: Logika Validasi 'opNomorKamar' ---
    // ==========================================================
    const opNomorKamar: RoomOptionType[] = useMemo(() => {
        const { tanggal_mulai: start, tanggal_selesai: end, status } = formData;
        const currentBookingId = booking?.id; // ID booking yg sedang diedit

        // Jangan lakukan apa-apa jika tanggal tidak lengkap atau jenis kamar tidak dipilih
        if (!start || !end || !formData.jenisKamar) {
            return availableRooms.map(room => ({
                value: room.id,
                label: room.nama_ruangan,
                isDisabled: true // Nonaktifkan jika tanggal/jenis kamar belum diisi
            }));
        }

        // 1. Buat peta okupansi
        const occupancyMap = new Map<number, number>(); // Map<roomId, occupantCount>
        bookings.forEach(existingBooking => {
            // Jangan cek data terhadap dirinya sendiri saat edit
            if (existingBooking.id === currentBookingId) {
                return;
            }

            // Cek tumpang tindih tanggal
            // (StartA < EndB) && (EndA > StartB)
            const isOverlapping = (start < existingBooking.tanggal_selesai) && (end > existingBooking.tanggal_mulai);
            
            if (isOverlapping) {
                const count = occupancyMap.get(existingBooking.id_ruangan) || 0;
                occupancyMap.set(existingBooking.id_ruangan, count + 1);
            }
        });

        // 2. Buat opsi dropdown berdasarkan peta okupansi
        return availableRooms.map(room => {
            const occupants = occupancyMap.get(room.id) || 0;
            let isDisabled = false;

            if (room.tipe === 'Single Bed') {
                // Kamar single penuh jika sudah ada >= 1
                if (occupants >= 1) isDisabled = true;
            } 
            else if (room.tipe === 'Twin Bed') {
                // Status yg mengizinkan sharing (Shared/Full)
                if (status === 'Reservasi Twin Bed (Shared)' || status === 'Reservasi Twin Bed (Full)') {
                    // Kamar penuh jika sudah ada 2
                    if (occupants >= 2) isDisabled = true;
                } 
                // Status Private, butuh kamar kosong
                else if (status === 'Reservasi Twin Bed (Private)') {
                    // Kamar harus kosong
                    if (occupants >= 1) isDisabled = true;
                }
                // --- PERUBAHAN: Logika Triple ---
                // Status Triple Bed (Full), butuh kamar kosong (karena extra bed)
                else if (status === 'Reservasi Triple Bed (Full)') {
                     // Kamar harus kosong (atau sesuaikan jika boleh sharing, tapi biasanya full)
                     // Asumsi Triple Bed = Twin Bed + Extra Bed -> Full 1 kamar
                     if (occupants >= 1) isDisabled = true;
                }
                // Jika status belum dipilih, anggap butuh kamar kosong
                else {
                    if (occupants >= 1) isDisabled = true;
                }
            }

            return {
                value: room.id,
                label: room.nama_ruangan,
                isDisabled: isDisabled
            };
        });
        
    }, [
        formData.tanggal_mulai, 
        formData.tanggal_selesai, 
        formData.status, 
        formData.jenisKamar, 
        availableRooms, 
        bookings, 
        booking
    ]);
    // --- AKHIR PERUBAHAN ---

    return (
        <div className={`modal ${isOpen ? 'show' : ''}`}>
            <div className="modal-content large">
                <div className="modal-header">
                    <h4 id="modalTitle">{booking?.id ? 'Edit Reservasi' : 'Tambah Reservasi'}</h4>
                    <button type="button" className="close-button" onClick={onClose}>&times;</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="modal-body">
                        <div className="form-grid">
                            <div className="form-column">
                                <div className="form-group"><label>Nama Pengguna Layanan</label><input type="text" name="namaPenggunaLayanan" className="form-control" value={formData.namaPenggunaLayanan} onChange={handleInputChange} required /></div>
                                <div className="form-group"><label>Nama Pelanggan</label><input type="text" name="namaPelanggan" className="form-control" value={formData.namaPelanggan} onChange={handleInputChange} required /></div>
                                <div className="form-group"><label>Nomor HP</label><input type="tel" name="nomorHp" className="form-control" value={formData.nomorHp} onChange={handleInputChange} required /></div>
                                <div className="form-group">
                                    <label>Jenis Identitas</label>
                                    {/* --- PERUBAHAN DI SINI --- */}
                                    <Select name="jenisIdentitas" options={opJenisIdentitas} styles={reactSelectStyles} placeholder="Pilih Jenis Identitas" value={opJenisIdentitas.find(opt => opt.value === formData.jenisIdentitas) || null} onChange={(opt) => handleSelectChange('jenisIdentitas', opt)} isSearchable={false} />
                                    <input tabIndex={-1} autoComplete="off" style={{ opacity: 0, height: 0, position: 'absolute', pointerEvents: 'none' }} value={formData.jenisIdentitas} onChange={() => { }} required />
                                </div>
                                <div className="form-group"><label>Nomor Identitas</label><input type="text" name="nomorIdentitas" className="form-control" value={formData.nomorIdentitas} onChange={handleInputChange} required /></div>
                                <div className="form-group">
                                    <label>File Attachment</label>
                                    {formData.fileAttachment ? (
                                        <div className="file-attachment-info">
                                            <span>{formData.fileAttachment.name}</span>
                                            <button type="button" className="btn-remove-file" onClick={handleRemoveFile} title="Hapus file"><IconTrash size={16} /></button>
                                        </div>
                                    ) : (<input type="file" name="fileAttachment" ref={fileInputRef} className="form-control" onChange={handleFileChange} accept="image/*,application/pdf" />)}
                                </div>
                                <div className="form-group">
                                    <label>Jenis Layanan</label>
                                    {/* --- PERUBAHAN DI SINI --- */}
                                    <Select name="jenisLayanan" options={opJenisLayanan} styles={reactSelectStyles} placeholder="Pilih Jenis Layanan" value={opJenisLayanan.find(opt => opt.value === formData.jenisLayanan) || null} onChange={(opt) => handleSelectChange('jenisLayanan', opt)} isSearchable={false} />
                                    <input tabIndex={-1} autoComplete="off" style={{ opacity: 0, height: 0, position: 'absolute', pointerEvents: 'none' }} value={formData.jenisLayanan} onChange={() => { }} required />
                                </div>
                                <div className="form-group"><label>Nama Pelatihan/Sertifikasi</label><input type="text" name="namaPelatihan" className="form-control" value={formData.namaPelatihan} onChange={handleInputChange} /></div>
                                <div className="form-group">
                                    <label>Jenis Peserta</label>
                                    {/* --- PERUBAHAN DI SINI --- */}
                                    <Select name="jenisPeserta" options={opJenisPeserta} styles={reactSelectStyles} placeholder="Pilih Jenis Peserta" value={opJenisPeserta.find(opt => opt.value === formData.jenisPeserta) || null} onChange={(opt) => handleSelectChange('jenisPeserta', opt)} isSearchable={false} />
                                    <input tabIndex={-1} autoComplete="off" style={{ opacity: 0, height: 0, position: 'absolute', pointerEvents: 'none' }} value={formData.jenisPeserta} onChange={() => { }} required />
                                </div>
                                <div className="form-group"><label>Tanggal Check In</label><input type="date" name="tanggal_mulai" className="form-control" value={formData.tanggal_mulai} onChange={handleInputChange} required /></div>
                            </div>
                            <div className="form-column">
                                <div className="form-group"><label>PIC</label><input type="text" name="pic" className="form-control" value={formData.pic} onChange={handleInputChange} /></div>
                                <div className="form-group"><label>Bagian/Pokja</label><input type="text" name="bagianPokja" className="form-control" value={formData.bagianPokja} onChange={handleInputChange} /></div>
                                <div className="form-group">
                                    <label>Bulan</label>
                                    <input type="text" name="bulan" className="form-control" value={formData.bulan} readOnly required placeholder="" />
                                </div>
                                <div className="form-group"><label>Total Hari</label><input type="number" name="totalHari" className="form-control" value={formData.totalHari} readOnly required /></div>
                                <div className="form-group">
                                    <label>Jenis Kamar</label>
                                    {/* --- PERUBAHAN DI SINI --- */}
                                    <Select name="jenisKamar" options={opJenisKamar} styles={reactSelectStyles} placeholder="Pilih Jenis Kamar" value={opJenisKamar.find(opt => opt.value === formData.jenisKamar) || null} onChange={(opt) => handleSelectChange('jenisKamar', opt)} isSearchable={false} />
                                    <input tabIndex={-1} autoComplete="off" style={{ opacity: 0, height: 0, position: 'absolute', pointerEvents: 'none' }} value={formData.jenisKamar} onChange={() => { }} required />
                                </div>
                                <div className="form-group">
                                    <label>Nomor Kamar</label>
                                    {/* ========================================================== */}
                                    {/* --- PERUBAHAN: Logika 'isDisabled' dan 'placeholder' baru --- */}
                                    {/* ========================================================== */}
                                    <Select 
                                        name="id_ruangan" 
                                        options={opNomorKamar} 
                                        styles={reactSelectStyles} 
                                        placeholder={!formData.jenisKamar ? "Pilih Jenis Kamar Dahulu" : (!formData.tanggal_mulai || !formData.tanggal_selesai ? "Pilih Tanggal Dahulu" : "Pilih Nomor Kamar")} 
                                        value={opNomorKamar.find(opt => opt.value === formData.id_ruangan) || null} 
                                        onChange={(selectedOption) => { setFormData(prev => ({ ...prev, id_ruangan: selectedOption ? Number(selectedOption.value) : 0 })); }} 
                                        isDisabled={!formData.jenisKamar || !formData.tanggal_mulai || !formData.tanggal_selesai} 
                                        isSearchable={false} 
                                    />
                                    <input tabIndex={-1} autoComplete="off" style={{ opacity: 0, height: 0, position: 'absolute', pointerEvents: 'none' }} value={formData.id_ruangan === 0 ? '' : formData.id_ruangan} onChange={() => { }} required />
                                </div>
                                <div className="form-group">
                                    <label>Pembayaran (Rp)</label>
                                    <input type="number" name="pembayaran" className="form-control" value={formData.pembayaran} onChange={handleInputChange} placeholder="Masukkan Nominal Pembayaran" min="0" />
                                </div>
                                <div className="form-group"><label>Keterangan</label><input type="text" name="keterangan" className="form-control" value={formData.keterangan} onChange={handleInputChange} /></div>
                                <div className="form-group">
                                    <label>Status</label>
                                    {/* --- PERUBAHAN DI SINI --- */}
                                    <Select name="status" options={filteredOpStatus} styles={reactSelectStyles} placeholder={!formData.jenisKamar ? "Pilih Status Kamar" : "Pilih Status Kamar"} value={filteredOpStatus.find(opt => opt.value === formData.status) || null} onChange={(opt) => handleSelectChange('status', opt)} isDisabled={!formData.jenisKamar} isSearchable={false} />
                                    <input tabIndex={-1} autoComplete="off" style={{ opacity: 0, height: 0, position: 'absolute', pointerEvents: 'none' }} value={formData.status} onChange={() => { }} required />
                                </div>
                                <div className="form-group"><label>Tanggal Check Out</label><input type="date" name="tanggal_selesai" className="form-control" value={formData.tanggal_selesai} onChange={handleInputChange} min={formData.tanggal_mulai} required /></div>
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>Batal</button>
                        <button type="submit" className="btn btn-primary">Simpan</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


// === Komponen Lain (StatCard, ImagePreviewModal, PdfPreviewModal, dll tetap sama) ===
const StatCard: React.FC<{ icon: React.ReactNode; value: string | number; label: string; color: string }> = ({ icon, value, label, color }) => ( <div className="stat-card"><div className={`stat-card-icon ${color}`}>{icon}</div><div className="stat-card-info"><h4>{value}</h4><p>{label}</p></div></div>);
const ImagePreviewModal: React.FC<{ file: { src: string; name: string } | null; onClose: () => void; }> = ({ file, onClose }) => { const [zoom, setZoom] = useState(1); const [rotation, setRotation] = useState(0); useEffect(() => { if (file) { setZoom(1); setRotation(0); } }, [file]); if (!file) return null; const handleZoomIn = () => setZoom(prev => prev + 0.1); const handleZoomOut = () => setZoom(prev => (prev > 0.2 ? prev - 0.1 : 0.1)); const handleRotate = () => setRotation(prev => (prev + 90) % 360); const handlePrint = () => { const printWindow = window.open('', '_blank'); if (printWindow) { printWindow.document.write(`<html><head><title>${file.name}</title></head><body style="margin: 0;"><img src="${file.src}" style="max-width: 100%;" /></body></html>`); printWindow.document.close(); printWindow.focus(); setTimeout(() => { printWindow.print(); printWindow.close(); }, 250); } }; const toolbarStyle: React.CSSProperties = { backgroundColor: '#333', color: 'white', padding: '8px 15px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', }; const buttonStyle: React.CSSProperties = { background: 'none', border: 'none', color: 'white', cursor: 'pointer', fontSize: '16px', margin: '0 8px', display: 'flex', alignItems: 'center' }; const fileNameStyle: React.CSSProperties = { flexGrow: 1, textAlign: 'left', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', }; return ( <div className="image-preview-modal" onClick={onClose}> <div className="pdf-preview-content" style={{ display: 'flex', flexDirection: 'column' }} onClick={(e) => e.stopPropagation()}> <div style={toolbarStyle}> <span style={fileNameStyle} title={file.name}>{file.name}</span> <div className="controls"> <button style={buttonStyle} onClick={handleZoomOut} title="Zoom Out"><IconMinus size={20} /></button> <span>{`${Math.round(zoom * 100)}%`}</span> <button style={buttonStyle} onClick={handleZoomIn} title="Zoom In"><IconPlus size={20} /></button> <button style={buttonStyle} onClick={handleRotate} title="Rotate"><IconRotateClockwise size={20} /></button> </div> <div className="actions" style={{ flexGrow: 1, textAlign: 'right' }}> <a href={file.src} download={file.name} style={buttonStyle} title="Download"> <IconDownload size={20} /> </a> <button style={buttonStyle} onClick={handlePrint} title="Print"><IconPrinter size={20} /></button> </div> </div> <div style={{ flex: 1, overflow: 'auto', background: '#525252', textAlign: 'center', padding: '10px' }}> <img src={file.src} alt="Image Preview" style={{ transition: 'transform 0.2s', transform: `scale(${zoom}) rotate(${rotation}deg)`, maxWidth: '100%', maxHeight: '100%', }} /> </div> </div> </div> ); };
const PdfPreviewModal: React.FC<{ file: { src: string; name: string } | null; onClose: () => void; }> = ({ file, onClose }) => { if (!file) return null; return ( <div className="image-preview-modal" onClick={onClose}> <div className="pdf-preview-content" onClick={(e) => e.stopPropagation()}> <div className="pdf-header"> <span>{file.name}</span> </div> <embed src={file.src} type="application/pdf" width="100%" height="100%" /> </div> </div> ); };

// === FUNGSI YANG DIPERBAIKI ===
async function saveFileWithDialog(dataUrl: string, fileName: string) {
    if (!(window as any).showSaveFilePicker) {
        alert("Browser Anda tidak mendukung fitur 'Save As'. File akan diunduh secara otomatis.");
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        return;
    }
    try {
        const mimeType = dataUrl.substring(dataUrl.indexOf(':') + 1, dataUrl.indexOf(';'));
        const extension = fileName.substring(fileName.lastIndexOf('.'));
        const pickerOpts = {
            suggestedName: fileName,
            types: [
                {
                    description: `${extension.toUpperCase().slice(1)} File`,
                    accept: { [mimeType]: [extension], },
                },
            ],
        };
        const response = await fetch(dataUrl);
        const blob = await response.blob();
        
        // --- PERBAIKAN DI SINI ---
        // Nama fungsi yang benar adalah 'showSaveFilePicker'
        const fileHandle = await (window as any).showSaveFilePicker(pickerOpts); 
        // --- AKHIR PERBAIKAN ---

        const writableStream = await fileHandle.createWritable();
        await writableStream.write(blob);
        await writableStream.close();
    } catch (error: any) {
        if (error.name === 'AbortError') {
            console.log("Proses penyimpanan file dibatalkan oleh pengguna.");
        } else {
            console.error("Terjadi error saat mencoba menyimpan file:", error);
        }
    }
}
// === AKHIR FUNGSI YANG DIPERBAIKI ===

const AttachmentCell: React.FC<{ attachment: FileAttachment | null; }> = ({ attachment }) => { if (!attachment) { return <>Tidak ada</>; } const handleSaveClick = (e: React.MouseEvent) => { e.preventDefault(); if (attachment) { saveFileWithDialog(attachment.data, attachment.name); } }; return ( <a href="#" onClick={handleSaveClick} className="attachment-link" title={`Simpan sebagai ${attachment.name}`} > {attachment.name} </a> ); };
const useAdminFallback = () => ({ activeContent: 'home' });


// === Main Component (PERBAIKAN FINAL) ===
export default function AdminDashboardPage() {
    const useAdmin = (Layout as any).useAdmin || useAdminFallback;
    const { activeContent } = useAdmin();
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBooking, setEditingBooking] = useState<Booking | null>(null);
    const [previewImage, setPreviewImage] = useState<{ src: string; name: string } | null>(null);
    const [previewPdf, setPreviewPdf] = useState<{ src: string; name: string } | null>(null);

    // ==========================================================
    // --- PENAMBAHAN BARU: State untuk filter bulan ---
    // ==========================================================
    const [selectedMonthFilter, setSelectedMonthFilter] = useState<string>(''); // '' = 'Semua Bulan'
    
    // --- STATE MODAL KONFIRMASI (BARU) ---
    const [modalState, setModalState] = useState({
        isOpen: false,
        message: '',
        title: undefined as string | undefined,
        type: 'alert' as 'alert' | 'confirm',
        onConfirm: undefined as (() => void) | undefined,
    }); // <-- BARU

    // --- FUNGSI TUTUP MODAL (BARU) ---
    const closeModal = () => {
        setModalState({ ...modalState, isOpen: false });
    }; // <-- BARU


    // --- PERBAIKAN 1: State isClient (Untuk Mencegah Mismatch Awal) ---
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    useEffect(() => {
        try { const raw = localStorage.getItem('roomBookings'); if (raw) { setBookings(JSON.parse(raw) as Booking[]); } } catch (err) { console.error('Failed to parse bookings from localStorage', err); setBookings([]); }
    }, []); 

    // ... (Semua fungsi helper Anda tetap di sini)
    const updateAndSaveBookings = (newBookings: Booking[]) => {
        setBookings(newBookings);
        try { localStorage.setItem('roomBookings', JSON.stringify(newBookings)); } catch (err) { console.error('Failed to save bookings to localStorage', err); }
    };

    // ==========================================================
    // --- PERUBAHAN: Logika 'dashboardStats' Baru ---
    // ==========================================================
    const dashboardStats = useMemo(() => {
        const totalRooms = roomData.length;
        const singleRoomsCount = roomData.filter(r => r.tipe === 'Single Bed').length;
        const twinRoomsCount = roomData.filter(r => r.tipe === 'Twin Bed').length;
        const totalReservations = bookings.length;
        const todayStr = new Date().toISOString().slice(0, 10);
        
        const occupiedRoomIds = new Set<number>();
        bookings.forEach(booking => {
            if (todayStr >= booking.tanggal_mulai && todayStr < booking.tanggal_selesai) {
                occupiedRoomIds.add(booking.id_ruangan);
            }
        });
        
        const occupiedToday = occupiedRoomIds.size;
        const availableToday = totalRooms - occupiedToday;

        // --- INI ADALAH LOGIKA BARU SESUAI PERMINTAAN ---
        // Kita hitung berdasarkan jumlah orang yang sebenarnya,
        // di mana "Full" = 1, "Shared" = 1, "Private" = 1,
        // TAPI kita tambahkan 1 jika ada pasangan di kamar yg sama.
        
        let twinReservationCount = 0;
        const processedBookingIds = new Set<number>();
        const twinBookings = bookings.filter(b => b.jenisKamar === 'Twin');

        // Helper function untuk cek tumpang tindih
        const checkOverlap = (b1: Booking, b2: Booking) => {
            return (b1.tanggal_mulai < b2.tanggal_selesai) && (b1.tanggal_selesai > b2.tanggal_mulai);
        };

        twinBookings.forEach(b1 => {
            // Jika booking ini sudah diproses sebagai "pasangan", lewati
            if (processedBookingIds.has(b1.id)) {
                return;
            }

            // Setiap booking twin (Private, Shared, Full) dihitung sebagai 1
            // Ini sesuai permintaan "Full... 1 orang... terhitung 1"
            twinReservationCount += 1;
            processedBookingIds.add(b1.id);

            // Status 'Private' tidak bisa punya pasangan
            if (b1.status === 'Reservasi Twin Bed (Private)') {
                return;
            }

            // Sekarang, cari "pasangan" untuk b1
            // (Shared atau Full bisa berpasangan)
            for (const b2 of twinBookings) {
                if (processedBookingIds.has(b2.id)) {
                    continue; // b2 sudah diproses
                }
                
                // Pasangan harus di kamar yg sama, statusnya bukan Private, dan tanggalnya tumpang tindih
                if (b1.id_ruangan === b2.id_ruangan &&
                    b2.status !== 'Reservasi Twin Bed (Private)' &&
                    checkOverlap(b1, b2)) 
                {
                    // Kita temukan pasangan!
                    // Tambah 1 ke hitungan (total jadi 2 untuk pasangan ini)
                    // "setelah terinput 2 orang baru terhitung 2"
                    twinReservationCount += 1;
                    processedBookingIds.add(b2.id); // Tandai b2 sdh diproses
                    break; // b1 sudah dapat pasangan, berhenti mencari
                }
            }
        });
        // --- AKHIR LOGIKA BARU ---

        return {
            totalRooms, singleRoomsCount, twinRoomsCount, totalReservations,
            availableToday, occupiedToday,
            singleReservations: bookings.filter(b => b.jenisKamar === 'Single').length,
            // --- Menggunakan variabel baru untuk 'doubleReservations' ---
            doubleReservations: twinReservationCount
        };
    }, [bookings]);
    // ==========================================================
    // --- AKHIR BLOK KODE YANG DIGANTI ---
    // ==========================================================
    
    // ==========================================================
    // --- PENAMBAHAN BARU: Opsi & Style untuk filter ---
    // ==========================================================
    const filterMonthOptions = [
        { value: '', label: 'Semua Bulan' },
        ...opBulan
    ];

    // ==========================================================
    // --- PERUBAHAN: Mengubah warna border filter jadi abu-abu & Logic sama seperti modal ---
    // ==========================================================
    const filterSelectStyles: StylesConfig<any, false> = {
        // --- PERUBAHAN UTAMA DI SINI: CONTAINER MEMEGANG WIDTH 240PX ---
        container: (baseStyles) => ({
            ...baseStyles,
            width: '240px', // <--- LEBAR FIX DI SINI
            flexShrink: 0,
        }),
        // --------------------------------------------------------------
        control: (baseStyles: any, state: any) => ({
            ...baseStyles,
            minHeight: '42px',
            width: '100%', // <--- CONTROL MENGIKUTI CONTAINER
            fontSize: '14px',
            // --- UBAH WARNA JADI ABU-ABU ---
            borderColor: state.isFocused ? '#6c757d' : '#ced4da', // Abu-abu
            boxShadow: state.isFocused ? '0 0 0 3px rgba(108, 117, 125, 0.25)' : 'none', // Efek fokus abu-abu dengan glow 3px
            '&:hover': {
                borderColor: state.isFocused ? '#6c757d' : '#a0a0a0',
            },
            // --------------------------------
        }),
        menu: (baseStyles: any) => ({
            ...baseStyles,
            zIndex: 100,
            fontSize: '14px',
            width: '100%', // <--- MENU MENGIKUTI CONTAINER
            minWidth: 'unset', // Mencegah min-width bawaan
        }),
        // --- TAMBAHAN: STYLE OPTION (Agar sorotan juga abu-abu, bukan biru) ---
        option: (baseStyles, state) => ({
            ...baseStyles,
            color: state.isDisabled ? '#999' : '#333',
            cursor: state.isDisabled ? 'not-allowed' : 'default',
            backgroundColor: state.isDisabled ? '#f5f5f5' : (state.isFocused ? '#f0f0f0' : 'white'), // Abu-abu muda saat disorot
            '&:hover': {
                backgroundColor: state.isDisabled ? '#f5f5f5' : '#e9ecef',
            }
        }),
    };

    // ==========================================================
    // --- PENAMBAHAN BARU: Memo untuk memfilter data ---
    // ==========================================================
    const filteredBookings = useMemo(() => {
        if (!selectedMonthFilter) {
            return bookings; // Jika tidak ada filter, tampilkan semua
        }
        return bookings.filter(booking => booking.bulan === selectedMonthFilter);
    }, [bookings, selectedMonthFilter]);
    // --- AKHIR PENAMBAHAN BARU ---


    const formatRupiah = (value: string | number): string => {
        const numberValue = Number(value) || 0;
        if (numberValue === 0) return '-';
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(numberValue);
    };
    const handleOpenModal = (booking: Booking | null) => { setEditingBooking(booking); setIsModalOpen(true); };
    const handleCloseModal = () => { setIsModalOpen(false); setEditingBooking(null); };
    const handleSaveBooking = (bookingData: FormData) => {
        let updatedBookings: Booking[];
        if (bookingData.id) {
            updatedBookings = bookings.map(b => (b.id === bookingData.id ? { ...b, ...bookingData } as Booking : b));
        } else {
            const newBooking: Booking = { ...bookingData, id: Date.now() } as Booking;
            updatedBookings = [...bookings, newBooking];
        }
        updateAndSaveBookings(updatedBookings);
        handleCloseModal();
    };

    // --- FUNGSI HAPUS (DIPERBARUI) ---
    const handleDeleteBooking = (id: number) => {
        // Ganti window.confirm dengan setModalState
        setModalState({
            isOpen: true,
            message: 'Apakah Anda Yakin ingin Menghapus Data Ini?',
            title: 'Konfirmasi Hapus',
            type: 'confirm', // 'confirm' akan menampilkan tombol OK dan Batal
            onConfirm: () => {
                // Logika ini akan dijalankan saat admin menekan "OK"
                const updatedBookings = bookings.filter(b => b.id !== id); 
                updateAndSaveBookings(updatedBookings);
            }
        });
    }; // <-- DIPERBARUI

    const handleCellClick = (roomId: number, date: string) => {
        const nextDay = new Date(date);
        nextDay.setDate(nextDay.getDate() + 1);
        const newGuestBooking = {
            id_ruangan: roomId,
            tanggal_mulai: date,
            tanggal_selesai: nextDay.toISOString().slice(0, 10),
            jenisKamar: 'Twin',
            status: 'Reservasi Twin Bed (Shared)',
            namaPenggunaLayanan: '', namaPelanggan: '', nomorHp: '',
            jenisIdentitas: '', nomorIdentitas: '', fileAttachment: null, jenisLayanan: '',
            namaPelatihan: '', jenisPeserta: '', pic: '', bagianPokja: '', bulan: '',
            totalHari: 1, pembayaran: '', keterangan: ''
        };
        handleOpenModal(newGuestBooking as Booking);
    };
    const getRoomName = (roomId: number) => roomData.find(r => r.id === roomId)?.nama_ruangan || 'N/A';
    
    // ==========================================================
    // --- PERUBAHAN: handlePrintPdf menggunakan filteredBookings ---
    // ==========================================================
    const handlePrintPdf = () => { 
        const doc = new jsPDF({ orientation: 'landscape' }); 
        const pageWidth = doc.internal.pageSize.getWidth(); 
        const margin = 15; 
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
        doc.text('Data Reservasi Kamar', pageWidth - margin, 16.7, { align: 'right' }); 
        
        doc.setFont('helvetica', 'normal'); 
        doc.setFontSize(8); 

        // --- PERUBAHAN POSISI: Filter Bulan ditaruh tepat di bawah Judul ---
        let dateY = 21.7; // Default posisi tanggal jika tidak ada filter

        if (selectedMonthFilter) {
            doc.text(`Filter Bulan: ${selectedMonthFilter}`, pageWidth - margin, 21.7, { align: 'right' });
            dateY = 26.7; // Jika ada filter, tanggal turun ke bawah
        }
        // ------------------------------------------------------------------

        const today = new Date(); 
        const formattedDate = today.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }); 
        doc.text(`Tanggal Cetak: ${formattedDate}`, pageWidth - margin, dateY, { align: 'right' }); 
        
        doc.setDrawColor(180, 180, 180); 
        doc.line(margin, 40, pageWidth - margin, 40); 
        const tableColumns = ["No.", "Nama Pengguna Layanan", "Nama Pelanggan", "Nomor HP", "Jenis Identitas", "Nomor Identitas", "File Attachment", "Jenis Layanan", "Nama Pelatihan/Sertifikasi", "Jenis Peserta", "PIC", "Bagian/Pokja", "Bulan", "Tanggal Check In", "Tanggal Check Out", "Total Hari", "Jenis Kamar", "Nomor Kamar", "Pembayaran", "Keterangan", "Status"]; 
        const attachmentColumnIndex = tableColumns.indexOf("File Attachment"); 
        
        // --- PERUBAHAN DI SINI: Gunakan 'filteredBookings' ---
        const tableBody = filteredBookings.map((booking, index) => [
            index + 1, booking.namaPenggunaLayanan, booking.namaPelanggan, booking.nomorHp, 
            booking.jenisIdentitas, booking.nomorIdentitas, booking.fileAttachment?.name || '-', 
            booking.jenisLayanan, booking.namaPelatihan || '-', booking.jenisPeserta, 
            booking.pic || '-', booking.bagianPokja || '-', booking.bulan, 
            booking.tanggal_mulai, booking.tanggal_selesai, `${booking.totalHari} hari`, 
            booking.jenisKamar, getRoomName(booking.id_ruangan), formatRupiah(booking.pembayaran), 
            booking.keterangan || '-', booking.status
        ]); 
        
        autoTable(doc, { 
            head: [tableColumns], 
            body: tableBody, 
            startY: 45, 
            theme: 'grid', 
            headStyles: { fillColor: [44, 62, 80], textColor: 255, fontStyle: 'bold', fontSize: 3, cellPadding: 2, halign: 'left' }, 
            bodyStyles: { halign: 'left', fontSize: 2.5, }, 
            styles: { valign: 'middle', lineWidth: 0.1, lineColor: [189, 195, 199], cellWidth: 'auto', overflow: 'ellipsize' }, 
            tableWidth: 'auto', 
            columnStyles: { 0: { cellWidth: 8 }, [attachmentColumnIndex]: { textColor: [0, 0, 255] } }, 
            didDrawCell: function (data) { 
                if (data.section === 'body' && data.column.index === attachmentColumnIndex) { 
                    // --- PERUBAHAN DI SINI: Gunakan 'filteredBookings' ---
                    const booking = filteredBookings[data.row.index]; 
                    if (booking && booking.fileAttachment) { 
                        const cellText = data.cell.text?.[0] || ''; 
                        if (cellText && cellText !== '-') { 
                            const textWidth = doc.getTextWidth(cellText); 
                            const startX = data.cell.x + data.cell.padding('left'); 
                            const lineY = data.cell.y + data.cell.height / 2 + 1; 
                            doc.setDrawColor(0, 0, 255); 
                            doc.setLineWidth(0.1); 
                            doc.line(startX, lineY, startX + textWidth, lineY); 
                            doc.setDrawColor(0); 
                        } 
                    } 
                } 
            }, 
            didDrawPage: function (data) { 
                doc.setFontSize(10); 
                doc.text('Halaman ' + String(data.pageNumber), doc.internal.pageSize.getWidth() - data.settings.margin.right, doc.internal.pageSize.getHeight() - 10, { align: 'right' }); 
            } 
        }); 
        const todayForFileName = new Date(); 
        const year = todayForFileName.getFullYear(); 
        const month = String(todayForFileName.getMonth() + 1).padStart(2, '0'); 
        const day = String(todayForFileName.getDate()).padStart(2, '0'); 
        const dateString = `${year}-${month}-${day}`;
        
        // --- PERUBAHAN NAMA FILE DI SINI ---
        const filterName = selectedMonthFilter ? ` - ${selectedMonthFilter}` : ''; // Tambahkan spasi sebelum dash
        const fileName = `Data Reservasi Kamar Wisma Konservasi${filterName} (${dateString}).pdf`; 
        // -----------------------------------
        
        doc.save(fileName); 
    };
    // ==========================================================
    // --- AKHIR PERUBAHAN PDF ---
    // ==========================================================


    // --- PERBAIKAN 1 (Lanjutan): 'Guard' Hydration ---
    // Jika kita BELUM di client, render placeholder sederhana.
    if (!isClient) {
        return (
            <section className="content-section">
                <div style={{ textAlign: 'center', padding: '40px', color: '#777' }}>
                    Memuat...
                </div>
            </section>
        );
    }

    // --- Jika sudah di client, render konten sebenarnya ---
    return (
        <>
            <section className="content-section">
                {activeContent === 'home' && (
                    <div id="dashboard-content">
                        <div className="management-card" style={{ marginBottom: '25px', background: 'var(--gradient-dark)', color: 'white' }}>
                            <h2 style={{ color: 'white' }}>Selamat Datang, Admin!</h2>
                            <p style={{ color: '#bdc3c7' }}>Berikut adalah ringkasan singkat dan status ketersediaan kamar pada Wisma Konservasi.</p>
                        </div>
                        
                        <div className="stats-grid">
                            <StatCard icon={<IconListNumbers />} value={dashboardStats.totalRooms} label="Total Kamar" color="bg-darkblue" />
                            <StatCard icon={<IconBed />} value={dashboardStats.singleRoomsCount} label="Jumlah Kamar Single" color="bg-blue" />
                            <StatCard icon={<IconBed />} value={dashboardStats.twinRoomsCount} label="Jumlah Kamar Twin" color="bg-purple" />
                            <StatCard icon={<IconCalendarCheck />} value={dashboardStats.totalReservations} label="Total Reservasi" color="bg-teal" />
                            <StatCard icon={<IconDoorEnter />} value={dashboardStats.availableToday} label="Kamar Tersedia (Hari ini)" color="bg-green" />
                            <StatCard icon={<IconDoorExit />} value={dashboardStats.occupiedToday} label="Kamar Terpakai (Hari ini)" color="bg-grey" />
                            <StatCard icon={<IconUser />} value={dashboardStats.singleReservations} label="Reservasi Single Bed" color="bg-orange" />
                            <StatCard icon={<IconUsers />} value={dashboardStats.doubleReservations} label="Reservasi Twin Bed" color="bg-red" />
                        </div>
                        <KetersediaanDashboard rooms={roomData} bookings={bookings} onCellClick={handleCellClick} />
                    </div>
                )}

                {activeContent === 'dashboard' && (
                    <div id="manajemen-kamar-content">
                        <div className="management-card">
                            <div className="card-header-flex">
                                <h4>Data Reservasi Kamar</h4>
                                {/* ========================================================== */}
                                {/* --- PERUBAHAN: Penambahan Filter Dropdown --- */}
                                {/* ========================================================== */}
                                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                                    {/* ==========================================================
                                      --- PERUBAHAN YANG DIMINTA: DROPDOWN DIPINDAH DARI SINI --- 
                                      ==========================================================
                                    */}
                                    <button onClick={handlePrintPdf} className="btn-export pdf"><IconFileTypePdf size={18} style={{ marginRight: '6px' }} /> Cetak PDF</button>
                                    <button onClick={() => handleOpenModal(null)} className="btn-export primary"><IconPlus size={18} style={{ marginRight: '6px' }} /> Tambah Reservasi</button>
                                </div>
                                {/* --- AKHIR PERUBAHAN --- */}
                            </div>

                            {/* ==========================================================
                              --- PERUBAHAN YANG DIMINTA: DROPDOWN DITEMPATKAN DI SINI --- 
                              ==========================================================
                            */}
                            <div style={{ marginTop: '15px', marginBottom: '15px' }}>
                                <Select
                                    options={filterMonthOptions}
                                    styles={filterSelectStyles}
                                    placeholder="Filter Berdasarkan Bulan"
                                    value={filterMonthOptions.find(opt => opt.value === selectedMonthFilter) || null}
                                    onChange={(opt) => setSelectedMonthFilter(opt ? opt.value : '')}
                                    isSearchable={false}
                                />
                            </div>
                            {/* --- AKHIR PERUBAHAN BARU --- */}

                            <div className="table-responsive">
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>No.</th>
                                            <th>Nama Pengguna Layanan</th>
                                            <th>Nama Pelanggan</th>
                                            <th>Nomor HP</th>
                                            <th>Jenis Identitas</th>
                                            <th>Nomor Identitas</th>
                                            <th>File Attachment</th>
                                            <th>Jenis Layanan</th>
                                            <th>Nama Pelatihan/Sertifikasi</th>
                                            <th>Jenis Peserta</th>
                                            <th>PIC</th>
                                            <th>Bagian/Pokja</th>
                                            <th>Bulan</th>
                                            <th>Tanggal Check In</th>
                                            <th>Tanggal Check Out</th>
                                            <th>Total Hari</th>
                                            <th>Jenis Kamar</th>
                                            <th>Nomor Kamar</th>
                                            <th>Pembayaran</th>
                                            <th>Keterangan</th>
                                            <th>Status</th>
                                            <th>Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {/* ========================================================== */}
                                        {/* --- PERUBAHAN: Gunakan 'filteredBookings' untuk me-render tabel --- */}
                                        {/* ========================================================== */}
                                        {filteredBookings.length > 0 ? (filteredBookings.map((booking, index) => (
                                            // --- PERBAIKAN 2: WHITESPACE DIHAPUS ---
                                            // Semua <td> sekarang ada di baris baru
                                            // untuk menghindari spasi di antara mereka.
                                            <tr key={booking.id}>
                                                <td>{index + 1}</td>
                                                <td>{booking.namaPenggunaLayanan}</td>
                                                <td><strong>{booking.namaPelanggan}</strong></td>
                                                <td>{booking.nomorHp}</td>
                                                <td>{booking.jenisIdentitas}</td>
                                                <td>{booking.nomorIdentitas}</td>
                                                <td><AttachmentCell attachment={booking.fileAttachment} /></td>
                                                <td>{booking.jenisLayanan}</td>
                                                <td>{booking.namaPelatihan || '-'}</td>
                                                <td>{booking.jenisPeserta}</td>
                                                <td>{booking.pic || '-'}</td>
                                                <td>{booking.bagianPokja || '-'}</td>
                                                <td>{booking.bulan}</td>
                                                <td>{booking.tanggal_mulai}</td>
                                                <td>{booking.tanggal_selesai}</td>
                                                <td>{booking.totalHari} hari</td>
                                                <td>{booking.jenisKamar}</td>
                                                <td>{getRoomName(booking.id_ruangan)}</td>
                                                <td>{formatRupiah(booking.pembayaran)}</td>
                                                <td>{booking.keterangan || '-'}</td>
                                                <td>{booking.status}</td>
                                                <td>
                                                    <button onClick={() => handleOpenModal(booking)} className="btn btn-warning btn-sm" title="Edit"><IconPencil size={16} /></button>
                                                    <button onClick={() => handleDeleteBooking(booking.id)} className="btn btn-danger btn-sm" title="Hapus"><IconTrash size={16} /></button>
                                                </td>
                                            </tr>
                                        ))) : (
                                            <tr>
                                                <td colSpan={22} style={{ textAlign: 'center', padding: '30px', color: '#777' }}>
                                                    {selectedMonthFilter ? 'Tidak Ada Data Reservasi untuk Bulan Ini.' : 'Belum Ada Data Reservasi. Silakan Tambahkan Reservasi Baru.'}
                                                </td>
                                            </tr>
                                        )}
                                        {/* --- AKHIR PERUBAHAN --- */}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}
            </section>
            
            {/* ========================================================== */}
            {/* --- PERUBAHAN: Tambahkan prop 'bookings' ke modal --- */}
            {/* ========================================================== */}
            <BookingModal 
                isOpen={isModalOpen} 
                onClose={handleCloseModal} 
                onSave={handleSaveBooking} 
                booking={editingBooking} 
                rooms={roomData}
                bookings={bookings} 
            />

            <ImagePreviewModal file={previewImage} onClose={() => setPreviewImage(null)} />
            <PdfPreviewModal file={previewPdf} onClose={() => setPreviewPdf(null)} />

            {/* --- RENDER MODAL KONFIRMASI (BARU) --- */}
            <ConfirmationModal
                isOpen={modalState.isOpen}
                onClose={closeModal}
                onConfirm={modalState.onConfirm}
                title={modalState.title}
                message={modalState.message}
                type={modalState.type}
            /> {/* <-- BARU */}
        </>
    );
}