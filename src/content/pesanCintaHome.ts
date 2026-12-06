export type HomeLocale = 'id' | 'ms';

export type HomeCta = {
  label: string;
  href: string;
  trackingTarget: string;
};

export type HomeContact = {
  name: string;
  phone: string;
};

export type HomeMedia = {
  src: string;
  alt: string;
};

/** A past event that has its own recap page. */
export type HomeRecap = {
  kicker: string;
  title: string;
  meta: string;
  href: string;
  media: HomeMedia;
};

export type HomeEvent = {
  label: string;
  title: string;
  tagline?: string;
  summary: string;
  media: string;
  gallery?: readonly string[];
  date?: string;
  duration?: string;
  venue?: string;
  city?: string;
  organizer?: string;
  poweredBy?: string;
  trainers?: string;
  contacts?: readonly HomeContact[];
  cta?: HomeCta;
};

export type HomePageContent = {
  languageName: string;
  languageLabel: string;
  skipLabel: string;
  menuLabel: string;
  closeMenuLabel: string;
  navigation: {
    about: string;
    team: string;
    missions: string;
    activities: string;
  };
  hero: {
    label: string;
    headline: string;
    /** The word in the headline that is set in gold italics. */
    emphasis: string;
    summary: string;
    cta: HomeCta;
    secondaryCta: HomeCta;
    scrollHint: string;
    media: HomeMedia;
    cards: readonly HomeMedia[];
    manifestoLabel: string;
    /** The brand statement, kept in English in every locale. */
    manifesto: string;
  };
  about: {
    label: string;
    title: string;
    paragraphs: readonly string[];
    signOff: string;
    foundersLabel: string;
    founders: readonly (HomeMedia & { name: string })[];
  };
  team: {
    label: string;
    title: string;
    summary: string;
    posters: readonly {
      src: string;
      alt: string;
    }[];
  };
  missions: {
    label: string;
    title: string;
    featured: {
      title: string;
      description: string;
      media: string;
      mediaAlt: string;
    };
    supporting: readonly {
      title: string;
      description: string;
      media: string;
      mediaAlt: string;
    }[];
  };
  activities: {
    label: string;
    title: string;
    detailsLabels: {
      date: string;
      venue: string;
      city: string;
      duration: string;
      organizer: string;
      poweredBy: string;
      trainers: string;
      contact: string;
    };
    past: HomeEvent;
    galleryLabel: string;
    galleryAlt: string;
    recapCta: string;
    recaps: readonly HomeRecap[];
    upcoming: HomeEvent;
    upcomingEvents: HomeEvent[];
  };
  footer: {
    statement: string;
    partnerLabel: string;
    navLabel: string;
    ssmLabel: string;
    copyright: string;
  };
};

export type HomeSectionKey = 'tentang' | 'tim' | 'misi' | 'kegiatan';

/** Standalone routes for each navbar item, so they can be linked from other pages. */
export const homeSectionPaths: Record<HomeSectionKey, string> = {
  tentang: '/tentang',
  tim: '/tim',
  misi: '/misi',
  kegiatan: '/kegiatan',
};

export const homeSectionOrder: readonly HomeSectionKey[] = ['tentang', 'tim', 'misi', 'kegiatan'];

export const defaultHomeLocale: HomeLocale = 'id';
export const homeLocaleOrder: readonly HomeLocale[] = ['id', 'ms'];

const manifesto = 'We stand for a world where love leads, heals, and connects us.';

// Workshop postcards: 4:5 cards from The Inner Compass Workshop, in the order
// they drift past in the activities section.
const postcardGallery = [
  '/home/g1-lg.webp',
  '/home/g11-lg.webp',
  '/home/g16-lg.webp',
  '/home/g3-lg.webp',
  '/home/g12-lg.webp',
  '/home/g13-lg.webp',
  '/home/g6-lg.webp',
  '/home/g17-lg.webp',
] as const;

export const homeLocales: Record<HomeLocale, HomePageContent> = {
  id: {
    languageName: 'Bahasa Indonesia',
    languageLabel: 'Pilihan bahasa',
    skipLabel: 'Langsung ke isi',
    menuLabel: 'Buka menu',
    closeMenuLabel: 'Tutup menu',
    navigation: {
      about: 'Tentang',
      team: 'Tim',
      missions: 'Misi',
      activities: 'Kegiatan',
    },
    hero: {
      label: 'Pesan Cinta',
      headline: 'Kita semua butuh ruang untuk pulang ke diri sendiri.',
      emphasis: 'pulang',
      summary: 'Pesan Cinta adalah ruang untuk berhenti sejenak, mendengar diri, dan merawat hubungan yang paling berarti.',
      cta: {
        label: 'Lihat kegiatan kami',
        href: '#kegiatan',
        trackingTarget: 'home-activities',
      },
      secondaryCta: {
        label: 'Tentang kami',
        href: '#tentang',
        trackingTarget: 'home-about',
      },
      scrollHint: 'Gulir untuk masuk',
      media: {
        src: '/disconnect-to-reconnect/dsc02604-lg.webp',
        alt: 'Seluruh peserta berfoto bersama di dalam ballroom',
      },
      cards: [
        { src: '/home/g17-lg.webp', alt: 'Peserta The Inner Compass Workshop berfoto bersama' },
        { src: '/home/g3-lg.webp', alt: 'Swafoto peserta dan trainer The Inner Compass Workshop' },
      ],
      manifestoLabel: 'Yang kami percaya',
      manifesto,
    },
    about: {
      label: 'Tentang Pesan Cinta',
      title: 'Tempat untuk datang apa adanya.',
      paragraphs: [
        'Di Pesan Cinta, kamu tidak perlu punya semua jawaban. Kami mempertemukan orang-orang yang ingin memahami diri, merawat hubungan, dan menjalani hidup dengan lebih hadir.',
        'Melalui percakapan, gerak, dan refleksi, kita belajar mendengar apa yang sering tenggelam oleh kesibukan—lalu melangkah pelan, bersama.',
      ],
      signOff: 'Dengan cinta,',
      foundersLabel: 'Pendiri Pesan Cinta',
      founders: [
        { name: 'Mimi', src: '/home/mimi-lg.webp', alt: 'Mimi, pendiri Pesan Cinta' },
        { name: 'Zai', src: '/home/zai-lg.webp', alt: 'Zai, pendiri Pesan Cinta' },
      ],
    },
    team: {
      label: 'Tim kami',
      title: 'Orang-orang di balik The Inner Compass.',
      summary: 'Para trainer serta tim Malaysia, Makassar dan Bali yang menyiapkan setiap ruang perjumpaan dengan hati.',
      posters: [
        {
          src: '/uploads/team-trainers.jpeg',
          alt: 'The Inner Compass Team, The Trainers: Tunku Nina Mansur dan Jonelle Huang',
        },
        {
          src: '/uploads/team-makassar.jpeg',
          alt: 'The Inner Compass Team Makassar: Jack, Gio Vanny, dan Jumran',
        },
        {
          src: '/uploads/team-bali.jpeg',
          alt: 'The Inner Compass Team Bali: Julia (Entrepreneur) dan Febry (Caregiver)',
        },
      ],
    },
    missions: {
      label: 'Misi kami',
      title: 'Hal-hal kecil yang kami jaga di setiap perjumpaan.',
      featured: {
        title: 'Mendengar lebih dalam',
        description: 'Kami memberi ruang pada cerita, emosi, dan kebutuhan yang kerap tak sempat didengar—tanpa menghakimi atau terburu-buru.',
        media: '/home/g7-lg.webp',
        mediaAlt: 'Peserta menyimak sesi workshop',
      },
      supporting: [
        {
          title: 'Berani melangkah pelan',
          description: 'Kami percaya langkah kecil yang sesuai dengan diri sendiri tetap berarti. Kamu tidak harus menjalaninya seorang diri.',
          media: '/home/g9-lg.webp',
          mediaAlt: 'Peserta berbagi cerita di depan kelompok',
        },
        {
          title: 'Merawat hubungan yang kita bawa pulang',
          description: 'Membawa lebih banyak kehadiran, empati, dan keberanian untuk berbicara jujur ke dalam relasi sehari-hari.',
          media: '/home/g12-lg.webp',
          mediaAlt: 'Peserta dan trainer berswafoto bersama',
        },
      ],
    },
    activities: {
      label: 'Kegiatan',
      title: 'Bertemu, bergerak, lalu pulang dengan cerita baru.',
      detailsLabels: {
        date: 'Tanggal',
        venue: 'Lokasi',
        city: 'Kota',
        duration: 'Keterangan',
        organizer: 'Penyelenggara',
        poweredBy: 'Didukung oleh',
        trainers: 'Trainer',
        contact: 'Kontak (WhatsApp)',
      },
      past: {
        label: 'Ruang yang telah kami buka',
        title: 'Jejak perjumpaan yang masih kami ingat',
        summary: 'Setiap pertemuan memberi kita waktu untuk bergerak, mendengar, dan melihat diri—bersama orang-orang yang juga sedang bertumbuh.',
        media: '/home/g1-lg.webp',
        gallery: postcardGallery,
      },
      galleryLabel: 'Kartu pos dari The Inner Compass Workshop',
      galleryAlt: 'Kegiatan dan perjumpaan Pesan Cinta',
      recapCta: 'Lihat rekap',
      recaps: [
        {
          kicker: 'Pesan Cinta Hanan Attaki',
          title: 'Disconnect to Reconnect',
          meta: '6 September 2026 · Kuala Lumpur',
          href: '/disconnect-to-reconnect',
          media: { src: '/disconnect-to-reconnect/dsc02186-lg.webp', alt: 'Peserta menyimak sesi Disconnect to Reconnect' },
        },
        {
          kicker: 'Pesan Cinta Hanan Attaki',
          title: 'Tuhan, Kenapa Saya?',
          meta: '28 November 2026 · Sabah',
          href: '/tuhan-kenapa-saya',
          media: { src: '/tuhan-kenapa-saya/tks-009-lg.webp', alt: 'Aula penuh peserta di bawah cahaya panggung' },
        },
      ],
      upcoming: {
        label: 'Kegiatan berikutnya',
        title: 'The Inner Compass Escape Bali Batch 5',
        tagline: 'Hidupmu, Kamu Navigatornya!',
        summary: 'Tiga hari menepi di Bali untuk berhenti sejenak, merefleksikan diri, dan mengambil kendali penuh atas kompas hidupmu.',
        media: '/uploads/ticw-batch-5-bali-2027.jpeg',
        date: '22-24 Januari 2027',
        duration: 'Workshop 3 Hari',
        venue: 'Denpasar, Bali',
        city: 'Indonesia',
        organizer: 'Pesan Cinta',
        poweredBy: 'Jalan Bareng Yuk! & Sultanah',
        trainers: 'Tunku Nina Mansur & Jonelle Huang',
        contacts: [
          { name: 'Febry', phone: '+6281808222993' },
          { name: 'Zai', phone: '+60133097710' },
        ],
        cta: {
          label: 'Lihat workshop',
          href: '/the-inner-compass-workshop?batch=5',
          trackingTarget: 'inner-compass-escape-bali-batch-5',
        },
      },
      upcomingEvents: [
        {
          label: 'Kegiatan berikutnya',
          title: 'The Inner Compass Escape Bali Batch 5',
          tagline: 'Hidupmu, Kamu Navigatornya!',
          summary: 'Tiga hari menepi di Bali untuk berhenti sejenak, merefleksikan diri, dan mengambil kendali penuh atas kompas hidupmu.',
          media: '/uploads/ticw-batch-5-bali-2027.jpeg',
          date: '22-24 Januari 2027',
          duration: 'Workshop 3 Hari',
          venue: 'Denpasar, Bali',
          city: 'Indonesia',
          organizer: 'Pesan Cinta',
          poweredBy: 'Jalan Bareng Yuk! & Sultanah',
          trainers: 'Tunku Nina Mansur & Jonelle Huang',
          contacts: [
            { name: 'Febry', phone: '+6281808222993' },
            { name: 'Zai', phone: '+60133097710' },
          ],
          cta: {
            label: 'Lihat workshop',
            href: '/the-inner-compass-workshop?batch=5',
            trackingTarget: 'inner-compass-escape-bali-batch-5',
          },
        },
        {
          label: 'Kegiatan berikutnya',
          title: 'The Inner Compass Workshop Batch 6',
          tagline: 'Hidupmu, Kamu Navigatornya!',
          summary: 'Dua hari untuk menepi dari kebisingan dan mengambil kendali penuh atas kompas hidupmu.',
          media: '/uploads/ticw-batch-6-makassar.jpeg',
          date: '17-18 April 2027',
          duration: 'Workshop 2 Hari',
          venue: 'Kota Makassar',
          city: 'Indonesia',
          organizer: 'Pesan Cinta',
          poweredBy: 'Jeckstore, Kemas Ki, Makanja Factory, dan Qofftea',
          trainers: 'Tunku Nina Mansur & Jonelle Huang',
          contacts: [
            { name: 'Vanny', phone: '+6281356676933' },
            { name: 'Zai', phone: '+60133097710' },
          ],
          cta: {
            label: 'Lihat workshop',
            href: '/the-inner-compass-workshop?batch=6',
            trackingTarget: 'inner-compass-workshop-batch-6',
          },
        },
      ],
    },
    footer: {
      statement: 'Semoga kita selalu punya ruang untuk pulih, berhubung, dan pulang pada cinta.',
      partnerLabel: 'Bersama Startup Global',
      navLabel: 'Jelajahi',
      ssmLabel: 'SSM Verified Business',
      copyright: '© 2026 Pesan Cinta',
    },
  },
  ms: {
    languageName: 'Bahasa Malaysia',
    languageLabel: 'Pilihan bahasa',
    skipLabel: 'Terus ke kandungan',
    menuLabel: 'Buka menu',
    closeMenuLabel: 'Tutup menu',
    navigation: {
      about: 'Tentang',
      team: 'Pasukan',
      missions: 'Misi',
      activities: 'Aktiviti',
    },
    hero: {
      label: 'Pesan Cinta',
      headline: 'Kita semua perlukan ruang untuk pulang kepada diri sendiri.',
      emphasis: 'pulang',
      summary: 'Pesan Cinta ialah ruang untuk berhenti sejenak, mendengar diri, dan menjaga hubungan yang paling bermakna.',
      cta: {
        label: 'Lihat aktiviti kami',
        href: '#kegiatan',
        trackingTarget: 'home-activities',
      },
      secondaryCta: {
        label: 'Tentang kami',
        href: '#tentang',
        trackingTarget: 'home-about',
      },
      scrollHint: 'Tatal untuk masuk',
      media: {
        src: '/disconnect-to-reconnect/dsc02604-lg.webp',
        alt: 'Semua peserta bergambar bersama di dalam ballroom',
      },
      cards: [
        { src: '/home/g17-lg.webp', alt: 'Peserta The Inner Compass Workshop bergambar bersama' },
        { src: '/home/g3-lg.webp', alt: 'Swafoto peserta dan jurulatih The Inner Compass Workshop' },
      ],
      manifestoLabel: 'Yang kami percaya',
      manifesto,
    },
    about: {
      label: 'Tentang Pesan Cinta',
      title: 'Tempat untuk datang seadanya.',
      paragraphs: [
        'Di Pesan Cinta, kamu tidak perlu mempunyai semua jawapan. Kami mempertemukan orang yang ingin memahami diri, menjaga hubungan, dan menjalani hidup dengan lebih hadir.',
        'Melalui perbualan, gerak, dan refleksi, kita belajar mendengar apa yang sering tenggelam dalam kesibukan—kemudian melangkah perlahan-lahan, bersama.',
      ],
      signOff: 'Dengan penuh kasih,',
      foundersLabel: 'Pengasas Pesan Cinta',
      founders: [
        { name: 'Mimi', src: '/home/mimi-lg.webp', alt: 'Mimi, pengasas Pesan Cinta' },
        { name: 'Zai', src: '/home/zai-lg.webp', alt: 'Zai, pengasas Pesan Cinta' },
      ],
    },
    team: {
      label: 'Pasukan kami',
      title: 'Orang-orang di sebalik The Inner Compass.',
      summary: 'Para jurulatih serta pasukan Malaysia, Makassar dan Bali yang menyediakan setiap ruang pertemuan dengan sepenuh hati.',
      posters: [
        {
          src: '/uploads/team-trainers.jpeg',
          alt: 'The Inner Compass Team, The Trainers: Tunku Nina Mansur dan Jonelle Huang',
        },
        {
          src: '/uploads/team-makassar.jpeg',
          alt: 'The Inner Compass Team Makassar: Jack, Gio Vanny, dan Jumran',
        },
        {
          src: '/uploads/team-bali.jpeg',
          alt: 'The Inner Compass Team Bali: Julia (Entrepreneur) dan Febry (Caregiver)',
        },
      ],
    },
    missions: {
      label: 'Misi kami',
      title: 'Hal-hal kecil yang kami jaga dalam setiap pertemuan.',
      featured: {
        title: 'Mendengar lebih dalam',
        description: 'Kami memberi ruang untuk cerita, emosi, dan keperluan yang sering tidak sempat didengar—tanpa menghakimi atau terburu-buru.',
        media: '/home/g7-lg.webp',
        mediaAlt: 'Peserta mendengar sesi bengkel dengan teliti',
      },
      supporting: [
        {
          title: 'Berani melangkah perlahan',
          description: 'Kami percaya langkah kecil yang selari dengan diri sendiri tetap bermakna. Kamu tidak perlu melaluinya seorang diri.',
          media: '/home/g9-lg.webp',
          mediaAlt: 'Peserta berkongsi cerita di hadapan kumpulan',
        },
        {
          title: 'Menjaga hubungan yang kita bawa pulang',
          description: 'Membawa lebih banyak kehadiran, empati, dan keberanian untuk berbual dengan jujur dalam hubungan setiap hari.',
          media: '/home/g12-lg.webp',
          mediaAlt: 'Peserta dan jurulatih berswafoto bersama',
        },
      ],
    },
    activities: {
      label: 'Aktiviti',
      title: 'Bertemu, bergerak, lalu pulang dengan cerita baharu.',
      detailsLabels: {
        date: 'Tarikh',
        venue: 'Lokasi',
        city: 'Kota',
        duration: 'Keterangan',
        organizer: 'Penganjur',
        poweredBy: 'Disokong oleh',
        trainers: 'Jurulatih',
        contact: 'Hubungi (WhatsApp)',
      },
      past: {
        label: 'Ruang yang telah kami buka',
        title: 'Jejak pertemuan yang masih kami ingat',
        summary: 'Setiap pertemuan memberi kita waktu untuk bergerak, mendengar, dan melihat diri—bersama orang yang juga sedang bertumbuh.',
        media: '/home/g1-lg.webp',
        gallery: postcardGallery,
      },
      galleryLabel: 'Poskad dari The Inner Compass Workshop',
      galleryAlt: 'Aktiviti dan pertemuan Pesan Cinta',
      recapCta: 'Lihat rekap',
      recaps: [
        {
          kicker: 'Pesan Cinta Hanan Attaki',
          title: 'Disconnect to Reconnect',
          meta: '6 September 2026 · Kuala Lumpur',
          href: '/disconnect-to-reconnect',
          media: { src: '/disconnect-to-reconnect/dsc02186-lg.webp', alt: 'Peserta mendengar sesi Disconnect to Reconnect' },
        },
        {
          kicker: 'Pesan Cinta Hanan Attaki',
          title: 'Tuhan, Kenapa Saya?',
          meta: '28 November 2026 · Sabah',
          href: '/tuhan-kenapa-saya',
          media: { src: '/tuhan-kenapa-saya/tks-009-lg.webp', alt: 'Dewan penuh peserta di bawah cahaya pentas' },
        },
      ],
      upcoming: {
        label: 'Aktiviti seterusnya',
        title: 'The Inner Compass Escape Bali Batch 5',
        tagline: 'Hidupmu, Kamu Navigatornya!',
        summary: 'Tiga hari berundur sejenak di Bali untuk berhenti, merenung diri, dan mengambil kawalan penuh ke atas hala tuju hidupmu.',
        media: '/uploads/ticw-batch-5-bali-2027.jpeg',
        date: '22-24 Januari 2027',
        duration: 'Bengkel 3 Hari',
        venue: 'Denpasar, Bali',
        city: 'Indonesia',
        organizer: 'Pesan Cinta',
        poweredBy: 'Jalan Bareng Yuk! & Sultanah',
        trainers: 'Tunku Nina Mansur & Jonelle Huang',
        contacts: [
          { name: 'Febry', phone: '+6281808222993' },
          { name: 'Zai', phone: '+60133097710' },
        ],
        cta: {
          label: 'Lihat workshop',
          href: '/the-inner-compass-workshop?batch=5',
          trackingTarget: 'inner-compass-escape-bali-batch-5',
        },
      },
      upcomingEvents: [
        {
          label: 'Aktiviti seterusnya',
          title: 'The Inner Compass Escape Bali Batch 5',
          tagline: 'Hidupmu, Kamu Navigatornya!',
          summary: 'Tiga hari berundur sejenak di Bali untuk berhenti, merenung diri, dan mengambil kawalan penuh ke atas hala tuju hidupmu.',
          media: '/uploads/ticw-batch-5-bali-2027.jpeg',
          date: '22-24 Januari 2027',
          duration: 'Bengkel 3 Hari',
          venue: 'Denpasar, Bali',
          city: 'Indonesia',
          organizer: 'Pesan Cinta',
          poweredBy: 'Jalan Bareng Yuk! & Sultanah',
          trainers: 'Tunku Nina Mansur & Jonelle Huang',
          contacts: [
            { name: 'Febry', phone: '+6281808222993' },
            { name: 'Zai', phone: '+60133097710' },
          ],
          cta: {
            label: 'Lihat workshop',
            href: '/the-inner-compass-workshop?batch=5',
            trackingTarget: 'inner-compass-escape-bali-batch-5',
          },
        },
        {
          label: 'Aktiviti seterusnya',
          title: 'The Inner Compass Workshop Batch 6',
          tagline: 'Hidupmu, Kamu Navigatornya!',
          summary: 'Dua hari untuk menjauh sejenak daripada kebisingan dan mengambil kawalan penuh ke atas hala tuju hidupmu.',
          media: '/uploads/ticw-batch-6-makassar.jpeg',
          date: '17-18 April 2027',
          duration: 'Bengkel 2 Hari',
          venue: 'Kota Makassar',
          city: 'Indonesia',
          organizer: 'Pesan Cinta',
          poweredBy: 'Jeckstore, Kemas Ki, Makanja Factory, dan Qofftea',
          trainers: 'Tunku Nina Mansur & Jonelle Huang',
          contacts: [
            { name: 'Vanny', phone: '+6281356676933' },
            { name: 'Zai', phone: '+60133097710' },
          ],
          cta: {
            label: 'Lihat workshop',
            href: '/the-inner-compass-workshop?batch=6',
            trackingTarget: 'inner-compass-workshop-batch-6',
          },
        },
      ],
    },
    footer: {
      statement: 'Semoga kita sentiasa mempunyai ruang untuk pulih, berhubung, dan pulang kepada cinta.',
      partnerLabel: 'Bersama Startup Global',
      navLabel: 'Terokai',
      ssmLabel: 'SSM Verified Business',
      copyright: '© 2026 Pesan Cinta',
    },
  },
};

