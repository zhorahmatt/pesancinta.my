// Content for the "Disconnect to Reconnect" event recap page.
//
// Event facts (name, date, time, venue, speaker and moderator names, "Powered
// by") are taken from the event's own stage backdrop. Photos are the official
// event photography, resized from the organiser's Google Drive folder into
// /public/disconnect-to-reconnect (file names keep the original DSC numbers).

export type DtrLocale = 'ms' | 'id';

export const dtrLocales: readonly DtrLocale[] = ['ms', 'id'];
export const dtrDefaultLocale: DtrLocale = 'ms';

export type DtrOrientation = 'landscape' | 'portrait';
export type DtrGalleryCategory = 'pentas' | 'hadirin' | 'momen';

export type DtrPhoto = {
  id: string;
  orientation: DtrOrientation;
  alt: string;
};

export type DtrGalleryPhoto = DtrPhoto & { category: DtrGalleryCategory };

const photoBase = '/disconnect-to-reconnect';

const photoWidths: Record<DtrOrientation, { sm: number; lg: number; ratio: number }> = {
  landscape: { sm: 800, lg: 1600, ratio: 3 / 2 },
  portrait: { sm: 600, lg: 1200, ratio: 2 / 3 },
};

export function getPhotoSources(photo: DtrPhoto) {
  const { sm, lg, ratio } = photoWidths[photo.orientation];
  return {
    src: `${photoBase}/${photo.id}-lg.webp`,
    srcSet: `${photoBase}/${photo.id}-sm.webp ${sm}w, ${photoBase}/${photo.id}-lg.webp ${lg}w`,
    width: lg,
    height: Math.round(lg / ratio),
  };
}

const landscape = (id: string, alt: string): DtrPhoto => ({ id, orientation: 'landscape', alt });
const portrait = (id: string, alt: string): DtrPhoto => ({ id, orientation: 'portrait', alt });

export const dtrPhotos = {
  hero: landscape('dsc02495', 'Hadirin memenuhi ballroom, menghadap skrin pentas yang menyala'),
  stageMain: landscape('dsc02441', 'Dua kerusi di atas pentas dengan latar Disconnect to Reconnect'),
  stageSide: [
    landscape('dsc02385', 'Perbualan di atas pentas dari jarak dekat'),
    landscape('dsc02578', 'Suasana pentas dalam hitam putih'),
  ],
  closing: landscape('dsc02604', 'Foto bersama seluruh hadirin di dalam ballroom'),
} as const;

export const dtrStoryPhotos: readonly DtrPhoto[] = [
  landscape('dsc01876', 'Sukarelawan menyambut hadirin di meja pendaftaran'),
  landscape('dsc02007', 'Sesi dibuka di atas pentas dengan latar Disconnect to Reconnect'),
  landscape('dsc02239', 'Sesi perkongsian di pentas dengan skrin besar di belakang'),
  landscape('dsc02450', 'Seorang hadirin berdiri mengajukan soalan dengan mikrofon'),
  landscape('dsc02629', 'Sekumpulan hadirin bergambar bersama selepas sesi'),
];

export const dtrFacesPhotos: readonly DtrPhoto[] = [
  portrait('dsc02060', 'Seorang hadirin mendengar dengan penuh perhatian'),
  portrait('dsc02208', 'Seorang hadirin mencatat di buku nota'),
  portrait('dsc02311', 'Seorang hadirin tersenyum ketika sesi berlangsung'),
  portrait('dsc02058', 'Seorang hadirin menyimak sambil berpeluk tubuh'),
  portrait('dsc02199', 'Seorang hadirin memandang ke arah pentas'),
  portrait('dsc02369', 'Seorang hadirin berbicara dengan mikrofon ketika soal jawab'),
  portrait('dsc02364', 'Seorang hadirin menyimak di tengah ballroom'),
  portrait('dsc02218', 'Seorang hadirin mendengar dari barisan tengah'),
  portrait('dsc02182', 'Seorang hadirin tersenyum sambil memegang pen'),
  portrait('dsc02317', 'Seorang hadirin mengajukan soalan dengan mikrofon'),
  portrait('dsc02514', 'Seorang hadirin memandang ke pentas'),
  portrait('dsc02484', 'Seorang hadirin menyimak dengan tenang'),
];

const g = (category: DtrGalleryCategory, photo: DtrPhoto): DtrGalleryPhoto => ({ ...photo, category });

// Ordered so the "all" view alternates orientation and subject.
export const dtrGalleryPhotos: readonly DtrGalleryPhoto[] = [
  g('hadirin', landscape('dsc01905', 'Ballroom dilihat dari pentas, dipenuhi hadirin di bawah candelier')),
  g('pentas', portrait('dsc02038', 'Sesi dibuka dengan mikrofon di tangan')),
  g('momen', landscape('dsc01879', 'Hadirin tiba di meja pendaftaran')),
  g('hadirin', portrait('dsc02373', 'Seorang hadirin berbicara ketika sesi soal jawab')),
  g('pentas', landscape('dsc02581', 'Perbualan di pentas dari sisi')),
  g('momen', portrait('dsc02028', 'Catatan ditulis tangan di buku nota')),
  g('hadirin', landscape('dsc02279', 'Hadirin merakam momen di pentas dari tempat duduk')),
  g('pentas', portrait('dsc02154', 'Perkongsian dari kerusi pentas')),
  g('hadirin', landscape('dsc01923', 'Barisan hadirin menyimak dari tempat duduk')),
  g('momen', portrait('dsc01948', 'Suasana di meja ZIKRA di luar ballroom')),
  g('hadirin', landscape('dsc02550', 'Ballroom penuh dalam hitam putih')),
  g('hadirin', portrait('dsc02452', 'Seorang hadirin mengajukan soalan')),
  g('momen', landscape('dsc02356', 'Skrin kamera merakam sesi di pentas')),
  g('pentas', portrait('dsc02322', 'Potret dari kerusi pentas')),
  g('hadirin', landscape('dsc02151', 'Hadirin memenuhi ballroom dari hadapan hingga belakang')),
  g('hadirin', portrait('dsc02469', 'Seorang hadirin berkongsi soalan dengan mikrofon')),
  g('momen', landscape('dsc02626', 'Tiga sahabat tersenyum ke arah kamera')),
  g('pentas', portrait('dsc02428', 'Skrin pentas dalam hitam putih di atas barisan hadirin')),
  g('hadirin', landscape('dsc02202', 'Hadirin menyimak dari barisan hadapan')),
  g('momen', portrait('dsc02108', 'Pendaftaran di lobi sebelum sesi bermula')),
  g('pentas', landscape('dsc01869', 'Pengacara majlis membuka acara di podium')),
  g('hadirin', portrait('dsc02490', 'Hadirin mencatat ketika sesi berlangsung')),
  g('hadirin', landscape('dsc02270', 'Hadirin dan skrin pentas dalam hitam putih')),
  g('momen', portrait('dsc02647', 'Dua sahabat bergambar selepas sesi')),
  g('hadirin', landscape('dsc02186', 'Hadirin menyimak dengan penuh perhatian')),
  g('momen', landscape('dsc02063', 'Tangan menulis catatan di atas buku nota')),
  g('hadirin', landscape('dsc02496', 'Hadirin mengangkat telefon untuk merakam momen')),
  g('momen', landscape('dsc02640', 'Sahabat bergambar bersama selepas sesi')),
  g('hadirin', landscape('dsc02554', 'Hadirin di barisan hadapan menyimak sesi')),
];

type StoryChapter = { label: string; title: string; text: string };

export type DtrContent = {
  localeName: string;
  languageLabel: string;
  recapLabel: string;
  homeLabel: string;
  hero: {
    kicker: string;
    status: string;
    headline: { first: string; second: string };
    subheadline: string;
    facts: { label: string; value: string }[];
    primaryCta: string;
    secondaryCta: string;
    scrollHint: string;
  };
  manifesto: {
    eyebrow: string;
    text: string;
    note: string;
  };
  story: {
    eyebrow: string;
    headline: string;
    chapters: StoryChapter[];
  };
  stage: {
    eyebrow: string;
    headline: string;
    text: string;
    people: { name: string; role: string }[];
  };
  faces: {
    eyebrow: string;
    headline: string;
    text: string;
    hint: string;
  };
  gallery: {
    eyebrow: string;
    headline: string;
    text: string;
    filterLabel: string;
    filters: Record<'all' | DtrGalleryCategory, string>;
    open: string;
    close: string;
    previous: string;
    next: string;
  };
  closing: {
    eyebrow: string;
    headline: string;
    text: string;
    primaryCta: string;
    secondaryCta: string;
  };
  footer: {
    credit: string;
    copyright: string;
  };
};

export const dtrContent: Record<DtrLocale, DtrContent> = {
  ms: {
    localeName: 'Bahasa Melayu',
    languageLabel: 'Pilihan bahasa',
    recapLabel: 'Rekap Acara',
    homeLabel: 'Laman utama Pesan Cinta',
    hero: {
      kicker: 'Pesan Cinta Hanan Attaki',
      status: 'Rekap acara',
      headline: { first: 'Disconnect', second: 'to Reconnect.' },
      subheadline:
        'Disconnect untuk kembali connect. Satu petang di Kuala Lumpur, sebuah ballroom yang penuh, dan satu jemputan untuk berhenti sejenak lalu mendengar semula.',
      facts: [
        { label: 'Tarikh', value: 'Ahad, 6 September 2026' },
        { label: 'Masa', value: '2.00 – 5.00 petang' },
        { label: 'Tempat', value: 'Raja Laut Ballroom, Ideas Hotel KL' },
      ],
      primaryCta: 'Lihat galeri',
      secondaryCta: 'Acara akan datang',
      scrollHint: 'Tatal untuk mengimbas kembali',
    },
    manifesto: {
      eyebrow: 'Tentang petang itu',
      text: 'Kita tidak kekurangan sambungan. Yang sering hilang ialah ruang untuk diam, cukup lama untuk mendengar semula hati sendiri dan orang di sebelah kita. Petang itu, ruang itu dibuka bersama.',
      note: 'Disconnect to Reconnect ialah sesi Sharing Time Malaysia, powered by ZIKRA dan Pesan Cinta.',
    },
    story: {
      eyebrow: 'Alur petang itu',
      headline: 'Dari pintu masuk hingga bingkai terakhir.',
      chapters: [
        {
          label: 'Ketibaan',
          title: 'Pintu dibuka.',
          text: 'Meja pendaftaran mula sibuk. Nama disemak, senyuman bertukar, dan tempat duduk terisi satu demi satu.',
        },
        {
          label: 'Pembukaan',
          title: 'Petang bermula.',
          text: 'Pentas menyala dan dewan mula senyap. Sharing Time Malaysia dibuka dengan satu jemputan mudah: hadir sepenuhnya.',
        },
        {
          label: 'Perkongsian',
          title: 'Dua kerusi, satu perbualan.',
          text: 'Hanan Attaki berkongsi, Imran Zaki memandu perbualan. Cerita, soalan, dan jeda yang memberi ruang untuk berfikir.',
        },
        {
          label: 'Soal jawab',
          title: 'Mikrofon beralih tangan.',
          text: 'Giliran hadirin bersuara. Soalan yang jujur, disambut dengan tenang dari atas pentas.',
        },
        {
          label: 'Sebelum pulang',
          title: 'Belum mahu beredar.',
          text: 'Sesi selesai, tetapi ramai yang masih tinggal. Bergambar, berbual, dan bertukar cerita sebelum melangkah pulang.',
        },
      ],
    },
    stage: {
      eyebrow: 'Di atas pentas',
      headline: 'Perbualan yang memberi ruang.',
      text: 'Satu sesi perkongsian dalam format bual bicara, diikuti soal jawab bersama hadirin.',
      people: [
        { name: 'Hanan Attaki', role: 'Pembicara' },
        { name: 'Imran Zaki', role: 'Moderator' },
      ],
    },
    faces: {
      eyebrow: 'Yang hadir',
      headline: 'Hadir sepenuhnya.',
      text: 'Mendengar, mencatat, sesekali tersenyum. Inilah wajah-wajah petang itu.',
      hint: 'Leret untuk melihat lagi',
    },
    gallery: {
      eyebrow: 'Galeri',
      headline: 'Petang itu, dalam bingkai.',
      text: 'Pilihan foto rasmi dari Disconnect to Reconnect. Ketik mana-mana foto untuk melihat lebih dekat.',
      filterLabel: 'Tapis galeri',
      filters: { all: 'Semua', pentas: 'Pentas', hadirin: 'Hadirin', momen: 'Momen' },
      open: 'Buka foto',
      close: 'Tutup',
      previous: 'Foto sebelumnya',
      next: 'Foto seterusnya',
    },
    closing: {
      eyebrow: 'Terima kasih',
      headline: 'Sampai jumpa di ruang berikutnya.',
      text: 'Terima kasih kepada semua yang hadir, para sukarelawan, dan rakan-rakan yang menjayakan Disconnect to Reconnect.',
      primaryCta: 'Lihat acara akan datang',
      secondaryCta: 'Kenali Pesan Cinta',
    },
    footer: {
      credit: 'Sharing Time Malaysia: Disconnect to Reconnect · Powered by ZIKRA & Pesan Cinta',
      copyright: '© 2026 Pesan Cinta. Hak cipta terpelihara.',
    },
  },
  id: {
    localeName: 'Bahasa Indonesia',
    languageLabel: 'Pilihan bahasa',
    recapLabel: 'Rekap Acara',
    homeLabel: 'Beranda Pesan Cinta',
    hero: {
      kicker: 'Pesan Cinta Hanan Attaki',
      status: 'Rekap acara',
      headline: { first: 'Disconnect', second: 'to Reconnect.' },
      subheadline:
        'Disconnect untuk kembali connect. Satu sore di Kuala Lumpur, sebuah ballroom yang penuh, dan satu ajakan untuk berhenti sejenak lalu mendengar kembali.',
      facts: [
        { label: 'Tanggal', value: 'Minggu, 6 September 2026' },
        { label: 'Waktu', value: '14.00 – 17.00 waktu Malaysia' },
        { label: 'Tempat', value: 'Raja Laut Ballroom, Ideas Hotel KL' },
      ],
      primaryCta: 'Lihat galeri',
      secondaryCta: 'Acara mendatang',
      scrollHint: 'Gulir untuk mengenang kembali',
    },
    manifesto: {
      eyebrow: 'Tentang sore itu',
      text: 'Kita tidak kekurangan koneksi. Yang sering hilang adalah ruang untuk diam, cukup lama untuk kembali mendengar hati sendiri dan orang di sebelah kita. Sore itu, ruang itu dibuka bersama.',
      note: 'Disconnect to Reconnect adalah sesi Sharing Time Malaysia, powered by ZIKRA dan Pesan Cinta.',
    },
    story: {
      eyebrow: 'Alur sore itu',
      headline: 'Dari pintu masuk hingga bingkai terakhir.',
      chapters: [
        {
          label: 'Kedatangan',
          title: 'Pintu dibuka.',
          text: 'Meja registrasi mulai ramai. Nama dicek, senyum bertukar, dan kursi terisi satu per satu.',
        },
        {
          label: 'Pembukaan',
          title: 'Sore dimulai.',
          text: 'Panggung menyala dan ruangan mulai hening. Sharing Time Malaysia dibuka dengan satu ajakan sederhana: hadir sepenuhnya.',
        },
        {
          label: 'Berbagi',
          title: 'Dua kursi, satu percakapan.',
          text: 'Hanan Attaki berbagi, Imran Zaki memandu percakapan. Cerita, pertanyaan, dan jeda yang memberi ruang untuk berpikir.',
        },
        {
          label: 'Tanya jawab',
          title: 'Mikrofon berpindah tangan.',
          text: 'Giliran peserta bersuara. Pertanyaan yang jujur, disambut dengan tenang dari atas panggung.',
        },
        {
          label: 'Sebelum pulang',
          title: 'Belum ingin beranjak.',
          text: 'Sesi selesai, tetapi banyak yang masih bertahan. Berfoto, mengobrol, dan bertukar cerita sebelum melangkah pulang.',
        },
      ],
    },
    stage: {
      eyebrow: 'Di atas panggung',
      headline: 'Percakapan yang memberi ruang.',
      text: 'Satu sesi berbagi dalam format bincang santai, dilanjutkan tanya jawab bersama peserta.',
      people: [
        { name: 'Hanan Attaki', role: 'Pembicara' },
        { name: 'Imran Zaki', role: 'Moderator' },
      ],
    },
    faces: {
      eyebrow: 'Yang hadir',
      headline: 'Hadir sepenuhnya.',
      text: 'Mendengar, mencatat, sesekali tersenyum. Inilah wajah-wajah sore itu.',
      hint: 'Geser untuk melihat lagi',
    },
    gallery: {
      eyebrow: 'Galeri',
      headline: 'Sore itu, dalam bingkai.',
      text: 'Pilihan foto resmi dari Disconnect to Reconnect. Ketuk foto mana pun untuk melihat lebih dekat.',
      filterLabel: 'Filter galeri',
      filters: { all: 'Semua', pentas: 'Panggung', hadirin: 'Peserta', momen: 'Momen' },
      open: 'Buka foto',
      close: 'Tutup',
      previous: 'Foto sebelumnya',
      next: 'Foto berikutnya',
    },
    closing: {
      eyebrow: 'Terima kasih',
      headline: 'Sampai jumpa di ruang berikutnya.',
      text: 'Terima kasih kepada semua yang hadir, para relawan, dan rekan-rekan yang menyukseskan Disconnect to Reconnect.',
      primaryCta: 'Lihat acara mendatang',
      secondaryCta: 'Kenali Pesan Cinta',
    },
    footer: {
      credit: 'Sharing Time Malaysia: Disconnect to Reconnect · Powered by ZIKRA & Pesan Cinta',
      copyright: '© 2026 Pesan Cinta. Hak cipta dilindungi.',
    },
  },
};
