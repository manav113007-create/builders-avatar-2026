try {
  (function () {
    var log = document.getElementById('sonarLog');
    if (!log) return;

    var msgs = [
      'Scanning deep waters...',
      'Signal detected: Mentors',
      'Signal detected: Judges',
      'Identifying experts...',
      'Contact imminent. Stand by.'
    ];
    var m = 0, c = 0;

    function type() {
      var text = msgs[m];
      if (c <= text.length) {
        log.textContent = text.slice(0, c);
        c++;
        setTimeout(type, 55);
      } else {
        setTimeout(function () {
          c = 0;
          m = (m + 1) % msgs.length;
          type();
        }, 1600);
      }
    }
    type();
  })();
} catch (e) {
  console.warn('Sonar skipped:', e);
}