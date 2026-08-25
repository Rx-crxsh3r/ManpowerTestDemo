// Display-only shortening for chart axis ticks. Tooltips and legends still
// show the full value - this only keeps long category names (ours, or ones
// that show up in an uploaded file) from overlapping on a narrow axis.
const KNOWN_ABBREVIATIONS: Record<string, string> = {
  "Testing and Commissioning": "Testing & Comm.",
  "Digital Transformation": "Digital Transf.",
  "Business Process": "Business Proc.",
};

export function abbreviateTick(value: string): string {
  if (KNOWN_ABBREVIATIONS[value]) return KNOWN_ABBREVIATIONS[value];
  return value.length > 14 ? `${value.slice(0, 13)}…` : value;
}

// Charts with many categories, or one long category name, switch to a
// horizontal bar layout so each label gets its own row instead of
// competing with neighbors for column width.
export function shouldWrapTicks(labels: string[]): boolean {
  const maxLength = labels.reduce((max, l) => Math.max(max, l.length), 0);
  return labels.length > 5 || maxLength > 14;
}
