/**
 * ============================================================
 * LIKKITHA PHOTOGRAPH CONFIGURATION
 * ============================================================
 *
 * HOW TO ADD YOUR PHOTOGRAPHS (no code structure changes needed):
 *
 * 1. Drop image files into the matching folder:
 *      /public/images/likkitha/portraits/
 *      /public/images/likkitha/smiles/
 *      /public/images/likkitha/candid/
 *      /public/images/likkitha/favourites/
 *      /public/images/likkitha/featured/
 *
 * 2. Add ONE entry to the `likkithaPhotos` array below:
 *
 *      {
 *        id: 'p-09',                     // unique id (any string)
 *        filename: 'my-photo.jpg',       // file name inside the category folder
 *        caption: 'Optional caption',    // shown on hover / in lightbox
 *        category: 'portraits',          // portraits | smiles | candid | favourites | featured
 *        featured: false,                // true → featured frame candidates
 *        favourite: false,               // true → "My Favourites" collection
 *        displayOrder: 9,                // sort order inside its section
 *        aspect: 'portrait',             // portrait | landscape | square | tall
 *      },
 *
 * 3. You can list up to 100+ photographs. Nothing else needs to change.
 *
 * NOTE: Until real photographs are added, elegant placeholder artwork
 * is displayed automatically for every entry.
 */

export type PhotoCategory = 'portraits' | 'smiles' | 'candid' | 'favourites' | 'featured';
export type PhotoAspect = 'portrait' | 'landscape' | 'square' | 'tall';

export interface LikkithaPhoto {
  /** Unique identifier */
  id: string;
  /** File name inside /public/images/likkitha/<category>/ */
  filename: string;
  /** Optional caption displayed on hover and in the lightbox */
  caption?: string;
  category: PhotoCategory;
  /** Large cinematic treatment */
  featured?: boolean;
  /** Personal favourite selection */
  favourite?: boolean;
  /** Sort order within its section (lower first) */
  displayOrder?: number;
  /** Layout hint for masonry / cinematic cropping */
  aspect?: PhotoAspect;
}

export const PHOTO_CATEGORY_META: Record<
  PhotoCategory,
  { label: string; folder: string; blurb: string }
> = {
  portraits: { label: 'Portraits', folder: 'portraits', blurb: 'The portrait wall' },
  smiles: { label: 'Smiles', folder: 'smiles', blurb: 'One smile, a thousand little reasons' },
  candid: { label: 'Candid', folder: 'candid', blurb: 'Little details, unposed' },
  favourites: { label: 'Favourites', folder: 'favourites', blurb: 'Personally selected' },
  featured: { label: 'Featured', folder: 'featured', blurb: 'Cinematic frames' },
};

/** Base-aware public path for a photograph (works at domain root AND subpaths like GitHub Pages) */
export const photoSrc = (photo: LikkithaPhoto): string =>
  `${import.meta.env.BASE_URL}images/likkitha/${PHOTO_CATEGORY_META[photo.category].folder}/${photo.filename}`;

/** All photographs, ordered */
export const likkithaPhotos: LikkithaPhoto[] = [
  // ---------- PORTRAITS ----------
  {
    id: 'p-01',
    filename: 'portrait-01.jpg',
    caption: 'Soft light, quiet grace.',
    category: 'portraits',
    displayOrder: 1,
    aspect: 'tall',
  },
  {
    id: 'p-02',
    filename: 'portrait-02.jpg',
    caption: 'Simply being herself.',
    category: 'portraits',
    displayOrder: 2,
    aspect: 'tall',
  },

  // ---------- SMILES ----------
  {
    id: 's-01',
    filename: 'smile-01.jpg',
    caption: 'One smile, a thousand little reasons.',
    category: 'smiles',
    favourite: true,
    displayOrder: 1,
    aspect: 'portrait',
  },

  // ---------- CANDID ----------
  {
    id: 'c-01',
    filename: 'candid-01.jpg',
    caption: 'A little goof, caught mid-pose.',
    category: 'candid',
    displayOrder: 1,
    aspect: 'portrait',
  },
  {
    id: 'c-02',
    filename: 'candid-02.jpg',
    caption: 'Mid-glance, completely herself.',
    category: 'candid',
    displayOrder: 2,
    aspect: 'portrait',
  },

  // ---------- FAVOURITES ----------
  {
    id: 'f-01',
    filename: 'favourite-01.jpg',
    caption: 'Too cool for the camera.',
    category: 'favourites',
    favourite: true,
    displayOrder: 1,
    aspect: 'portrait',
  },

  // ---------- FEATURED ----------
  {
    id: 'ft-01',
    filename: 'featured-01.jpg',
    caption: 'Friday light, a flower in your hair.',
    category: 'featured',
    featured: true,
    favourite: true,
    displayOrder: 1,
    aspect: 'portrait',
  },
];

/** Photographs of one category, ordered by displayOrder */
export const getPhotosByCategory = (category: PhotoCategory): LikkithaPhoto[] =>
  likkithaPhotos
    .filter((p) => p.category === category)
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

/** All photographs flagged as featured */
export const featuredPhotos: LikkithaPhoto[] = likkithaPhotos
  .filter((p) => p.featured || p.category === 'featured')
  .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

/** All photographs flagged as favourites */
export const favouritePhotos: LikkithaPhoto[] = likkithaPhotos
  .filter((p) => p.favourite || p.category === 'favourites')
  .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));

/** Ordered list used by slideshows / random moment */
export const slideshowPhotos: LikkithaPhoto[] = [...likkithaPhotos].sort(
  (a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0)
);
