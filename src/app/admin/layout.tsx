"use client";
import { useState, createContext, useContext, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import ConfirmationModal from '@/components/ConfirmationModal'; // <-- Impor Modal sudah ada

// Komponen NotFound tetap sama...
const NotFound = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f4f6f9' }}>
      <h1 style={{ fontSize: '6rem', fontWeight: 'bold', color: '#2c3e50', margin: 0 }}>404</h1>
      <p style={{ fontSize: '1.5rem', color: '#34495e' }}>Not Found</p>
    </div>
  );
};


const AdminContext = createContext({ activeContent: 'home', setActiveContent: (content: string) => {} });
export const useAdmin = () => useContext(AdminContext);

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeContent, setActiveContent] = useState('home');
  const [headerTitle, setHeaderTitle] = useState('Home');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // State untuk Modal sudah ada
  const [modalState, setModalState] = useState({
    isOpen: false,
    message: '',
    title: undefined as string | undefined, // Opsional
    type: 'alert' as 'alert' | 'confirm',
    onConfirm: undefined as (() => void) | undefined,
  });

  // useEffect untuk cek login sudah ada
  useEffect(() => {
    const adminLoggedIn = localStorage.getItem('isAdminLoggedIn');
    if (adminLoggedIn === 'true') {
      setIsAuthorized(true);
    }
    setIsLoading(false);
  }, []);

  // useEffect untuk modal "Akses Ditolak" sudah ada
  useEffect(() => {
    if (!isLoading && !isAuthorized) {
       setModalState({
        isOpen: true,
        message: 'Anda Tidak Memiliki Akses.',
        type: 'alert',
        title: 'Informasi',
        onConfirm: () => {
             // Opsional: Mungkin redirect ke login setelah user klik OK
             // router.push('/masuk');
        }
      });
    }
  }, [isLoading, isAuthorized]);

  // handleNavClick sudah ada
  const handleNavClick = (content: string, title: string) => {
    setActiveContent(content);
    setHeaderTitle(title);
  };

  // handleLogout sudah dimodifikasi untuk modal
  const handleLogout = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setModalState({
      isOpen: true,
      message: "Apakah Anda Yakin ingin Keluar?",
      title: "Konfirmasi Keluar",
      type: 'confirm',
      onConfirm: () => {
        localStorage.removeItem('isAdminLoggedIn');
        router.push('/masuk');
      }
    });
  };

  // closeModal sudah ada
  const closeModal = () => {
    setModalState({ ...modalState, isOpen: false });
  };

  // ==========================================================
  // --- MULAI BLOK KODE YANG DIGANTI ---
  // ==========================================================

  if (isLoading) {
    return null; // Tetap tampilkan loading kosong
  }

  // --- PERBAIKAN LOGIKA RENDER ---
  return (
    <AdminContext.Provider value={{ activeContent, setActiveContent }}>
      {/* Conditionally render the main layout structure (wrapper, sidebar, content)
        HANYA jika pengguna terotorisasi.
      */}
      {isAuthorized ? (
        <div className={isCollapsed ? "sidebar-collapsed" : ""}>
          <div className="wrapper">
            <aside className="main-sidebar">
              {/* ... Isi sidebar ... */}
               <div className="sidebar-header">
                  <Link href="/admin"><Image src="/img/esdm.png" alt="Logo" width={50} height={50} /></Link>
                  <Link href="/admin" className="logo-text">
                      <span className="logo-text-main">PPSDM KEBTKE</span>
                      <span className="logo-text-sub">Wisma Konservasi</span>
                  </Link>
                </div>
                <nav>
                  <ul className="nav-sidebar">
                    <li className={`nav-item ${activeContent === 'home' ? 'active' : ''}`}>
                      <a href="#" onClick={() => handleNavClick('home', 'Home')} className="nav-link">
                        <i className="nav-icon fas fa-home"></i><p>Home</p>
                      </a>
                    </li>
                    <li className={`nav-item ${activeContent === 'dashboard' ? 'active' : ''}`}>
                      <a href="#" onClick={() => handleNavClick('dashboard', 'Dashboard')} className="nav-link">
                        <i className="nav-icon fas fa-th-large"></i><p>Dashboard</p>
                      </a>
                    </li>
                    <li className="nav-item">
                      <a href="#" className="nav-link" onClick={handleLogout}>
                        <i className="nav-icon fas fa-sign-out-alt"></i><p>Logout</p>
                      </a>
                    </li>
                  </ul>
                </nav>
            </aside>
            <div className="content-area">
              <div className="content-header">
                <h1><button className="hamburger-btn" onClick={() => setIsCollapsed(!isCollapsed)}><i className="fas fa-bars"></i></button> <span>{headerTitle}</span></h1>
              </div>
              {children} {/* Konten halaman (page.tsx) */}
              <footer className="main-footer">
                <strong>&copy; 2025 PPSDM KEBTKE.</strong> All rights reserved.
              </footer>
            </div>
          </div>
        </div>
      ) : (
        // Jika TIDAK terotorisasi, kita render NotFound.
        // Modal "Akses Ditolak" akan muncul di atas halaman NotFound ini.
         <NotFound />
      )}

      {/* Render komponen Modal DI LUAR struktur layout utama.
        Komponen ini akan mengontrol visibilitasnya sendiri berdasarkan modalState.isOpen.
      */}
      <ConfirmationModal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        onConfirm={modalState.onConfirm}
        title={modalState.title}
        message={modalState.message}
        type={modalState.type}
      />
    </AdminContext.Provider>
  );
  // ==========================================================
  // --- AKHIR BLOK KODE YANG DIGANTI ---
  // ==========================================================
}