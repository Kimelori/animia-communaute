// Suggestion automatique de catégorie à partir du titre (mots-clés, sans service externe).
// Utilisé dans le formulaire d'envoi (présélection) et dans la page de validation (suggestion pour l'admin).
const R = [
  ['Anime & Manga', ['anime', 'manga', 'naruto', 'otaku', 'kawaii', 'waifu', 'shonen', 'chibi']],
  ['Pixel art & Rétro', ['pixel', '8 bit', '8bit', '16 bit', 'retro gaming', 'arcade', 'rétro']],
  ['Gaming', ['jeu', 'gaming', 'gamer', 'manette', 'console', 'minecraft', 'zelda', 'fortnite', 'esport', 'game']],
  ['Cyberpunk & néon', ['cyberpunk', 'neon', 'néon', 'synthwave', 'vaporwave', 'futuriste', 'blade runner']],
  ['Sci-fi & Espace', ['espace', 'space', 'galaxie', 'galaxy', 'planete', 'planète', 'nebuleuse', 'nébuleuse', 'etoile', 'étoile', 'cosmos', 'astronaute', 'vaisseau', 'sci-fi', 'scifi', 'robot', 'lune', 'mars', 'univers', 'terre vue']],
  ['Fantasy & Dragons', ['dragon', 'fantasy', 'magie', 'sorcier', 'elfe', 'licorne', 'fée', 'mage', 'sorciere', 'sorcière']],
  ['Médiéval & Châteaux', ['chateau', 'château', 'medieval', 'médiéval', 'chevalier', 'forteresse', 'royaume', 'citadelle']],
  ['Post-apo & Ruines', ['post-apo', 'apocalypse', 'ruine', 'ruines', 'abandonne', 'abandonné', 'wasteland', 'desert', 'désert', 'nucléaire', 'nucleaire']],
  ['Sombre & Gothique', ['gothique', 'goth', 'sombre', 'dark', 'vampire', 'cimetiere', 'cimetière', 'fantome', 'fantôme', 'macabre', 'cranes', 'crâne', 'tenebres', 'ténèbres']],
  ['Aurores & Ciel', ['aurore', 'aurora', 'ciel', 'nuage', 'coucher de soleil', 'lever de soleil', 'sunset', 'sunrise', 'orage', 'voie lactee', 'voie lactée']],
  ['Mer & Aventure', ['mer', 'ocean', 'océan', 'plage', 'bateau', 'pirate', 'vague', 'ile', 'île', 'voilier', 'sous-marin', 'phare']],
  ['Japon', ['japon', 'japan', 'tokyo', 'kyoto', 'sakura', 'cerisier', 'temple', 'samurai', 'samouraï', 'torii', 'fuji']],
  ['Voitures & Motos', ['voiture', 'moto', 'auto', 'drift', 'supercar', 'f1', 'jdm', 'porsche', 'ferrari', 'bmw', 'mustang', 'racing']],
  ['Cosy & Lo-fi', ['cosy', 'cozy', 'lofi', 'lo-fi', 'chambre', 'cafe', 'café', 'bougie', 'cocon', 'hygge', 'pluie']],
  ['Ville & Nuit', ['ville', 'city', 'nuit', 'rue', 'gratte-ciel', 'skyline', 'pont', 'urbain', 'metropole', 'métropole', 'paris', 'new york', 'londres']],
  ['Animaux', ['chat', 'chien', 'loup', 'renard', 'oiseau', 'cheval', 'lion', 'tigre', 'panda', 'animal', 'papillon', 'hibou', 'ours', 'dauphin', 'baleine']],
  ['Musique', ['musique', 'music', 'guitare', 'piano', 'vinyle', 'casque', 'dj', 'concert', 'rap', 'rock', 'beat']],
  ['Nature & Paysages', ['montagne', 'foret', 'forêt', 'lac', 'riviere', 'rivière', 'cascade', 'paysage', 'fleur', 'arbre', 'nature', 'prairie', 'automne', 'hiver', 'neige', 'campagne']],
  ['Art & Illustrations', ['illustration', 'peinture', 'dessin', 'aquarelle', 'portrait', 'art ']],
  ['Minimaliste & Abstrait', ['minimal', 'abstrait', 'abstract', 'geometrique', 'géométrique', 'noir et blanc', 'degrade', 'dégradé', 'forme']],
];
const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
export function suggerer(titre) {
  const t = ' ' + norm(titre).replace(/[^a-z0-9 ]+/g, ' ') + ' ';
  let best = null, score = 0;
  for (const [cat, mots] of R) {
    let n = 0;
    for (const m of mots) { const k = norm(m).trim(); if (k && (k.length > 3 ? t.includes(k) : t.includes(' ' + k + ' '))) n += k.length; }
    if (n > score) { score = n; best = cat; }
  }
  return best;
}
