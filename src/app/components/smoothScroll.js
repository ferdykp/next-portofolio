// Shared handle so overlays (menu, dialog) can pause Lenis while they lock the page.
export const smooth = { lenis: null };

export function lockScroll(locked) {
  document.body.style.overflow = locked ? "hidden" : "";
  if (locked) smooth.lenis?.stop();
  else smooth.lenis?.start();
}
