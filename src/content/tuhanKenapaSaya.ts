// Content for the "Tuhan, Kenapa Saya?" event recap page.
//
// Event facts (title, date, time, venue, speaker) are taken from the event's
// own stage screen. Photos are the official event photography, resized from
// the organiser's Google Drive folder into /public/tuhan-kenapa-saya (file
// names keep the original TKS numbers, zero-padded).

export type TksLocale = 'ms' | 'id';

export const tksLocales: readonly TksLocale[] = ['ms', 'id'];
export const tksDefaultLocale: TksLocale = 'ms';

export type TksGalleryCategory = 'pentas' | 'hadirin' | 'suasana';

export type TksPhoto = { id: string; alt: string };
export type TksGalleryPhoto = TksPhoto & { category: TksGalleryCategory };

const photoBase = '/tuhan-kenapa-saya';

// Every photo in this set is a 3:2 landscape frame.
export function getTksPhotoSources(photo: TksPhoto) {
  return {
    src: `${photoBase}/${photo.id}-lg.webp`,
    srcSet: `${photoBase}/${photo.id}-sm.webp 800w, ${photoBase}/${photo.id}-lg.webp 1600w`,
    width: 1600,
    height: 1067,
  };
}

const photo = (id: string, alt: string): TksPhoto => ({ id, alt });
const shot = (id: string, category: TksGalleryCategory, alt: string): TksGalleryPhoto => ({ id, category, alt });

export const tksPhotos = {
  hero: photo('tks-153', 'Dewan gelap dengan pancaran lampu pentas dan skrin besar bertajuk Tuhan, Kenapa Saya?'),
  questions: photo('tks-154', 'Pancaran lampu menembusi dewan yang gelap menuju skrin di pentas'),
  stageMain: photo('tks-029', 'Sesi di pentas disinari pancaran lampu biru'),
  stageSide: [
    photo('tks-025', 'Dua kerusi di pentas ketika penceramah menjawab sambil mengangkat tangan'),
    photo('tks-133', 'Moderator dan penceramah duduk di pentas di bawah skrin biru'),
  ],
  floor: [
    photo('tks-015', 'Seorang hadirin berdiri bertanya dengan mikrofon di tengah hadirin'),
    photo('tks-018', 'Seorang hadirin berkopiah putih bertanya di tengah dewan'),
    photo('tks-201', 'Mikrofon dihulurkan kepada hadirin di barisan hadapan'),
  ],
  closing: photo('tks-005', 'Foto bersama seluruh pasukan dan sukarelawan selepas majlis'),
} as const;

export const tksChapterPhotos: readonly TksPhoto[] = [
  photo('tks-230', 'Karpet merah membelah barisan kerusi menuju pentas'),
  photo('tks-009', 'Dewan yang penuh dilihat dari pentas, di bawah siling berlampu'),
  photo('tks-016', 'Skrin pentas memaparkan tajuk Tuhan, Kenapa Saya? ketika sesi berlangsung'),
  photo('tks-013', 'Seorang hadirin berdiri mengajukan soalan dengan mikrofon'),
  photo('tks-198', 'Tiga hadirin berswafoto di dalam dewan'),
];

// The first photo is the large tile of the mosaic.
export const tksCrewPhotos: readonly TksPhoto[] = [
  photo('tks-037', 'Sukarelawan bertudung merah bergambar di atas karpet merah'),
  photo('tks-121', 'Krew audio di meja kawalan dan papan kekunci'),
  photo('tks-040', 'Krew produksi memakai fon kepala di belakang pentas'),
  photo('tks-036', 'Empat krew berbaju hitam berdiri di karpet merah'),
  photo('tks-226', 'Kaunter pendaftaran dikelilingi sukarelawan dan hadirin'),
  photo('tks-042', 'Krew berehat sambil tersenyum di tepi dewan'),
];

export const tksGalleryPhotos: readonly TksGalleryPhoto[] = [
  shot('tks-107', 'pentas', 'Hadirin menatap skrin bertajuk Tuhan, Kenapa Saya?'),
  shot('tks-096', 'hadirin', 'Lautan hadirin memenuhi dewan'),
  shot('tks-032', 'suasana', 'Karpet merah di tengah dewan yang mula dipenuhi'),
  shot('tks-011', 'pentas', 'Perbualan di pentas dengan wajah penceramah di skrin besar'),
  shot('tks-099', 'hadirin', 'Hadirin tersenyum mendengar'),
  shot('tks-204', 'suasana', 'Seorang hadirin melangkah di atas karpet merah'),
  shot('tks-014', 'pentas', 'Moderator dan penceramah berbual di pentas'),
  shot('tks-008', 'hadirin', 'Seluruh dewan dilihat dari pentas'),
  shot('tks-213', 'suasana', 'Meja kecil dengan bunga, air dan kuih untuk tetamu'),
  shot('tks-138', 'pentas', 'Pentas dan skrin dilihat dari belakang dewan yang gelap'),
  shot('tks-106', 'hadirin', 'Hadirin menumpukan perhatian ke pentas'),
  shot('tks-222', 'suasana', 'Hadirin beratur di pintu masuk dewan'),
  shot('tks-024', 'pentas', 'Pentas dilihat dari celah hadirin'),
  shot('tks-022', 'hadirin', 'Hadirin dalam cahaya biru yang malap'),
  shot('tks-229', 'suasana', 'Hadirin tiba dan bergambar di karpet merah'),
  shot('tks-035', 'pentas', 'Seorang penceramah wanita berkongsi di atas pentas'),
  shot('tks-012', 'hadirin', 'Barisan hadapan hadirin di meja kecil'),
  shot('tks-119', 'suasana', 'Sukarelawan merakam detik di pentas dengan telefon'),
  shot('tks-031', 'pentas', 'Pentas dari sisi dengan skrin biru di belakang'),
  shot('tks-109', 'hadirin', 'Hadirin duduk khusyuk di barisan tepi'),
  shot('tks-214', 'suasana', 'Bunting Pesan Cinta di tepi dewan'),
  shot('tks-056', 'pentas', 'Pengacara menyapa hadirin dengan mikrofon'),
  shot('tks-126', 'hadirin', 'Barisan hadapan dengan jambangan bunga di meja'),
  shot('tks-197', 'suasana', 'Kesibukan di kaunter pendaftaran'),
  shot('tks-033', 'pentas', 'Dua kerusi dan meja kecil di atas pentas ketika sesi'),
  shot('tks-139', 'hadirin', 'Hadirin mendengar dalam cahaya biru'),
  shot('tks-174', 'suasana', 'Penceramah duduk tenang di ruang menunggu'),
  shot('tks-161', 'pentas', 'Sesi di pentas dari sudut rendah'),
  shot('tks-164', 'hadirin', 'Hadirin tersenyum di barisan kerusi'),
  shot('tks-233', 'suasana', 'Empat sukarelawan bergambar bersama'),
  shot('tks-020', 'hadirin', 'Hadirin barisan hadapan mendengar dengan tekun'),
  shot('tks-206', 'hadirin', 'Sepasang hadirin tersenyum ke arah kamera'),
];

type Fact = { label: string; value: string };
type Chapter = { label: string; title: string; text: string };

export type TksContent = {
  localeName: string;
  languageLabel: string;
  skipLabel: string;
  homeLabel: string;
  hero: {
    kicker: string;
    status: string;
    /** The title is set in two lines; the question mark is drawn separately. */
    titleLines: readonly [string, string];
    subheadline: string;
    facts: readonly Fact[];
    primaryCta: string;
    secondaryCta: string;
  };
  questions: {
    eyebrow: string;
    lines: readonly string[];
    answer: string;
    note: string;
  };
  night: {
    eyebrow: string;
    headline: string;
    text: string;
    chapters: readonly Chapter[];
  };
  stage: {
    eyebrow: string;
    headline: string;
    text: string;
    facts: readonly Fact[];
  };
  floor: {
    eyebrow: string;
    headline: string;
    text: string;
  };
  crew: {
    eyebrow: string;
    headline: string;
    text: string;
  };
  gallery: {
    eyebrow: string;
    headline: string;
    text: string;
    filterLabel: string;
    filters: Record<'all' | TksGalleryCategory, string>;
    open: string;
    previous: string;
    next: string;
    close: string;
  };
  closing: {
    eyebrow: string;
    headline: string;
    text: string;
    primaryCta: string;
    secondaryCta: string;
    homeCta: string;
  };
  footer: {
    credit: string;
    copyright: string;
  };
};

export const tksContent: Record<TksLocale, TksContent> = {
  ms: {
    localeName: 'Bahasa Melayu',
    languageLabel: 'Pilihan bahasa',
    skipLabel: 'Terus ke rekap',
    homeLabel: 'Laman utama Pesan Cinta',
    hero: {
      kicker: 'Pesan Cinta Hanan Attaki',
      status: 'Rekap acara',
      titleLines: ['Tuhan,', 'Kenapa Saya'],
      subheadline: 'Satu malam di Kota Kinabalu untuk soalan yang paling jarang kita ucapkan dengan lantang.',
      facts: [
        { label: 'Tarikh', value: 'Sabtu, 28 November 2026' },
        { label: 'Masa', value: '7.30 – 10.00 malam' },
        { label: 'Tempat', value: 'SICC, Kota Kinabalu' },
      ],
      primaryCta: 'Lihat galeri',
      secondaryCta: 'Baca ceritanya',
    },
    questions: {
      eyebrow: 'Soalan yang dibawa',
      lines: ['Kenapa saya yang diuji?', 'Kenapa sekarang?', 'Kenapa doa saya belum dijawab?'],
      answer: 'Malam itu, satu dewan datang membawa soalan yang sama.',
      note: 'Dan tiada seorang pun yang bertanya sendirian.',
    },
    night: {
      eyebrow: 'Malam itu',
      headline: 'Lima babak, satu malam.',
      text: 'Dari karpet merah di pintu dewan hingga swafoto terakhir, beginilah malam itu berjalan.',
      chapters: [
        {
          label: 'Ketibaan',
          title: 'Karpet merah, langkah yang perlahan.',
          text: 'Barisan terbentuk di pintu dewan. Sukarelawan menyambut di kaunter, dan setiap orang melangkah masuk membawa ceritanya sendiri.',
        },
        {
          label: 'Dewan',
          title: 'Kerusi demi kerusi terisi.',
          text: 'Lampu dimalapkan dan siling dewan bertukar seperti langit malam. Dari pentas, yang kelihatan hanyalah lautan wajah yang menunggu.',
        },
        {
          label: 'Pentas',
          title: 'Soalan itu terpampang besar.',
          text: '“Tuhan, Kenapa Saya?” memenuhi skrin. Di bawahnya, dua kerusi dan satu perbualan bersama Hanan Attaki.',
        },
        {
          label: 'Soal jawab',
          title: 'Mikrofon berpindah ke lantai dewan.',
          text: 'Seorang demi seorang berdiri. Soalan yang selama ini disimpan akhirnya diucapkan, dan seluruh dewan ikut mendengar.',
        },
        {
          label: 'Selepas',
          title: 'Lampu dinyalakan semula.',
          text: 'Majlis ditutup dengan swafoto, salam dan perbualan kecil sebelum semua melangkah pulang.',
        },
      ],
    },
    stage: {
      eyebrow: 'Di pentas',
      headline: 'Dua kerusi, satu soalan besar.',
      text: 'Format malam itu ringkas: perbualan di pentas bersama Hanan Attaki, dipandu seorang moderator, kemudian sesi soal jawab bersama hadirin.',
      facts: [
        { label: 'Bersama', value: 'Hanan Attaki' },
        { label: 'Format', value: 'Bual bicara dan soal jawab' },
        { label: 'Dewan', value: 'Sabah International Convention Centre' },
      ],
    },
    floor: {
      eyebrow: 'Soalan dari lantai',
      headline: 'Apabila hadirin pula yang bertanya.',
      text: 'Mikrofon dihulurkan dari satu barisan ke barisan lain. Setiap soalan terasa seperti milik semua orang di dalam dewan.',
    },
    crew: {
      eyebrow: 'Di sebalik tabir',
      headline: 'Malam ini berjalan kerana mereka.',
      text: 'Dari kaunter pendaftaran hingga meja audio, pasukan dan sukarelawan bekerja sejak sebelum pintu dibuka.',
    },
    gallery: {
      eyebrow: 'Galeri',
      headline: 'Malam itu, dalam gambar.',
      text: 'Tekan mana-mana gambar untuk melihatnya lebih besar.',
      filterLabel: 'Tapis galeri',
      filters: { all: 'Semua', pentas: 'Pentas', hadirin: 'Hadirin', suasana: 'Suasana' },
      open: 'Buka gambar',
      previous: 'Gambar sebelumnya',
      next: 'Gambar seterusnya',
      close: 'Tutup',
    },
    closing: {
      eyebrow: 'Penutup',
      headline: 'Soalannya sama. Hati yang pulang, lain.',
      text: 'Terima kasih kepada semua yang hadir, serta pasukan dan sukarelawan di Kota Kinabalu. Jumpa lagi di majlis seterusnya.',
      primaryCta: 'Lihat acara akan datang',
      secondaryCta: 'Rekap Disconnect to Reconnect',
      homeCta: 'Laman utama',
    },
    footer: {
      credit: 'Tuhan, Kenapa Saya? · 28 November 2026 · SICC, Kota Kinabalu · Powered by Pesan Cinta',
      copyright: '© 2026 Pesan Cinta. Hak cipta terpelihara.',
    },
  },
  id: {
    localeName: 'Bahasa Indonesia',
    languageLabel: 'Pilihan bahasa',
    skipLabel: 'Langsung ke rekap',
    homeLabel: 'Beranda Pesan Cinta',
    hero: {
      kicker: 'Pesan Cinta Hanan Attaki',
      status: 'Rekap acara',
      titleLines: ['Tuhan,', 'Kenapa Saya'],
      subheadline: 'Satu malam di Kota Kinabalu untuk pertanyaan yang paling jarang kita ucapkan dengan lantang.',
      facts: [
        { label: 'Tanggal', value: 'Sabtu, 28 November 2026' },
        { label: 'Waktu', value: '19.30 – 22.00 (waktu Sabah)' },
        { label: 'Tempat', value: 'SICC, Kota Kinabalu' },
      ],
      primaryCta: 'Lihat galeri',
      secondaryCta: 'Baca ceritanya',
    },
    questions: {
      eyebrow: 'Pertanyaan yang dibawa',
      lines: ['Kenapa saya yang diuji?', 'Kenapa sekarang?', 'Kenapa doa saya belum dijawab?'],
      answer: 'Malam itu, satu aula datang membawa pertanyaan yang sama.',
      note: 'Dan tidak ada seorang pun yang bertanya sendirian.',
    },
    night: {
      eyebrow: 'Malam itu',
      headline: 'Lima babak, satu malam.',
      text: 'Dari karpet merah di pintu aula sampai swafoto terakhir, beginilah malam itu berjalan.',
      chapters: [
        {
          label: 'Kedatangan',
          title: 'Karpet merah, langkah yang pelan.',
          text: 'Antrean terbentuk di pintu aula. Relawan menyambut di meja registrasi, dan setiap orang melangkah masuk membawa ceritanya sendiri.',
        },
        {
          label: 'Aula',
          title: 'Kursi demi kursi terisi.',
          text: 'Lampu diredupkan dan langit-langit aula berubah seperti langit malam. Dari panggung, yang terlihat hanyalah lautan wajah yang menunggu.',
        },
        {
          label: 'Panggung',
          title: 'Pertanyaan itu terpampang besar.',
          text: '“Tuhan, Kenapa Saya?” memenuhi layar. Di bawahnya, dua kursi dan satu obrolan bersama Hanan Attaki.',
        },
        {
          label: 'Tanya jawab',
          title: 'Mikrofon berpindah ke peserta.',
          text: 'Satu per satu berdiri. Pertanyaan yang selama ini disimpan akhirnya diucapkan, dan seluruh aula ikut mendengar.',
        },
        {
          label: 'Sesudahnya',
          title: 'Lampu dinyalakan kembali.',
          text: 'Acara ditutup dengan swafoto, salam, dan obrolan kecil sebelum semua melangkah pulang.',
        },
      ],
    },
    stage: {
      eyebrow: 'Di panggung',
      headline: 'Dua kursi, satu pertanyaan besar.',
      text: 'Format malam itu sederhana: obrolan di panggung bersama Hanan Attaki, dipandu seorang moderator, lalu sesi tanya jawab bersama peserta.',
      facts: [
        { label: 'Bersama', value: 'Hanan Attaki' },
        { label: 'Format', value: 'Bincang-bincang dan tanya jawab' },
        { label: 'Tempat', value: 'Sabah International Convention Centre' },
      ],
    },
    floor: {
      eyebrow: 'Pertanyaan dari peserta',
      headline: 'Ketika giliran peserta yang bertanya.',
      text: 'Mikrofon berpindah dari satu barisan ke barisan lain. Setiap pertanyaan terasa seperti milik semua orang di dalam aula.',
    },
    crew: {
      eyebrow: 'Di balik layar',
      headline: 'Malam ini berjalan karena mereka.',
      text: 'Dari meja registrasi sampai meja audio, tim dan relawan bekerja sejak sebelum pintu dibuka.',
    },
    gallery: {
      eyebrow: 'Galeri',
      headline: 'Malam itu, dalam foto.',
      text: 'Ketuk foto mana pun untuk melihatnya lebih besar.',
      filterLabel: 'Saring galeri',
      filters: { all: 'Semua', pentas: 'Panggung', hadirin: 'Peserta', suasana: 'Suasana' },
      open: 'Buka foto',
      previous: 'Foto sebelumnya',
      next: 'Foto berikutnya',
      close: 'Tutup',
    },
    closing: {
      eyebrow: 'Penutup',
      headline: 'Pertanyaannya sama. Hati yang pulang, berbeda.',
      text: 'Terima kasih untuk semua yang hadir, juga tim dan relawan di Kota Kinabalu. Sampai jumpa di acara berikutnya.',
      primaryCta: 'Lihat acara mendatang',
      secondaryCta: 'Rekap Disconnect to Reconnect',
      homeCta: 'Beranda',
    },
    footer: {
      credit: 'Tuhan, Kenapa Saya? · 28 November 2026 · SICC, Kota Kinabalu · Powered by Pesan Cinta',
      copyright: '© 2026 Pesan Cinta. Hak cipta dilindungi.',
    },
  },
};
