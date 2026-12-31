/** In the layout. One place for short messages, so a long list doesn't need one in every row. */
export const ANNOUNCER_ID = "announcer";

/** Read out by screen readers and shown to nobody. */
export function announce(message: string) {
  const announcer = document.getElementById(ANNOUNCER_ID);
  if (!announcer) return;
  // Emptied first, so the same message twice in a row is read out twice.
  announcer.textContent = "";
  setTimeout(() => (announcer.textContent = message), 50);
}
