/** Lets a link on another page ask for the cursor in the search box. Lasts until the box appears. */
let wanted = false;

export const askForSearchFocus = () => {
  wanted = true;
};
export function takeSearchFocus(): boolean {
  const was = wanted;
  wanted = false;
  return was;
}
