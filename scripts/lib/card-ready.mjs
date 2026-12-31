// One shared rule for "is this Trello card ready to build?".
// Used by scripts/trello.mjs (card-status) and .claude/hooks/design-gate.mjs,
// so the script and the hook can never disagree.
//
// Rules:
//  - The card must be in Design Approved (or later). Only Erica moves cards there.
//  - UI work also needs a Figma link on the card.
//  - Cards labeled Logic or Data (and not UI) do not need Figma.
//  - A card with no label is treated as UI, the strictest rule.

export const READY_LISTS = ['Design Approved', 'In Development', 'In Review'];
export const NO_DESIGN_LABELS = ['Logic', 'Data'];
// Security is an extra label that goes next to Logic or Data on security follow-up cards.
// It changes nothing about the gate: the card's Logic or Data label still decides what it needs.
export const LABELS = ['UI', 'Logic', 'Data', 'Security'];

export function figmaLinks(card) {
  const text = `${card.desc || ''} ${(card.attachments || []).map((a) => a.url).join(' ')}`;
  return text.match(/https:\/\/www\.figma\.com\/[^\s)]+/g) || [];
}

export function needsFigma(card) {
  const names = (card.labels || []).map((l) => l.name);
  const noDesign = names.some((n) => NO_DESIGN_LABELS.includes(n));
  return !noDesign || names.includes('UI');
}

export function isReady(card) {
  const list = card.list?.name;
  if (!READY_LISTS.includes(list)) {
    return {
      ready: false,
      reason: `card "${card.name}" is in "${list}". It must be in Design Approved before code is written. Only Erica moves cards there.`,
    };
  }
  if (needsFigma(card) && figmaLinks(card).length === 0) {
    return {
      ready: false,
      reason: `card "${card.name}" is UI work (or has no label) and has no Figma spec link. Ask Erica to add one, or to label it Logic or Data if it has no screen.`,
    };
  }
  return { ready: true, reason: 'ok' };
}

// ---- Dependencies and ordering (checked once, when a card is picked up) ----
//
// A card lists what it needs first on one line of its description:
//   Depends on: Foundation; Sign in      (names, separated by semicolons)
//   Depends on: none
// "Done" means merged to main. The design gate does not re-check this on every edit.

export function dependsOn(card) {
  const m = (card.desc || '').match(/^\s*Depends on:\s*(.+)$/im);
  if (!m) return null; // missing line: treated as "unknown", which blocks (see blockedBy)
  const text = m[1].replace(/https?:\/\/\S+/g, '').trim(); // a link on the same line is not a card name
  if (/^none\.?$/i.test(text)) return [];
  return text.split(';').map((s) => s.trim()).filter(Boolean);
}

// allCards: every open card with `list` expanded (list.name) so we can see who is Done.
export function blockedBy(card, allCards) {
  const deps = dependsOn(card);
  if (deps === null) return ['no "Depends on:" line in the description (write "Depends on: none" if nothing is needed)'];
  const problems = [];
  for (const name of deps) {
    const dep = allCards.find((c) => c.name.toLowerCase() === name.toLowerCase());
    if (!dep) problems.push(`needs "${name}", which is not on the board`);
    else if (dep.list?.name !== 'Done') problems.push(`needs "${dep.name}", which is in ${dep.list?.name}`);
  }
  return problems;
}

// UI cards come first, then Logic and Data. Within a phase, Trello list order decides.
export function phase(card) {
  return needsFigma(card) ? 0 : 1;
}

// Picks the next card an agent may build: in Design Approved, ready, unblocked.
// One card at a time: if something is already In Development, nothing new is picked.
export function pickNext(allCards) {
  const inDev = allCards.filter((c) => c.list?.name === 'In Development');
  if (inDev.length) {
    return {
      next: null,
      inDevelopment: { id: inDev[0].id, name: inDev[0].name },
      reason: `"${inDev[0].name}" is already In Development. Resume or finish it first.`,
    };
  }
  const candidates = allCards
    .filter((c) => c.list?.name === 'Design Approved')
    .sort((a, b) => phase(a) - phase(b) || a.pos - b.pos);
  if (!candidates.length) return { next: null, reason: 'No cards in Design Approved.' };
  const skipped = [];
  for (const card of candidates) {
    const ready = isReady(card);
    const blocked = blockedBy(card, allCards);
    if (ready.ready && !blocked.length) return { next: card, skipped };
    skipped.push({ name: card.name, why: ready.ready ? blocked : [ready.reason] });
  }
  return { next: null, reason: 'Every Design Approved card is blocked.', skipped };
}
