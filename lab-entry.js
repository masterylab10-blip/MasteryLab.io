// Keep legacy homepage card links from jumping into a booking or curriculum section.
// Deliberate direct booking links from other pages and emails keep their original destination.
(() => {
  const old = /^#(?:teacher-weekend-[123]|tickets|pricing|registration|teacher-apply|teacher-dates|levels)$/;
  let fromHome = false;
  try { const ref = new URL(document.referrer); fromHome = ref.origin === location.origin && (ref.pathname === "/" || ref.pathname === "/index.html"); } catch {}
  if (!fromHome || !old.test(location.hash)) return;
  history.replaceState(history.state, "", location.pathname + location.search + "#lab-start");
  const toStart = () => { window.scrollTo({top:0,left:0,behavior:"instant"}); };
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", toStart, {once:true}); else toStart();
})();
