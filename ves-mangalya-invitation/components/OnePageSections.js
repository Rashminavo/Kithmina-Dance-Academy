import { useEffect, useState } from 'react';
import Image from 'next/image';
import Divider from './Divider';

const EVENT_DATE = '2026-12-13T07:45:00+05:00';
const STUDENTS = [
  {
    name: 'වියනකන්කානාම්ලාගේ ගිෂාන් කාවින්ග පෙරේරා',
    age: 17,
    dob: '2009/09/03',
    school: 'තර්ස්ටන් විදුහල, කොළඹ',
    mother: 'M.A රේණුකා',
    father: 'W.K සරත් වසන්ත',
    photo: '/student1.jpeg',
  },
  {
    name: 'තෙල්ගේ ඉදූෂ මෙත්සර පීරිස්',
    age: 14,
    dob: '2012/06/25',
    school: 'ලලිත් ඇතුලත් මුදලි විදුහල - ගල්කිස්ස',
    mother: 'ප්‍රියංගිකා මංචනායක',
    father: 'තෙල්ගේ ඉන්දික පීරිස්',
    photo: '/student2.jpeg',
  },
  {
    name: 'බලාපුවඩුගේ හිරුනි නවෝද්‍යා සෙව්මිණි මෙන්ඩිස්',
    age: 24,
    dob: '2002/12/14',
    school: 'ජයලත් අප ස්වාමීදූගේ කන්‍යාරාමය',
    mother: 'නිශාදි මල්කා ප්‍රනාන්දු',
    father: 'සංජීව මහේන්ද්‍ර මෙන්ඩිස්',
    photo: '/student3.jpeg',
  },
  {
    name: 'අකිත්මා දෙනෙත්මි භාග්‍යා විදානආරච්චි',
    age: 18,
    dob: '2008/03/09',
    school: 'ආනන්ද බාලිකා විද්‍යාලය',
    mother: 'නිලු කාංචනා',
    father: 'ප්‍රදීප් කුමාර විදානආරච්චි',
    photo: '/student4.jpeg',
  },
  {
    name: 'කවීෂා නෙතලි රශ්මිකා වල්පොල',
    age: 18,
    dob: '2008/03/15',
    school: 'ලුම්බිණි විද්‍යාලය, කොළඹ 05',
    mother: 'කුසුමා සේනානායක',
    father: 'වල්පොලගේ දයානන්ද පෙරේරා',
    photo: '/student5.jpeg',
  },
  {
    name: 'දිල්තිනී චනුමි මෙනාදි පිරීස්',
    age: 18,
    dob: '2008/06/20',
    school: 'කොළඹ කාන්තා විද්‍යාලය',
    mother: 'චන්දිමා උපුලි',
    father: 'චාමර පීරිස්',
    photo: '/student6.jpeg',
  },
  {
    name: 'හේවා ෆොන්සේකාගේ ඈන් අමාෂි ඉනුරි ෆොන්සේකා',
    age: 18,
    dob: '2008/12/11',
    school: 'ජයලත් අප ස්වාමීදූගේ කන්‍යාරාමය',
    mother: 'මල්කා හේරත්',
    father: 'රවීන්ද්‍ර ෆොන්සේකා',
    photo: '/student7.jpeg',
  },
  {
    name: 'තිලකච්චාරිගේ ලිසෙනි උදම්ති දෙව්ලිනි',
    age: 17,
    dob: '2009/10/06',
    school: 'විශාඛා විද්‍යාලය, කොළඹ',
    mother: 'මේනකා රෝෂිණී පෙරේරා',
    father: 'චමීර චතුරංග',
    photo: '/student8.jpeg',
  },
  {
    name: 'තේවරාතන්ත්‍රිගේ දිනුෂි නිතරා කවිනි ප්‍රනාන්දු',
    age: 17,
    dob: '2009/11/15',
    school: 'සිරිමාවෝ බණ්ඩාරනායක විද්‍යාලය, කොළඹ',
    mother: 'කුමරි සකුරා නිලක්ෂි ජයසේන',
    father: 'දිනේෂ් සනද කැලුම් ප්‍රනාන්දු',
    photo: '/student9.jpeg',
  },
  {
    name: 'කහටපිටිය කංකානමලාගේ සෙනුරි විහංගා කහටපිටිය',
    age: 16,
    dob: '2010/01/16',
    school: 'අනුලා විද්‍යාලය',
    mother: 'වසන්තා රාජපක්ෂ',
    father: 'අතුල කුමාර කහටපිටිය',
    photo: '/student10.jpeg',
  },
  {
    name: 'මැටිවල ආරච්චිගේ කෞමදි දුලනි නිම්රාදා',
    age: 15,
    dob: '2011/09/14',
    school: 'වේල්ස් කුමරි විද්‍යාලය, මොරටුව',
    mother: 'රජිතා සමන්මලී',
    father: 'ලලිත් ගුණවන්ශ',
    photo: '/student11.jpeg',
  },
  {
    name: 'අමුනෙ හේනෙ මුදියන්සේලාගේ තිසුලි සෙදස්නා ජයතිලක',
    age: 15,
    dob: '2011/10/06',
    school: 'අනුලා විද්‍යාලය',
    mother: 'සන්ද්‍යා දමයන්ති රාජපක්ෂ',
    father: 'සුදේශ් ඉන්දික ජයතිලක',
    photo: '/student12.jpeg',
  },
  {
    name: 'වන්නකු වත්ත වඩුගේ ලවන්‍යා ලොතිකා',
    age: 14,
    dob: '2012/01/03',
    school: 'බප/පිලි හර්මන් මයිනර් විදුහල',
    mother: 'තනුජා ගීතාන්ජලී',
    father: 'එරන්ද කුමාර',
    photo: '/student13.jpeg',
  },
];

export default function Students() {
  return (
    <section className="students">
      <ul className="grid">
        {STUDENTS.map((s) => {
          const rows = [
            ['වයස', s.age],
            ['උපන් දිනය', s.dob],
            ['පාසල', s.school],
            ['මව', s.mother],
            ['පියා', s.father],
          ];
          return (
            <li className="card" key={s.photo}>
              <div className="photo">
                <img src={s.photo} alt={s.name} loading="lazy" />
              </div>
              <h3 className="name">{s.name}</h3>
              <dl className="details">
                {rows.map(([label, value]) => (
                  <div className="row" key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </li>
          );
        })}
      </ul>

      <style jsx>{`
        .students {
          font-family: 'Noto Serif Sinhala', 'Iskoola Pota', 'Nirmala UI', serif;
          padding: 40px 20px;
        }
        .grid {
          display: grid;
          gap: 24px;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          list-style: none;
          margin: 0 auto;
          max-width: 1200px;
          padding: 0;
        }
        .card {
          background: #fff8ea;
          border: 2px solid #d39425;
          border-radius: 18px;
          box-shadow: 0 12px 26px rgba(95, 53, 25, 0.18);
          color: #651c2a;
          padding: 18px 16px 20px;
          text-align: center;
        }
        .photo {
          aspect-ratio: 3 / 4;
          border: 3px solid #d39425;
          border-radius: 140px 140px 14px 14px;
          margin: 0 auto 14px;
          overflow: hidden;
          width: 78%;
        }
        .photo img {
          display: block;
          height: 100%;
          object-fit: cover;
          width: 100%;
        }
        .name {
          font-size: 18px;
          font-weight: 800;
          line-height: 1.6;
          margin: 0 0 10px;
        }
        .details {
          border-top: 1px dotted #b8862b;
          margin: 0;
          padding-top: 10px;
          text-align: left;
        }
        .row {
          display: grid;
          font-size: 14px;
          gap: 8px;
          grid-template-columns: 82px 1fr;
          line-height: 1.7;
          padding: 2px 0;
        }
        dt {
          color: #9a6a12;
          font-weight: 600;
        }
        dd {
          color: #3b1a2a;
          margin: 0;
        }
      `}</style>
    </section>
  );
}
const AGENDA = [
  { time: 'පෙ.ව.5.00', title: 'හිසවෙස් හා පාහිම්පත් පැළදවීම'},
  { time: 'පෙ.ව.6.45', title: 'රංග භූමියට ප්‍රවිශ්ට වීම හා මගුල් බෙර වාදනය'},
  { time: 'පෙ.ව.7.00', title: 'යාතිකාව'},
  { time: 'පෙ.ව.7.30', title: 'ඡායාරූප ගැනීම'},
  { time: 'පෙ.ව.7.50', title: 'මංගලම් නර්තනය'},
  { time: 'පෙ.ව.8.30', title: 'තේවා පද නර්තනය'},
  { time: 'පෙ.ව.8.45', title: 'ආරාධිත ගුරු වන්දනාව'},
  { time: 'පෙ.ව.9.00', title: 'යක්ඇනුම නර්තනය'},
  { time: 'පෙ.ව.9.45', title: 'ප්‍රධාන ආරාධිත අමුත්තාගේ කතාව'},
  { time: 'පෙ.ව.10.00', title: 'කුවේණි අස්නය නර්තනය'},
  { time: 'පෙ.ව.10.30', title: 'උදයප්‍රිය කුමාර ගුරුතුමාගේ කතාව, අමිල ඉලුක්කුඹුර ගුරුතුමාගේ කතාව'},
  { title: 'මව්පිය වන්දනාව'},
  { title: 'ගුරු වන්දනාව'},
  { title: 'තේ පැන් සංග්‍රහය'}
];
const PHOTOS = [
  '/gallery6.jpg',
  '/gallery1.jpg',
  '/gallery11.jpg',
  '/gallery8.jpg',  
  '/gallery10.jpg',
  '/gallery3.jpg',
  '/gallery2.jpg',
  '/gallery5.jpg',  
  '/gallery7.jpg',  
  '/gallery9.jpg',  
  '/gallery12.jpg',
  '/gallery13.jpg'
  
];
const MAPS_QUERY = 'Sri Thilakarama Viharaya, Madapatha Rd, Piliyandala';
const VENUE_NAME = MAPS_QUERY;
const CONTACTS = [
  { name: '[හරීන්ද්‍ර චාමර ගුරුතුමා]', role: 'නර්තන ගුරුවරයා', phone: '070 406 0715'},
  { name: '[රශ්මි තරූෂා ගුරුතුමිය]', role: 'නර්තන ගුරුවරයා', phone: '071 872 0044'},
];

function getTimeLeft() {
  const diff = Math.max(new Date(EVENT_DATE).getTime() - Date.now(), 0);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

function digitsOnly(str) {
  return str.replace(/\D/g, '');
}

function CountdownSection() {
  const [time, setTime] = useState(null);

  useEffect(() => {
    setTime(getTimeLeft());
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const pad = (n) => String(n).padStart(2, '0');
  const calendarUrl =
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
    encodeURIComponent('Ves Ceremony') +
    '&dates=20260801T013000Z/20260801T040000Z&details=' +
    encodeURIComponent('You are invited to the Ves Ceremony.') +
    '&location=' +
    encodeURIComponent(VENUE_NAME);

  return (
    <>
      <span className="eyebrow">Time remaining</span>
      <h2 className="title">Until the auspicious moment</h2>
      <Divider />
      <div className="cd-grid">
        <div className="cd-box"><div className="num">{time ? pad(time.days) : '--'}</div><div className="lbl">Days</div></div>
        <div className="cd-box"><div className="num">{time ? pad(time.hours) : '--'}</div><div className="lbl">Hours</div></div>
        <div className="cd-box"><div className="num">{time ? pad(time.minutes) : '--'}</div><div className="lbl">Minutes</div></div>
        <div className="cd-box"><div className="num">{time ? pad(time.seconds) : '--'}</div><div className="lbl">Seconds</div></div>
      </div>
      <div className="cta-row">
        <a className="btn solid" href={calendarUrl} target="_blank" rel="noreferrer">Add to calendar</a>
      </div>
    </>
  );
}

function StudentsSection() {
  return (
    <>
      <span className="eyebrow">Honoured this year</span>
      <h2 className="title">Students Receiving Ves</h2>
      <Divider />
      <div className="s-grid">
        {STUDENTS.map((s, i) => (
          <div className="s-card" key={i}>
            <div className="photo student-photo">
              <img src={s.photo} alt={s.name} />
            </div>
            <h3>{s.name}</h3>
            <div className="batch">{s.batch}</div>
          </div>
        ))}
      </div>
    </>
  );
}

function AgendaSection() {
  return (
    <>
      <span className="eyebrow">න්‍යාය පත්‍රය</span>
      <h2 className="title">න්‍යාය පත්‍රය</h2>
      <Divider />
      <div className="timeline">
        {AGENDA.map((item, i) => (
          <div className="t-item" key={i}>
            <div className="t-icon">{i + 1}</div>
            <div className="t-body">
              <div className="time">{item.time}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function GallerySection() {
  const [open, setOpen] = useState(null);
  return (
    <>
      <span className="eyebrow">මතක සටහන්</span>
      <h2 className="title">ගැලරිය</h2>
      <Divider />
      <div className="g-grid">
        {PHOTOS.map((src, i) => (
          <button key={src} className="gallery-tile" onClick={() => setOpen(i)} type="button">
            <Image src={src} alt={`Gallery photo ${i + 1}`} width={520} height={520} />
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="lightbox" onClick={() => setOpen(null)}>
          <button className="lightbox-photo" onClick={() => setOpen(null)} type="button">
            <Image src={PHOTOS[open]} alt={`Gallery photo ${open + 1}`} width={900} height={900} />
          </button>
        </div>
      )}
    </>
  );
}

function VenueSection() {
  return (
    <>
      <span className="eyebrow">මාර්ග උපදෙස්</span>
      <h2 className="title">ස්ථානය</h2>
      <Divider />
      <div className="venue-grid">
        <div className="map-slot">
          <iframe loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(MAPS_QUERY)}&output=embed`} />
        </div>
        
      </div>
    </>
  );
}

function ContactSection() {
  return (
    <>
      <span className="eyebrow">විමසීම්</span>
      <h2 className="title">සම්බන්ධ වන්න</h2>
      <Divider />
      <div className="c-grid">
        {CONTACTS.map((c, i) => (
          <div className="c-card" key={i}>
            <div className="avatar">♥</div>
            <h3>{c.name}</h3>
            <div className="role">{c.role}</div>
            <a href={`tel:+94${digitsOnly(c.phone).slice(1)}`}>{c.phone}</a>
            <a href={`https://wa.me/94${digitsOnly(c.phone).slice(1)}`} target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
        ))}
      </div>
    </>
  );
}

export default function OnePageSections() {
  const sections = [
    ['countdown', <CountdownSection key="countdown" />],
    ['students', <StudentsSection key="students" />],
    ['agenda', <AgendaSection key="agenda" />],
    ['gallery', <GallerySection key="gallery" />],
    ['venue', <VenueSection key="venue" />],
    ['contact', <ContactSection key="contact" />],
  ];

  return (
    <>
      {sections.map(([id, content]) => (
        <section className="scroll-section" id={id} key={id}>
          {content}
        </section>
      ))}
    </>
  );
}
