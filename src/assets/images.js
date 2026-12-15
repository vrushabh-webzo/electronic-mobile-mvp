// Centralized assets helper so local images or remote URLs can be swapped in one place.
// All local images are served from /images/ (copied from workspace /image).

export const ASSETS = {
  hero: '/images/s25fe.jpg',
  fold: '/images/fold.jpg',
  ultraFlat: '/images/ultra_flat.jpg',
  exchange: '/images/exchange.jpg',
  refurb: '/images/refurb.jpg',
  care: '/images/care.jpg',
  pay: '/images/pay.jpg',
  setup: '/images/setup.jpg',
  store: '/images/store.jpg',

  // Phones
  ip17ProOrange: '/images/ip17pro_orange.jpg',
  ip17ProSilver: '/images/ip17pro_silver.jpg',
  ip17Blue: '/images/ip17_blue.jpg',
  s25UltraBlack: '/images/s25u_black.jpg',
  s25UltraBlue: '/images/s25u_blue.jpg',
  s25Fe: '/images/s25fe.jpg',
  pixel10: '/images/pixel10.jpg',
  pixelGrey: '/images/pixel_grey.jpg',
  pixelWhite: '/images/pixel_white.jpg',
  nothing: '/images/nothing.jpg',

  // Accessories
  cases: '/images/cases.jpg',
  charger: '/images/charger.jpg',
  earbuds: '/images/earbuds.jpg',
  powerbank: '/images/powerbank.jpg',
};

export function getPlaceholderGradient(seed = 0) {
  const palettes = [
    'linear-gradient(135deg, #F7F6F3 0%, #E8E7E4 100%)',
    'linear-gradient(135deg, #EFECE6 0%, #DCD9D0 100%)',
    'linear-gradient(135deg, #EAEBE8 0%, #D4D9D0 100%)',
  ];
  return palettes[seed % palettes.length];
}
