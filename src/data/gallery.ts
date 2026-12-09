export interface GalleryItem {
  image: string;
  title: string;
  category: 'Cosplay' | 'Art' | 'Events' | 'Gaming';
  credit?: string;
  instagram?: string;
  large: string;
}

const images = import.meta.glob<string>(
  '../../images/gallery/{art,cosplay,events,gaming}/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
);

const titleOverrides: Record<string, string> = {
  'gojo-fan-art.png': 'Gojo Fan Art',
  'phainon-fan-art.jpg': 'Phainon Fan Art',
  'mha-fan-art.jpg': 'My Hero Academia Fan Art',
  'oac-cosplayers-01.jpg': 'OAC Cosplayers',
};

function formatTitle(filename: string, category: GalleryItem['category']): string {
  if (titleOverrides[filename]) return titleOverrides[filename];

  const stem = filename.replace(/\.[^.]+$/, '');
  if (/^(cosplay|artwork|event|gaming)-\d+$/i.test(stem)) {
    if (category === 'Cosplay') return 'Community Cosplay';
    if (category === 'Art') return 'Community Artwork';
    if (category === 'Gaming') return 'Otaku Arena Gaming';
    return 'OAC Community Event';
  }

  return stem
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function inferCategory(path: string): GalleryItem['category'] {
  if (path.includes('/gallery/art/')) return 'Art';
  if (path.includes('/gallery/cosplay/')) return 'Cosplay';
  if (path.includes('/gallery/gaming/')) return 'Gaming';
  return 'Events';
}

function inferCredit(path: string): { credit?: string; instagram?: string } {
  const match = path.match(/\/@([^/]+)\//);
  if (!match) return {};
  const handle = match[1];
  return {
    credit: handle,
    instagram: `https://instagram.com/${encodeURIComponent(handle)}`,
  };
}

export const galleryItems: GalleryItem[] = Object.entries(images)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, image]) => {
    const filename = path.split('/').pop() ?? '';
    const category = inferCategory(path);
    const { credit, instagram } = inferCredit(path);
    return {
      image,
      large: image,
      category,
      title: formatTitle(filename, category),
      credit,
      instagram,
    };
  });
