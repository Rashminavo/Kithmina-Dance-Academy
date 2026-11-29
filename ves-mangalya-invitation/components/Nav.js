import Link from 'next/link';

const LINKS = [
  { href: '/', label: 'මුල් පිටුව' },
  { href: '/#countdown', label: 'කාල ගණනය' },
  { href: '/#students', label: 'ශිෂ්‍ය පරපුර' },
  { href: '/#agenda', label: 'නැටුම් පෙළගැස්ම' },
  { href: '/#gallery', label: 'ගැලරිය' },
  { href: '/#venue', label: 'ස්ථානය' },
  { href: '/#contact', label: 'සම්බන්ධතා' },
];

export default function Nav() {
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link href="/" className="brand">වෙස් නැටීමේ උත්සවය</Link>
        <ul className="nav-links">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </div>
      <style jsx>{`
        .nav { position: sticky; top: 0; z-index: 50; color: #f5c957; background: #350000; border-bottom: 2px solid #d39425; box-shadow: 0 5px 14px rgba(40, 12, 10, .2); }
        .nav-inner { max-width: 1160px; min-height: 74px; margin: auto; padding: 10px 20px; display: flex; align-items: center; justify-content: space-between; gap: 42px; }
        .brand { color: #f5c957; text-decoration: none; font-family: 'Noto Serif Sinhala', 'Iskoola Pota', 'Nirmala UI', serif; font-size: clamp(17px, 2vw, 22px); font-weight: 500; letter-spacing: 0.015em; white-space: nowrap; }
        .nav-links { display: flex; flex-wrap: nowrap; align-items: center; justify-content: flex-end; gap: clamp(8px, 2vw, 28px); list-style: none; margin: 0; padding: 0; }
        .nav-links a { display: block; padding: 10px 2px; color: #f5c957; text-decoration: none; font-family: 'Noto Serif Sinhala', 'Iskoola Pota', 'Nirmala UI', serif; font-size: clamp(13px, 1.35vw, 16px); font-weight: 400; letter-spacing: 0.01em; white-space: nowrap; transition: color .2s ease, text-shadow .2s ease; }
        .nav-links a:hover { color: #fff0b3; text-shadow: 0 0 10px rgba(245,201,87,.55); }
        .nav a:focus-visible { outline: 2px solid #fff0b3; outline-offset: 3px; }
        @media (max-width: 760px) { .nav-inner { align-items: flex-start; flex-direction: column; gap: 4px; padding: 10px 16px; } .nav-links { width: 100%; flex-wrap: wrap; justify-content: flex-start; gap: 2px 16px; } .nav-links a { padding: 6px 0; font-size: 13px; } }
      `}</style>
    </header>
  );
}
