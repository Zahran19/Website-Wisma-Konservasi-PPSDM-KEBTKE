"use client";
import { useEffect, useRef } from 'react'; // Tambahkan useRef
import Header from '../components/Header';
import Footer from '../components/Footer';
import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
  const sliderGridRef = useRef<HTMLDivElement>(null); // Ref untuk slider

  // Efek untuk animasi scroll-reveal
  useEffect(() => {
    const handleAnimations = () => {
      document.querySelectorAll(".reveal").forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 150) {
          el.classList.add("visible");
        }
      });
    };
    window.addEventListener("scroll", handleAnimations);
    handleAnimations(); // Jalankan sekali saat load awal
    return () => window.removeEventListener("scroll", handleAnimations);
  }, []);

  // Efek untuk logika slider testimoni
  useEffect(() => {
    const slider = sliderGridRef.current;
    const prevButton = document.getElementById('prev-slide');
    const nextButton = document.getElementById('next-slide');

    if (!slider || !prevButton || !nextButton) return;

    const scrollAmount = (slider.querySelector('.testimonial-card') as HTMLElement)!.offsetWidth + 30;

    const handleNext = () => slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    const handlePrev = () => slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' });

    nextButton.addEventListener('click', handleNext);
    prevButton.addEventListener('click', handlePrev);

    return () => {
      nextButton.removeEventListener('click', handleNext);
      prevButton.removeEventListener('click', handlePrev);
    };
  }, []);

  const navLinks = [
    { href: "#beranda", label: "Beranda" },
    { href: "#features", label: "Fasilitas" },
    { href: "#testimonials", label: "Testimoni" },
    { href: "#contact", label: "Kontak" },
  ];

  return (
    <>
      <Header links={navLinks} showAdminLogin={true} />
      <main>
        <section id="hero">
          <div className="container hero-content">
            <div className="hero-text reveal">
              <h1>Selamat Datang <br />di Sistem Informasi <span>Wisma Konservasi</span></h1>
              <p>Temukan Informasi Ketersediaan Kamar secara Akurat.</p>
              <Link href="/ketersediaan" className="cta-button">
                <span>Lihat Ketersediaan Kamar</span>
              </Link>
            </div>
          </div>
        </section>

        <section id="features">
          <div className="container">
            <h2 className="reveal">Fasilitas Unggulan Kami</h2>
            <p className="section-subtitle reveal">Nikmati kenyamanan dan kemudahan selama Anda menginap bersama kami.</p>
            <div className="features-grid">
              <div className="feature-card reveal"><div className="feature-icon"><i className="fas fa-wifi"></i></div><h3>Wi-Fi Gratis</h3><p>Akses internet super cepat di seluruh area penginapan.</p></div>
              <div className="feature-card reveal"><div className="feature-icon"><i className="fas fa-mug-hot"></i></div><h3>Sarapan</h3><p>Mulai hari Anda dengan sarapan lezat yang kami sediakan.</p></div>
              <div className="feature-card reveal"><div className="feature-icon"><i className="fas fa-car"></i></div><h3>Parkir Gratis</h3><p>Area parkir yang luas dan aman tersedia untuk kendaraan Anda.</p></div>
              <div className="feature-card reveal"><div className="feature-icon"><i className="fas fa-snowflake"></i></div><h3>AC</h3><p>Setiap kamar dilengkapi AC untuk kenyamanan maksimal.</p></div>
              <div className="feature-card reveal"><div className="feature-icon"><i className="fas fa-concierge-bell"></i></div><h3>Layanan Kamar</h3><p>Nikmati hidangan dan layanan langsung di kamar Anda.</p></div>
              <div className="feature-card reveal"><div className="feature-icon"><i className="fas fa-child-reaching"></i></div><h3>Cocok untuk Anak-anak</h3><p>Fasilitas dan lingkungan yang aman untuk keluarga.</p></div>
            </div>
          </div>
        </section>

        <section id="testimonials">
          <div className="container">
            <h2 className="reveal">Apa Kata Para Tamu?</h2>
            <div className="testimonial-slider reveal">
              <div className="testimonial-grid" ref={sliderGridRef}>
                <div className="testimonial-card"><p className="testimonial-text">"Penginapan ini sangat bersih dan stafnya ramah. Saya pasti akan kembali lagi."</p><span>– Budi, Jakarta</span></div>
                <div className="testimonial-card"><p className="testimonial-text">"Fasilitasnya lengkap dan makanannya enak. Sangat cocok untuk liburan keluarga."</p><span>– Citra, Bandung</span></div>
                <div className="testimonial-card"><p className="testimonial-text">"Lokasi strategis dan harganya terjangkau. Pemandangannya juga indah."</p><span>– Andi, Surabaya</span></div>
              </div>
              <button className="slider-btn" id="prev-slide"><i className="fas fa-chevron-left"></i></button>
              <button className="slider-btn" id="next-slide"><i className="fas fa-chevron-right"></i></button>
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="container">
            <div className="contact-wrapper">
              <div className="contact-logo-area reveal">
                <div className="contact-logo">
                  <Image src="/img/esdm.png" alt="Logo PPSDM KEBTKE" width={180} height={180} />
                  <h2>PPSDM KEBTKE</h2>
                  <p>Kenyamanan Anda Prioritas Kami</p>
                </div>
              </div>
              <div className="contact-details-area reveal">
                <h3>Hubungi Kami</h3>
                <ul>
                  <li><i className="fas fa-map-marker-alt"></i><span>Jl. Raya Poncol No.39 12, RT.12/RW.7</span></li>
                  <li><i className="fas fa-phone-alt"></i><span>(+62) 812-1121-2044</span></li>
                  <li><i className="fas fa-envelope"></i><span>informasi.ppsdmkebtke@esdm.go.id</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}