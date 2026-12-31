export const THEME_KEY = "theme";

/**
 * Runs before anything is drawn, so a dark page never flashes white. Without a saved choice,
 * or when storage is blocked, the page is light.
 */
export const THEME_SCRIPT = `try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;
