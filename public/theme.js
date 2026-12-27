// Sets the colour theme before the page is drawn: the visitor's own choice (the button in the
// header), or else the default dark Asima UI look. A file of its own, so the Content-Security-Policy
// needs no inline script.
(function () {
  var root = document.documentElement;
  function chosen() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }
  function apply() {
    var theme = chosen();
    root.dataset.theme = theme === 'light' ? 'light' : 'dark';
  }
  apply();
})();
