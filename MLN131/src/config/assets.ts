export const IMAGES = {
  hero: {
    back: '/images/bg-back.png',
    mid: '/images/bg-mid.png',
    front: '/images/bg-front.png',
    heroNew: '/images/hero-new.jpg'
  },
  timeline: {
    background: '/images/timeline-bg.jpg'
  },
  concepts: {
    altar: '/images/altar.jpg', // Tín ngưỡng
    jossPaper: '/images/joss-paper.jpg', // Mê tín
    talisman: '/images/talisman.jpg' // Mê tín dị đoan
  },
  storyteller: {
    vietnam: '/images/vietnam-religions.jpg',
    unity: '/images/unity-hands.jpg'
  },
  cards: {
    frontTexture: '/images/card-front-texture.jpg',
    backTexture: '/images/card-back-texture.jpg'
  }
};

const base = import.meta.env.BASE_URL || '/';

export const BOOK_IMAGES = {
  cover: `${base}images/trangbia.jpg`,
  back: `${base}images/trangsau.jpg`,
  paper: `${base}images/tranggiay.jpg`,
  bg: `${base}images/bgbook.png`
};
