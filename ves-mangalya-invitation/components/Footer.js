export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-ornament" aria-hidden="true"><span />❁<span /></div>
      <div className="bless">ආයුබෝවන් 🙏</div>
      <p>ඔබ සැමගේ ගෞරවනීය සහභාගීත්වය අපේක්ෂා කරමු.</p>
      <div className="meta">
        <span>කලඑළි මංගල්‍ය 2026</span>
        <span className="meta-dot" aria-hidden="true">·</span>
        <span>කිත්මිණ නර්තන පාසල</span>
      </div>
      <style jsx>{`
        .footer { position: relative; overflow: hidden; padding: 38px 20px 24px; border-top: 2px solid #d39425; background: radial-gradient(ellipse at 50% 0%, #70205b, #351052 68%); color: #fff3d0; text-align: center; font-family: 'Noto Serif Sinhala', 'Iskoola Pota', 'Nirmala UI', Georgia, serif; }
        .footer::before { content: ''; position: absolute; inset: 5px 12px auto; height: 1px; background: linear-gradient(90deg, transparent, rgba(255,240,179,.75), transparent); }
        .footer-ornament { display: flex; align-items: center; justify-content: center; gap: 12px; margin: 0 auto 10px; color: #f2cf72; font-size: 22px; }
        .footer-ornament span { width: min(18vw, 100px); height: 1px; background: linear-gradient(90deg, transparent, #d39425); }
        .footer-ornament span:last-child { transform: rotate(180deg); }
        .bless { color: #ffe5a0; font-size: clamp(19px, 3vw, 24px); font-weight: 700; }
        .footer p { margin: 8px auto 20px; font-size: clamp(14px, 2vw, 16px); line-height: 1.8; }
        .meta { display: flex; flex-wrap: wrap; justify-content: center; gap: 9px; padding-top: 15px; border-top: 1px solid rgba(242,207,114,.28); color: #e9d7b0; font-size: 13px; }
        .meta-dot { color: #f2cf72; }
        @media (max-width: 480px) { .footer { padding: 30px 16px 20px; } .meta { gap: 5px; } }
      `}</style>
    </footer>
  );
}
