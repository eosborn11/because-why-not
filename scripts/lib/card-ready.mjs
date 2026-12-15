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
export const LABELS = ['UI', 'Logic', 'Data'];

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
