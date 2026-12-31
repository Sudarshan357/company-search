"use client";

/**
 * Every device pauses once as the page's code starts: about 75 ms on a laptop, and 400 ms at a
 * quarter of its speed, where the move stuttered. Past this, it is replaced by a fade.
 */
const LONGEST_PAUSE_MS = 200;

/**
 * Decides whether to play, before the first paint, and ends it early on any input. All the
 * movement is in opening.css. If this fails at any point, the page is simply there.
 */
const SCRIPT = `(function () {
  try {
    var KEY = "opening-shown";
    if (sessionStorage.getItem(KEY) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    sessionStorage.setItem(KEY, "1");
    var opening = document.getElementById("opening");
    var set = function (name, value) { opening.style.setProperty(name, value); };
    var center = function (r) { return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
    var events = ["keydown", "wheel", "scroll", "touchmove", "pagehide"];

    // Without these the light blue screen and the magnifying glass fade where they are. They only
    // move on a device that is quick enough, or the move would stutter.
    var started = performance.now(), last = started, longest = 0, playing = true;
    var watch = function (now) {
      longest = Math.max(longest, now - last);
      last = now;
      if (playing) requestAnimationFrame(watch);
    };
    var aim = function () {
      var area = document.querySelector("[data-search-area]");
      // A phone and a laptop show different icons, and the hidden one has no size.
      var icon = Array.from(document.querySelectorAll("[data-search-icon]")).find(function (i) {
        return i.getBoundingClientRect().width > 0;
      });
      var isLate = performance.now() - started > 700;
      if (!playing || isLate || longest > ${LONGEST_PAUSE_MS} || !area || !icon) return;
      var glass = opening.querySelector("[data-glass]").getBoundingClientRect();
      var to = icon.getBoundingClientRect();
      var band = area.getBoundingClientRect();
      set("--top", band.top + "px");
      set("--height", band.height / opening.offsetHeight);
      set("--x", center(to).x - center(glass).x + "px");
      set("--y", center(to).y - center(glass).y + "px");
      set("--scale", to.width / glass.width);
    };
    var end = function () {
      playing = false;
      opening.removeAttribute("data-play");
      events.forEach(function (e) { removeEventListener(e, onInput, true); });
      removeEventListener("pointerdown", onPress, true);
    };
    var onInput = function (e) {
      end();
      // Focus moves before the letter is typed, so the letter lands in the box.
      var typing = e.type === "keydown" && !e.ctrlKey && !e.metaKey && !e.altKey && e.key.length === 1;
      var box = typing && document.getElementById("q");
      if (box) box.focus();
    };
    // Gone at once, but still there to take the tap, so it cannot press something unseen.
    var onPress = function () {
      opening.setAttribute("data-play", "skipped");
      opening.addEventListener("click", end, { once: true });
      setTimeout(end, 400);
    };

    opening.setAttribute("data-play", "");
    var title = opening.querySelector("[data-title]").offsetWidth;
    set("--from-center", (title - opening.querySelector("[data-glass]").offsetWidth) / 2 + "px");
    requestAnimationFrame(watch);
    setTimeout(aim, 650);
    setTimeout(end, 1170);
    opening.addEventListener("animationend", function (e) { if (e.target === opening) end(); });
    events.forEach(function (e) { addEventListener(e, onInput, { capture: true, passive: true }); });
    addEventListener("pointerdown", onPress, true);
  } catch (e) {
    var stuck = document.getElementById("opening");
    if (stuck) stuck.removeAttribute("data-play");
  }
})()`;

/** A short opening for the home page. The real page is already underneath it. */
export function Opening() {
  return (
    <>
      <div id="opening" aria-hidden suppressHydrationWarning>
        <div className="opening-screen" />
        <div className="opening-title">
          <div data-title className="flex items-center gap-4">
            <span data-glass className="opening-glass">
              <svg viewBox="0 0 24 24">
                <circle cx="10" cy="10" r="6.5" pathLength="1" />
                <path d="m15 15 6 6" pathLength="1" />
              </svg>
            </span>
            <span className="opening-words">
              <span className="block text-2xl leading-tight font-semibold md:text-4xl">Company search</span>
              <span className="mt-1 block">Built for the FileSure project</span>
            </span>
          </div>
        </div>
      </div>
      {/* Runs from the server's HTML only. After a link inside the site, there is no opening. */}
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: SCRIPT }}
      />
    </>
  );
}
