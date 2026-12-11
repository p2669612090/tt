// The dialogue box stores its height-independent position as a fraction of the available travel.
// Reserve space above for the phone status area and the stage menu.
export function vnBoxBounds(viewHeight, boxHeight, minBottom, topRoom = 160) {
  const min = Math.max(0, Number(minBottom) || 0);
  return {min, max: Math.max(min, viewHeight - boxHeight - topRoom)};
}
export function vnBoxBottom(fraction, {min, max}) {
  return Math.round(min + (max - min) * Math.max(0, Math.min(1, Number(fraction) || 0)));
}
export function vnBoxFraction(bottom, {min, max}) {
  return max > min ? Math.round(Math.max(0, Math.min(1, (bottom - min) / (max - min))) * 1000) / 1000 : 0;
}
