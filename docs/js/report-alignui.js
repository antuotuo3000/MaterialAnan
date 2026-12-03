/* ==========================================================================
   Material Design 3 (M3) Report Sync Bridge
   Replaces legacy js/report-alignui.js cleanly without AlignUI pixel rulers.
   ========================================================================== */
(function () {
  var params = new URLSearchParams(window.location.search || '');
  if (params.get('embed') === '1' || params.get('preview') === '1') {
    document.documentElement.classList.add('is-embedded');
  }
  ['theme', 'accent', 'radius'].forEach(function (k) {
    var v = params.get(k);
    if (v) document.documentElement.setAttribute('data-' + k, v);
  });
})();
