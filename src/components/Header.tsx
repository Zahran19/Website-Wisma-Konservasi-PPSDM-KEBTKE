"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

type HeaderProps = {
  links: { href: string; label: string }[];
  showAdminLogin?: boolean;
};

export default function Header({ links, showAdminLogin = false }: HeaderProps) {
  const [isNavActive, setIsNavActive] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={isScrolled ? 'scrolled' : ''}>
      <div className="container">
        <Link href="/" className="logo-header">
          <Image src="/img/esdm.png" alt="Logo PPSDM" width={35} height={35} />
          <span>PPSDM KEBTKE</span>
        </Link>
        <nav className={`main-nav ${isNavActive ? 'active' : ''}`}>
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.href}><Link href={link.href} className="nav-link" onClick={() => setIsNavActive(false)}>{link.label}</Link></li>
            ))}
          </ul>
        </nav>
        <button className="hamburger" onClick={() => setIsNavActive(!isNavActive)}>
          <i className="fas fa-bars"></i>
        </button>
      </div>
    </header>
  );
}