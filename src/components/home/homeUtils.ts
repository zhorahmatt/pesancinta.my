import type { HomePageContent, HomeSectionKey } from '../../content/pesanCintaHome';

export function getNavigationLabel(content: HomePageContent, section: HomeSectionKey) {
  const labels: Record<HomeSectionKey, string> = {
    tentang: content.navigation.about,
    tim: content.navigation.team,
    misi: content.navigation.missions,
    kegiatan: content.navigation.activities,
  };

  return labels[section];
}

// Responsive variants exist for the images this page owns. Each entry is
// [small width, large width, intrinsic ratio (width / height)].
const imageSets: readonly [prefix: string, small: number, large: number, ratio: number][] = [
  ['/home/mimi', 480, 900, 9 / 16],
  ['/home/zai', 480, 900, 9 / 16],
  ['/home/g', 480, 864, 4 / 5],
  ['/disconnect-to-reconnect/', 800, 1600, 3 / 2],
  ['/tuhan-kenapa-saya/', 800, 1600, 3 / 2],
];

/** Builds src/srcSet for images that ship as `-sm.webp` / `-lg.webp` pairs. */
export function getHomeImageSources(src: string) {
  const set = src.endsWith('-lg.webp') ? imageSets.find(([prefix]) => src.startsWith(prefix)) : undefined;
  if (!set) return { src };

  const [, small, large, ratio] = set;
  return {
    src,
    srcSet: `${src.replace(/-lg\.webp$/, '-sm.webp')} ${small}w, ${src} ${large}w`,
    width: large,
    height: Math.round(large / ratio),
  };
}
