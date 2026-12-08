export const CATS = ['Anime & Manga', 'Gaming', 'Pixel art & Rétro', 'Cyberpunk & néon', 'Sci-fi & Espace', 'Fantasy & Dragons', 'Médiéval & Châteaux', 'Post-apo & Ruines', 'Sombre & Gothique', 'Nature & Paysages', 'Aurores & Ciel', 'Mer & Aventure', 'Ville & Nuit', 'Japon', 'Voitures & Motos', 'Cosy & Lo-fi', 'Minimaliste & Abstrait', 'Art & Illustrations', 'Animaux', 'Musique', 'Autre'];
export const MODES = [[4, 'Lumière vivante (conseillé)'], [0, 'Étoiles qui scintillent'], [1, 'Eau qui ondule'], [2, 'Aurore'], [3, 'Chaleur / lave']];

// Univers : regroupent les catégories pour une navigation claire.
export const GROUPES = [
  { nom: 'Anime & Gaming', ic: '🎮', desc: 'Anime, manga, jeux vidéo et pixel art.', cats: ['Anime & Manga', 'Gaming', 'Pixel art & Rétro'] },
  { nom: 'Futur & Sci-fi', ic: '🚀', desc: 'Villes néon, vaisseaux, planètes et ciels étoilés.', cats: ['Cyberpunk & néon', 'Sci-fi & Espace'] },
  { nom: 'Fantasy & Ténèbres', ic: '🏰', desc: 'Dragons, châteaux, ambiances gothiques et ruines.', cats: ['Fantasy & Dragons', 'Médiéval & Châteaux', 'Sombre & Gothique', 'Post-apo & Ruines'] },
  { nom: 'Nature & Voyage', ic: '🌿', desc: 'Paysages, aurores, océans et animaux.', cats: ['Nature & Paysages', 'Aurores & Ciel', 'Mer & Aventure', 'Animaux'] },
  { nom: 'Villes & Ambiances', ic: '🌆', desc: 'Rues de nuit, Japon, voitures et ambiances cosy.', cats: ['Ville & Nuit', 'Japon', 'Voitures & Motos', 'Cosy & Lo-fi'] },
  { nom: 'Art & Musique', ic: '🎨', desc: 'Illustrations, abstrait, musique et créations libres.', cats: ['Art & Illustrations', 'Minimaliste & Abstrait', 'Musique', 'Autre'] },
];
export const ICONES = { 'Anime & Manga': '🌸', Gaming: '🎮', 'Pixel art & Rétro': '🕹️', 'Cyberpunk & néon': '🌃', 'Sci-fi & Espace': '🪐', 'Fantasy & Dragons': '🐉', 'Médiéval & Châteaux': '🏰', 'Post-apo & Ruines': '☢️', 'Sombre & Gothique': '🦇', 'Nature & Paysages': '🌿', 'Aurores & Ciel': '🌌', 'Mer & Aventure': '🌊', 'Ville & Nuit': '🏙️', Japon: '🏯', 'Voitures & Motos': '🏎️', 'Cosy & Lo-fi': '🛋️', 'Minimaliste & Abstrait': '◼️', 'Art & Illustrations': '🎨', Animaux: '🦊', Musique: '🎵', Autre: '✨' };
export const slug = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const parSlug = (s) => CATS.find((c) => slug(c) === s);
export const groupeDe = (cat) => GROUPES.find((g) => g.cats.includes(cat));
