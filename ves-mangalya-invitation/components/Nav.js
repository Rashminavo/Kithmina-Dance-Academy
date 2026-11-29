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
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">❁</span>
          <span>කලඑළි මංගල්‍ය <b>2026</b></span>
        </Link>
        <ul className="nav-links">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </div>
      <style jsx>{`
        .nav { position: sticky; top: 0; z-index: 50; color: #fff8e8; background: linear-gradient(110deg, #351052, #651348 58%, #3d1050); border-bottom: 2px solid #d7ad55; box-shadow: 0 8px 24px rgba(40, 12, 39, .2); }
        .nav-inner { max-width: 1200px; min-height: 76px; margin: auto; padding: 12px 24px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
        .brand { display: flex; align-items: center; gap: 11px; color: #fff0b3; text-decoration: none; font-size: clamp(16px, 2vw, 21px); font-weight: 700; white-space: nowrap; }
        .brand b { color: #f2cf72; font-family: 'Cormorant Garamond', Georgia, serif; font-size: 1.15em; }
        .brand-mark { display: grid; place-items: center; width: 40px; height: 40px; border: 1px solid #f2cf72; border-radius: 50%; color: #f2cf72; font-size: 24px; box-shadow: 0 0 14px rgba(242,207,114,.22); }
        .nav-links { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 5px; list-style: none; margin: 0; padding: 0; }
        .nav-links a { display: block; padding: 9px 11px; border-radius: 999px; color: #fff8e8; text-decoration: none; font-size: 14px; transition: color .2s ease, background .2s ease; }
        .nav-links a:hover { color: #351052; background: #f2cf72; }
        .nav a:focus-visible { outline: 2px solid #fff0b3; outline-offset: 3px; }
        @media (max-width: 760px) { .nav-inner { align-items: flex-start; flex-direction: column; gap: 8px; padding: 12px 16px; } .nav-links { justify-content: flex-start; } .nav-links a { padding: 7px 9px; font-size: 13px; } }
      `}</style>
    </header>
  );
}
