// ------------------------------------------------------------------
// kurationart: everything you will want to change is in this file.
// ------------------------------------------------------------------

const SHOP = {
  name: 'kurationart',
  whatsapp: '',      // country code + number, digits only, e.g. '919876543210'
  instagram: '',     // username only, without @
  artist: '',        // your name, e.g. 'Asha'
  city: '',          // e.g. 'Jaipur'
  sampleArt: true    // change to false once your own photos are in
};

// One line for each piece.
//   photo : a picture file. Put your photos in the "art" folder.
//   kind  : 'canvas', 'board' or 'bookmark'
//   price : number in rupees, or null to show "Ask for the price"
//   cm    : [width, height] in cm, or null to show "Ask for the size"
//   round : true for round boards
//   sold  : true once it is sold
const PIECES = [
  { name: 'Garden house',    kind: 'canvas',   photo: 'art/garden-house.svg',    price: null, cm: null },
  { name: 'Evening hills',   kind: 'canvas',   photo: 'art/evening-hills.svg',   price: null, cm: null },
  { name: 'Boats at dawn',   kind: 'canvas',   photo: 'art/boats-at-dawn.svg',   price: null, cm: null },
  { name: 'Moonlit trees',   kind: 'canvas',   photo: 'art/moonlit-trees.svg',   price: null, cm: null },
  { name: 'Marigold field',  kind: 'canvas',   photo: 'art/marigold-field.svg',  price: null, cm: null },
  { name: 'Monsoon sea',     kind: 'canvas',   photo: 'art/monsoon-sea.svg',     price: null, cm: null },
  { name: 'White lotus',     kind: 'canvas',   photo: 'art/white-lotus.svg',     price: null, cm: null, wide: 18 },
  { name: 'Lavender rows',   kind: 'canvas',   photo: 'art/lavender-rows.svg',   price: null, cm: null },
  { name: 'Snowy peaks',     kind: 'canvas',   photo: 'art/snowy-peaks.svg',     price: null, cm: null },

  { name: 'Night mandala',   kind: 'board',    photo: 'art/night-mandala.svg',   price: null, cm: null, round: true },
  { name: 'Coral mandala',   kind: 'board',    photo: 'art/coral-mandala.svg',   price: null, cm: null, round: true },
  { name: 'Lagoon mandala',  kind: 'board',    photo: 'art/lagoon-mandala.svg',  price: null, cm: null, round: true },
  { name: 'Rose wreath',     kind: 'board',    photo: 'art/rose-wreath.svg',     price: null, cm: null, round: true },
  { name: 'Garden moon',     kind: 'board',    photo: 'art/garden-moon.svg',     price: null, cm: null, round: true },
  { name: 'Two birds',       kind: 'board',    photo: 'art/two-birds.svg',       price: null, cm: null, round: true },
  { name: 'Tea in bloom',    kind: 'board',    photo: 'art/tea-in-bloom.svg',    price: null, cm: null },
  { name: 'Name board',      kind: 'board',    photo: 'art/name-board.svg',      price: null, cm: null },

  { name: 'Climbing leaves', kind: 'bookmark', photo: 'art/climbing-leaves.svg', price: null, cm: null },
  { name: 'Sunflower',       kind: 'bookmark', photo: 'art/sunflower.svg',       price: null, cm: null },
  { name: 'Night hills',     kind: 'bookmark', photo: 'art/night-hills.svg',     price: null, cm: null },
  { name: 'Rosebuds',        kind: 'bookmark', photo: 'art/rosebuds.svg',        price: null, cm: null },
  { name: 'Blue dots',       kind: 'bookmark', photo: 'art/blue-dots.svg',       price: null, cm: null },
  { name: 'Sailboat',        kind: 'bookmark', photo: 'art/sailboat.svg',        price: null, cm: null },
  { name: 'Fern',            kind: 'bookmark', photo: 'art/fern.svg',            price: null, cm: null }
];

// Pieces you are still painting.
const IN_PROGRESS = [
  { name: 'River temple',  type: 'Canvas',    photo: 'art/progress-temple.svg' },
  { name: 'Blue mandala',  type: 'MDF board', photo: 'art/progress-mandala.svg' },
  { name: 'Garden set',    type: 'Bookmarks', photo: 'art/progress-three.svg' }
];
