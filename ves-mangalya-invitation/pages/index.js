import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function Home() {
  const router = useRouter();
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    document.body.classList.add('locked');

    return () => {
      document.body.classList.remove('locked');
    };
  }, []);

  const openInvitation = () => {
    if (isOpening) return;

    setIsOpening(true);
    document.body.classList.remove('locked');

    window.setTimeout(() => {
      router.push('/invitation');
    }, 1400);
  };

  return (
    <main className={`invitation-gate${isOpening ? ' is-opening' : ''}`}>
      <div className="curtain curtain-left" aria-hidden="true" />
      <div className="curtain curtain-right" aria-hidden="true" />

      <section className="seal" aria-labelledby="invitation-title">
        <div className="seal-emblem" aria-hidden="true">❁</div>

        <h1 id="invitation-title">කලඑළි මංගල්‍ය 2026</h1>
        <p>කිත්මිණ නර්තන පාසලෙන් ඔබට විශේෂ ආරාධනාවක්</p>

        <button
          className="open-invitation"
          type="button"
          onClick={openInvitation}
          disabled={isOpening}
        >
          ආරාධනාව විවෘත කරන්න
        </button>
      </section>

      <style jsx>{`
        :global(*) {
          box-sizing: border-box;
        }

        :global(body) {
          margin: 0;
          font-family: 'Noto Serif Sinhala', 'Iskoola Pota', 'Nirmala UI', serif;
        }

        :global(body.locked) {
          overflow: hidden;
        }

        .invitation-gate {
          --purple: #351052;
          --magenta: #9b176f;
          --gold: #f2cf72;
          --gold-light: #fff0b3;
          --gold-dark: #a96c20;

          position: fixed;
          inset: 0;
          z-index: 9999;
          display: grid;
          place-items: center;
          width: 100%;
          height: 100vh;
          height: 100dvh;
          overflow: hidden;
          background: var(--purple);
          color: var(--gold-light);
          font-family: 'Noto Serif Sinhala', 'Iskoola Pota', 'Nirmala UI', serif;
        }

        .curtain {
          position: absolute;
          inset-block: 0;
          width: 50.5%;
          background:
            repeating-linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.045) 0,
              rgba(255, 255, 255, 0.045) 2px,
              transparent 10px,
              rgba(0, 0, 0, 0.12) 22px,
              transparent 34px
            ),
            linear-gradient(135deg, var(--purple), var(--magenta) 55%, #5b145e);
          transition: transform 1.4s ease-in-out;
        }

        .curtain-left {
          left: 0;
          border-right: 3px solid var(--gold);
          box-shadow: 5px 0 18px rgba(0, 0, 0, 0.25);
        }

        .curtain-right {
          right: 0;
          border-left: 3px solid var(--gold);
          box-shadow: -5px 0 18px rgba(0, 0, 0, 0.25);
        }

        .seal {
          position: relative;
          z-index: 1;
          width: min(90vw, 680px);
          padding: clamp(1.5rem, 5vw, 3.5rem);
          text-align: center;
          transition: opacity 550ms ease, transform 550ms ease;
        }

        .seal-emblem {
          display: grid;
          place-items: center;
          width: clamp(64px, 14vw, 104px);
          aspect-ratio: 1;
          margin: 0 auto clamp(16px, 3vw, 24px);
          border: 2px solid var(--gold-light);
          border-radius: 50%;
          background: radial-gradient(
            circle at 35% 30%,
            var(--gold-light),
            var(--gold) 48%,
            var(--gold-dark)
          );
          box-shadow:
            0 0 18px rgba(255, 220, 130, 0.65),
            0 0 48px rgba(255, 200, 90, 0.25);
          color: #5a2850;
          font-size: clamp(32px, 7vw, 56px);
          line-height: 1;
        }

        .seal h1 {
          margin: 0 0 12px;
          color: var(--gold-light);
          font-size: clamp(24px, 5vw, 45px);
          line-height: 1.4;
          text-shadow: 0 2px 12px rgba(0, 0, 0, 0.35);
        }

        .seal p {
          max-width: 38rem;
          margin: 0 auto clamp(24px, 4vw, 36px);
          color: #fff3d0;
          font-size: clamp(16px, 3.2vw, 22px);
          line-height: 1.8;
        }

        .open-invitation {
          position: relative;
          border: 1px solid var(--gold-light);
          border-radius: 999px;
          padding: 0.85em 1.65em;
          background: linear-gradient(180deg, #ffe9a0, #d7a83e);
          box-shadow:
            0 5px 18px rgba(0, 0, 0, 0.28),
            inset 0 1px 0 rgba(255, 255, 255, 0.65);
          color: #4c174d;
          cursor: pointer;
          font-family: inherit;
          font-size: clamp(16px, 3.2vw, 20px);
          font-weight: 700;
          transition: transform 200ms ease, box-shadow 200ms ease;
        }

        .open-invitation:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow:
            0 8px 22px rgba(0, 0, 0, 0.32),
            inset 0 1px 0 rgba(255, 255, 255, 0.7);
        }

        .open-invitation:focus-visible {
          outline: 3px solid #fff;
          outline-offset: 5px;
        }

        .open-invitation:disabled {
          cursor: wait;
        }

        .is-opening .seal {
          opacity: 0;
          transform: scale(0.78);
        }

        .is-opening .curtain-left {
          transform: translateX(-101%);
        }

        .is-opening .curtain-right {
          transform: translateX(101%);
        }

        @media (prefers-reduced-motion: reduce) {
          .curtain,
          .seal,
          .open-invitation {
            transition-duration: 0.01ms;
          }
        }
      `}</style>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Serif+Sinhala:wght@400;600;700&display=swap');
      `}</style>
    </main>
  );
}