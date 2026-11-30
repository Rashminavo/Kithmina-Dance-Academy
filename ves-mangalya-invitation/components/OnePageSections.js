import { useEffect, useState } from 'react';
import Image from 'next/image';
import Divider from './Divider';

// Sri Lanka time = UTC+05:30
const EVENT_DATE = '2026-12-13T07:45:00+05:30';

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

const AGENDA = [
  {
    title: 'පෙර දින චාරිත්‍ර',
    when: '12 වන ශනි දිනය',
    place: 'ශ්‍රී නන්දාරාම පුරාණ විහාරය',
    items: [
      { time: 'සවස 4.00 - 5.30', title: 'බෝධි පූජාමය පින්කම' },
      { time: 'සවස 6.00 - 10.00', title: 'හඟල යැදීම' },
    ],
  },
  {
    title: 'එදිනට පූර්ව චාරිත්‍ර',
    when: '13 වන ඉරු දින',
    place: 'ශ්‍රී නන්දාරාම පුරාණ විහාරය',
    items: [
      { time: 'අළුයම 2.15 - 2.45', title: 'පිරිමි ළමුන් ස්නානය' },
      { time: 'අළුයම 2.45 - 3.30', title: 'ගැහැණු ළමුන් ස්නානය' },
      { time: 'අළුයම 3.45 - 5.00', title: 'වස්ත්‍ර වැළඳීම හා සූදානම් වීම' },
      { time: 'අළුයම 5.20 - 5.55', title: 'ආධුනික නර්තන ශිල්පීන්ට හිස වෙස් පැළඳවීම' },
      { time: 'අළුයම 6.00 - 6.20', title: 'ආධුනික නර්තන ශිල්පිනියන්ට ශීර්ෂාභරණ පැළඳවීම' },
    ],
  },
  {
    title: 'උත්සවසභාව',
    when: '13 වන ඉරු දින',
    place: 'නව සමගි ක්‍රීඩාපිටිය',
    items: [
      { time: 'අළුයම 6.20 - 6.50', title: 'ආධුනික ශිල්පීන් සභා ගර්භයට පෙරහරින් කැඳවාගෙන පැමිණීම' },
      { time: 'උදෑසන 6.45 - 8.00', title: 'කැවිලි මේසය ආරම්භ කිරීම' },
      { time: 'උදෑසන 7.00 - 7.10', title: 'සමූහ ඡායාරූපය ගැනීම' },
      { time: 'උදෑසන 7.10 - 7.35', title: 'මහායාතිකාව හා යහන් නිළ කිරීම' },
      { time: 'උදෑසන 7.35 - 7.55', title: 'මගුල් බෙර වාදනය' },
      { time: 'උදෑසන 7.55 - 8.05', title: 'පන්සිල් සමාදම් වීම හා උත්සව' },
      { time: 'උදෑසන 8.05 - 8.10', title: 'උත්සව සභා ආරම්භය' },
      { time: 'උදෑසන 8.10 - 8.15', title: 'පිළිගැනීමේ කතාව' },
      { time: 'උදෑසන 8.15 - 9.00', title: 'නමස්කාරය හා මංගල නර්තනය' },
      { time: 'උදෑසන 9.00 - 9.10', title: 'මා පිය වන්දනාව' },
      { time: 'උදෑසන 9.10 - 9.20', title: 'ජගත් ගුණවර්ධන ගුරුපියාණන්ගේ අදහස් දැක්වීම' },
      { time: 'උදෑසන 9.20 - 9.25', title: 'ආධුනික ශිල්පීන්ට සහතිකපත් ප්‍රධානය - පළමු අදියර' },
      { time: 'උදෑසන 9.25 - 9.40', title: 'ආරාධිත ගුරු මව්පියවරුන් වෙනුවෙන් ගුරු පඬුරු පිරිනැමීම' },
      { time: 'උදෑසන 9.40 - 9.55', title: 'දෙවන නර්තනය - සත්කෝරලයේ බුලත් පදය' },
      { time: 'උදෑසන 9.55 - 10.05', title: 'මහේෂ් උමගීලිය ගුරුපියාණන්ගේ අදහස් දැක්වීම' },
      { time: 'උදෑසන 10.05 - 10.10', title: 'ආධුනික ශිල්පීන්ට සහතිකපත් ප්‍රධානය - දෙවන අදියර' },
      { time: 'උදෑසන 10.10 - 10.20', title: 'කිත්මිණ නර්තන පාසලේ ආදී හා වත්මන් සිසු නර්තනය' },
      { time: 'උදෑසන 10.20 - 10.35', title: 'කිත්මිණ නර්තන පාසල 2026 වසරේ ලැබූ ජයග්‍රාහී සහතික පත්‍ර පිරිනැමීම' },
      { time: 'උදෑසන 10.35 - 11.15', title: 'කුවේණි අස්න පර්යේෂණාත්මක පෙළපාලිය' },
      { time: 'උදෑසන 11.15 - 11.20', title: 'ආචාර්ය රවිබන්දු විද්‍යාපති ගුරුපියාණන්ගේ අදහස් දැක්වීම' },
      { time: 'උදෑසන 11.20 - 11.25', title: 'ආධුනික ශිල්පීන්ට සහතිකපත් ප්‍රධානය - තෙවන අදියර' },
      { time: 'උදෑසන 11.25 - 11.30', title: 'ගුරු වන්දනාව' },
      { time: 'උදෑසන 11.30 - 11.35', title: 'ස්තුති කතාව' },
      { time: 'උදෑසන 11.35 - 11.40', title: 'සභා නිමාව' },
    ],
  },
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
  '/gallery13.jpg',
];

// NOTE: coordinates were taken from your two Google Maps links.
// If the temple / ground are the other way round, just swap the two `link`, `lat`, `lng` sets.
const VENUES = [
  {
    name: 'ශ්‍රී නන්දාරාම පුරාණ විහාරය',
    note: 'පෙර දින හා එදිනට පූර්ව චාරිත්‍ර',
    lat: 6.7801728,
    lng: 79.9477234,
    link: 'https://maps.app.goo.gl/YUSFNmVQ8UhqEdj76',
  },
  {
    name: 'නව සමගි ක්‍රීඩාපිටිය',
    note: 'උත්සවසභාව (SOS ළමා ගම්මානය ඉදිරිපිට)',
    lat: 6.7791204,
    lng: 79.9499283,
    link: 'https://maps.app.goo.gl/FgDuppPVPKFs97SbA',
  },
];

const CONTACTS = [
  { name: 'ඔජිත් කිත්මින', role: 'නර්තන ගුරුවරයා', phone: '076 380 6441' },
  { name: 'දිනලි නානායක්කාර',phone: '070 406 0703' },
  { name: 'සුජාතා චන්ද්‍රසිරි',phone: '070 258 0720' },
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

  // 13 Dec 2026, 6.20 AM - 11.40 AM Sri Lanka time (= 00:50Z - 06:10Z)
  const calendarUrl =
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' +
    encodeURIComponent('කලඑළි මංගල්‍ය 2026 - කිත්මිණ නර්තන පාසල') +
    '&dates=20261213T005000Z/20261213T061000Z&details=' +
    encodeURIComponent('කලඑළි අභිෂේකප්‍රාප්ත උළෙලට ඔබට ගෞරවනීය ආරාධනාවයි.') +
    '&location=' +
    encodeURIComponent(VENUES[1].name);

  const boxes = [
    ['දින', time && time.days],
    ['පැය', time && pad(time.hours)],
    ['මිනිත්තු', time && pad(time.minutes)],
    ['තත්පර', time && pad(time.seconds)],
  ];

  return (
    <>
      <span className="eyebrow">ඉතිරි කාලය</span>
      <h2 className="title">සුභ මුහුර්තයට තව</h2>
      <Divider />
      <div className="cd-grid">
        {boxes.map(([label, value]) => (
          <div className="cd-box" key={label}>
            <div className="num">{time ? value : '--'}</div>
            <div className="lbl">{label}</div>
          </div>
        ))}
      </div>
      <div className="cta-row">
        <a className="btn solid" href={calendarUrl} target="_blank" rel="noreferrer">
          දින දර්ශනයට එක් කරන්න
        </a>
      </div>
    </>
  );
}

function StudentsSection() {
  return (
    <>
      <span className="eyebrow">මෙවර අභිෂේකය</span>
      <h2 className="title">කලඑළි අභිෂේකප්‍රාප්ත ශිෂ්‍ය ශිෂ්‍යාවෝ</h2>
      <Divider />
      <div className="s-grid">
        {STUDENTS.map((s) => {
          const rows = [
            ['වයස', s.age],
            ['උපන් දිනය', s.dob],
            ['පාසල', s.school],
            ['මව', s.mother],
            ['පියා', s.father],
          ];
          return (
            <div className="s-card" key={s.photo}>
              <div className="photo student-photo">
                <img src={s.photo} alt={s.name} loading="lazy" />
              </div>
              <h3>{s.name}</h3>
              <dl className="s-details">
                {rows.map(([label, value]) => (
                  <div className="s-row" key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          );
        })}
      </div>
    </>
  );
}

function AgendaSection() {
  return (
    <>
      <span className="eyebrow">උත්සව වැඩසටහන</span>
      <h2 className="title">න්‍යාය පත්‍රය</h2>
      <Divider />
      {AGENDA.map((group) => (
        <div className="agenda-group" key={group.title}>
          <div className="agenda-head">
            <h3>{group.title}</h3>
            <p>
              {group.when} • {group.place}
            </p>
          </div>
          <div className="timeline">
            {group.items.map((item, i) => (
              <div className="t-item" key={`${group.title}-${i}`}>
                <div className="t-icon">{i + 1}</div>
                <div className="t-body">
                  <div className="time">{item.time}</div>
                  <h3>{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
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
      <h2 className="title">ස්ථාන</h2>
      <Divider />
      <div className="venue-grid">
        {VENUES.map((v) => (
          <div className="venue-card" key={v.name}>
            <h3>{v.name}</h3>
            <p className="v-note">{v.note}</p>
            <div className="map-slot">
              <iframe
                title={v.name}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${v.lat},${v.lng}&z=17&output=embed`}
              />
            </div>
            <a className="btn solid" href={v.link} target="_blank" rel="noreferrer">
              Google Maps හි විවෘත කරන්න
            </a>
          </div>
        ))}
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
        {CONTACTS.map((c) => (
          <div className="c-card" key={c.phone}>
            <div className="avatar">♥</div>
            <h3>{c.name}</h3>
            <div className="role">{c.role}</div>
            <a href={`tel:+94${digitsOnly(c.phone).slice(1)}`}>{c.phone}</a>
            <a href={`https://wa.me/94${digitsOnly(c.phone).slice(1)}`} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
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