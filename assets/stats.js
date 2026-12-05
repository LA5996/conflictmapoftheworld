// Anonymous, cookie-free visit counter (GoatCounter). Sends only the page path,
// the referring site and the screen width. No cookies, no personal data.
// Skipped when the browser asks not to be tracked.
(function () {
  try {
    if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
    if (!/conflictmapoftheworld\.com$/.test(location.hostname)) return;
    var q = new URLSearchParams({
      p: location.pathname || '/',
      t: document.title,
      r: document.referrer || '',
      s: String(screen.width || ''),
      rnd: Math.random().toString(36).slice(2)
    });
    var img = new Image();
    img.referrerPolicy = 'no-referrer';
    img.src = 'https://cmotw.goatcounter.com/count?' + q.toString();
  } catch (e) {}
})();
