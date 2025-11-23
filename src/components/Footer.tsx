import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="footer">
      <div className="container">
        <p>&copy; 2025 PPSDM KEBTKE. All Rights Reserved.</p>
        <div className="social-media">
          <Link href="https://www.instagram.com/ppsdmkebtke/" aria-label="Instagram"><i className="fab fa-instagram"></i></Link>
          <Link href="https://x.com/PPSDMKEBTKE" aria-label="Twitter"><i className="fab fa-x-twitter"></i></Link>
          <Link href="https://www.facebook.com/PPSDMKebtkeKESDM/" aria-label="Facebook"><i className="fab fa-facebook-f"></i></Link>
          <Link href="https://www.youtube.com/@PPSDMKEBTKE" aria-label="YouTube"><i className="fab fa-youtube"></i></Link>
        </div>
      </div>
    </footer>
  );
}