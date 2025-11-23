"use client";
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { IconUser, IconLock, IconEye, IconEyeOff } from '@tabler/icons-react';
import ConfirmationModal from '@/components/ConfirmationModal';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [modalState, setModalState] = useState({
    isOpen: false,
    message: '',
    title: undefined as string | undefined,
    type: 'alert' as 'alert' | 'confirm',
    onConfirm: undefined as (() => void) | undefined,
  });

  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isAdminLoggedIn');
    if (isLoggedIn === 'true') {
      setModalState({
        isOpen: true,
        message: 'Anda Sudah Masuk.',
        title: 'Informasi',
        type: 'alert',
        onConfirm: () => {
          router.push('/admin');
        }
      });
    }
  }, [router]);

   const closeModal = () => {
    setModalState({ ...modalState, isOpen: false });
  };


  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'wismakonservasi@gmail.com' && password === 'wisma123') {
       setModalState({
        isOpen: true,
        message: 'Anda Berhasil Masuk sebagai Admin.',
        title: 'Informasi',
        type: 'alert',
        onConfirm: () => {
          localStorage.setItem('isAdminLoggedIn', 'true');
          router.push('/admin');
        }
      });
    } else {
       setModalState({
        isOpen: true,
        message: 'Email atau Password Salah, Silakan Coba Lagi.',
        title: 'Login Gagal',
        type: 'alert',
        onConfirm: undefined
      });
    }
  };

  return (
    // --- PERUBAHAN DI SINI ---
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--gradient-bg)' }}>
      <main>
        <div className="login-container">
          <div className="login-logo">
            <Image src="/img/esdm.png" alt="Logo PPSDM" width={100} height={100} />
            <h2>PPSDM KEBTKE</h2>
          </div>
          <div className="login-header">
            <p>Wisma Konservasi</p>
          </div>
          <form onSubmit={handleLogin}>
             <div className="login-form-group">
               <div className="form-control-wrapper">
                 <IconUser className="form-icon" />
                 <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="form-control" required placeholder="Masukkan Email" />
               </div>
             </div>
             <div className="login-form-group">
               <div className="form-control-wrapper">
                 <IconLock className="form-icon" />
                 <input
                   type={showPassword ? 'text' : 'password'}
                   value={password}
                   onChange={(e) => setPassword(e.target.value)}
                   className="form-control"
                   required
                   placeholder="Masukkan Password"
                 />
                 <span onClick={() => setShowPassword(!showPassword)} className="password-toggle-icon">
                   {showPassword ? <IconEyeOff /> : <IconEye />}
                 </span>
               </div>
             </div>
            <button type="submit" className="btn-login">Masuk</button>
          </form>
        </div>
      </main>

      {/* Render Modal */}
      <ConfirmationModal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        onConfirm={modalState.onConfirm}
        title={modalState.title}
        message={modalState.message}
        type={modalState.type}
      />
    </div>
  );
}