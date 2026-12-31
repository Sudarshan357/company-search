/**
 * What a selected search bar looks like: a border and a stronger glow, laid over the bar so its size
 * never changes. All the looks are in hero.css.
 */
export function BarGlow() {
  return <span aria-hidden data-bar-glow className="bar-glow" />;
}
