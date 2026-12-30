const PORTRAITS = Object.freeze({
  meowl: new URL('../icons/coaches/MeowlChess-coach-meowl.svg', import.meta.url).href,
  baby: new URL('../icons/coaches/MeowlChess-coach-baby.svg', import.meta.url).href,
  owl: new URL('../icons/coaches/MeowlChess-coach-owl.svg', import.meta.url).href,
  paws: new URL('../icons/coaches/MeowlChess-coach-paws.svg', import.meta.url).href,
  mellow: new URL('../icons/coaches/MeowlChess-coach-mellow.svg', import.meta.url).href,
  scout: new URL('../icons/coaches/MeowlChess-coach-scout.svg', import.meta.url).href,
  meimei: new URL('../icons/coaches/MeowlChess-coach-meimei.svg', import.meta.url).href,
  ayebruh: new URL('../icons/coaches/MeowlChess-coach-ayebruh.svg', import.meta.url).href,
  evil: new URL('../icons/coaches/MeowlChess-coach-evil.svg', import.meta.url).href,
});

// Portraits and puppet bases use the same stable, locally bundled coach IDs.
export function coachArtworkId(id) {
  return typeof id === 'string' && Object.hasOwn(PORTRAITS, id) ? id : 'meowl';
}

const callPortrait = new URL('../icons/coaches/MeowlChess-coach-ayebruh-call.svg', import.meta.url).href;

export function coachPortraitUrl(id, picker = false) {
  if (picker === true && id === 'ayebruh') return callPortrait;
  return PORTRAITS[coachArtworkId(id)];
}

export function coachPuppetUrl(id) {
  return coachPortraitUrl(id);
}
