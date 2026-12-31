'use strict';
(() => {
  const notice = document.querySelector('.abo-announcement');
  if (!notice) return;
  const key = 'masterylab-2027-abos-dismissed';
  let dismissed = false;
  try { dismissed = sessionStorage.getItem(key) === 'yes'; } catch {}
  notice.hidden = true;
  const timer = dismissed ? null : window.setTimeout(() => {
    notice.hidden = false;
  }, 1200);
  notice.querySelector('.abo-dismiss').addEventListener('click', () => {
    if (timer !== null) window.clearTimeout(timer);
    notice.hidden = true;
    try { sessionStorage.setItem(key, 'yes'); } catch {}
  });
})();
