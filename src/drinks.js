// Menu data + locally-generated SVG drink visuals.
// Color lives ONLY here — the rest of the page stays monochrome.

let artSeq = 0;

const CUP = (accent, opts = {}) => {
  const { pearls = false, foam = false, lid = false } = opts;
  const uid = `cup${++artSeq}`;
  const gradId = `g-${uid}`;
  const clipId = `c-${uid}`;

  const pearlsSvg = pearls
    ? `
      <g clip-path="url(#${clipId})">
        ${pearls
          .map(
            (p) =>
              `<circle cx="${p.x}" cy="${p.y}" r="${p.r}" fill="#141210" opacity="0.92"/>`
          )
          .join('')}
      </g>`
    : '';

  const foamSvg = foam
    ? `<rect x="34" y="52" width="52" height="14" rx="7" fill="#ffffff" opacity="0.85"/>`
    : '';

  return `
  <svg viewBox="0 0 120 140" role="img" aria-hidden="true" class="drink-art" focusable="false">
    <defs>
      <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${accent}" stop-opacity="0.95"/>
        <stop offset="1" stop-color="${accent}"/>
      </linearGradient>
      <clipPath id="${clipId}">
        <path d="M36 46 h48 l-6 78 a10 10 0 0 1 -10 9 h-16 a10 10 0 0 1 -10 -9 z"/>
      </clipPath>
    </defs>

    ${
      lid
        ? `<rect x="30" y="34" width="60" height="12" rx="6" fill="#141210"/>`
        : ''
    }
    <rect x="54" y="8" width="6" height="46" rx="3" fill="${accent}"
      transform="rotate(8 57 31)"/>

    <!-- liquid -->
    <g clip-path="url(#${clipId})">
      <rect x="30" y="50" width="60" height="90" fill="url(#${gradId})"/>
      ${foamSvg}
      ${pearlsSvg}
    </g>

    <!-- glass outline -->
    <path d="M36 46 h48 l-6 78 a10 10 0 0 1 -10 9 h-16 a10 10 0 0 1 -10 -9 z"
      fill="none" stroke="#141210" stroke-width="3" stroke-linejoin="round"/>
    <path d="M30 46 h60" stroke="#141210" stroke-width="3" stroke-linecap="round"/>
    <path d="M44 62 l-2 44" stroke="#ffffff" stroke-width="3"
      stroke-linecap="round" opacity="0.5"/>
  </svg>`;
};

const pearlField = [
  { x: 44, y: 118, r: 5 },
  { x: 58, y: 124, r: 5 },
  { x: 72, y: 118, r: 5 },
  { x: 50, y: 106, r: 5 },
  { x: 66, y: 106, r: 5 },
  { x: 58, y: 112, r: 5 },
];

export const MENU = [
  {
    id: 'matcha-ceremony',
    name: 'Ceremonial Matcha',
    category: 'matcha',
    price: 6.5,
    accent: '#3fa34d',
    description:
      'Stone-ground first-harvest matcha whisked to a fine foam. Earthy, clean, no bitterness.',
    art: CUP('#3fa34d', { foam: true, lid: true }),
  },
  {
    id: 'matcha-latte',
    name: 'Matcha Cloud Latte',
    category: 'matcha',
    price: 7.0,
    accent: '#7bc86c',
    description:
      'Matcha over cold milk with a velvet cap of oat foam. Served iced, lightly sweetened.',
    art: CUP('#7bc86c', { foam: true }),
  },
  {
    id: 'matcha-refresher',
    name: 'Yuzu Matcha Refresher',
    category: 'matcha',
    price: 6.75,
    accent: '#a3d65c',
    description:
      'Matcha shaken with yuzu and sparkling water. Bright, tart, and green over ice.',
    art: CUP('#a3d65c'),
  },
  {
    id: 'boba-classic',
    name: 'Brown Sugar Boba',
    category: 'boba',
    price: 7.25,
    accent: '#c08552',
    description:
      'Hand-roll milk tea with warm brown-sugar pearls. Caramel edges, chewy center.',
    art: CUP('#c08552', { pearls: pearlField }),
  },
  {
    id: 'boba-taro',
    name: 'Taro Cream Boba',
    category: 'boba',
    price: 7.5,
    accent: '#8e6bbf',
    description:
      'Real purple taro blended with fresh milk and tapioca. Nutty, floral, filling.',
    art: CUP('#8e6bbf', { pearls: pearlField }),
  },
  {
    id: 'boba-strawberry',
    name: 'Strawberry Boba Pop',
    category: 'boba',
    price: 7.5,
    accent: '#e05780',
    description:
      'Fresh strawberry and milk over ice with black-tapioca pearls. Tart and playful.',
    art: CUP('#e05780', { pearls: pearlField }),
  },
  {
    id: 'tea-oolong',
    name: 'Roasted Dan Cong Oolong',
    category: 'tea',
    price: 5.5,
    accent: '#d99e31',
    description:
      'Single-origin Phoenix oolong, charcoal-roasted. Honeyed orchid notes, warm gold.',
    art: CUP('#d99e31', { foam: true, lid: true }),
  },
  {
    id: 'tea-jasmine',
    name: 'Jasmine Silver Needle',
    category: 'tea',
    price: 5.0,
    accent: '#e8d59a',
    description:
      'White tea layered with fresh jasmine. Pale, fragrant, and quiet.',
    art: CUP('#e8d59a', { lid: true }),
  },
  {
    id: 'tea-hibiscus',
    name: 'Hibiscus Cold Brew',
    category: 'tea',
    price: 5.75,
    accent: '#d64567',
    description:
      'Cold-steeped hibiscus and roseberry. Deep crimson, naturally tart, caffeine-free.',
    art: CUP('#d64567'),
  },
];

export const formatPrice = (n) => `$${n.toFixed(2)}`;