/* USM Slides on reveal.js: starts reveal with the standard setup.
   Load after reveal.js and its plugins (see reveal-sample.html for the full list of tags).
   It is the same reveal.js 5.1 setup as the Course Slides (Quarto 1.8) decks, minus math and code highlighting,
   on a full 1920 x 1080 canvas with no outer margin. To change an option for one deck, set
   window.usmRevealConfig = { ... } in a script tag before this file. */
(function () {
  if (!window.Reveal) { console.error('usm-reveal.js: load revealjs/dist/reveal.js first'); return; }

  // Navy slides get a full-bleed navy background, which also switches the chrome to its light colors.
  document.querySelectorAll('.reveal .slides section.usm-slide--navy:not([data-background-color])').forEach(function (s) {
    s.setAttribute('data-background-color', '#002e5d');
  });

  // Arriving on a slide from the one after it, reveal shows every fragment but marks none as current, so the
  // speaker view would show the slide's first note. Mark the last fragment as current (registered before the plugins).
  Reveal.on('slidechanged', function (ev) {
    var s = ev.currentSlide;
    if (!s || s.querySelector('.fragment.current-fragment')) return;
    var shown = Array.prototype.slice.call(s.querySelectorAll('.fragment.visible'));
    if (!shown.length) return;
    shown.sort(function (a, b) { return (+a.getAttribute('data-fragment-index') || 0) - (+b.getAttribute('data-fragment-index') || 0); });
    shown[shown.length - 1].classList.add('current-fragment');
  });

  var tools = [
    ['fullscreen', 'f', 'Fullscreen'], ['speakerMode', 's', 'Speaker View'], ['overview', 'o', 'Slide Overview'],
    ['togglePdfExport', 'e', 'PDF Export Mode'], ['toggleScrollView', 'r', 'Scroll View Mode'],
    ['toggleChalkboard', 'b', 'Toggle Chalkboard'], ['toggleNotesCanvas', 'c', 'Toggle Notes Canvas'],
    ['downloadDrawings', 'd', 'Download Drawings'], ['keyboardHelp', '?', 'Keyboard Help']
  ].map(function (t, i) {
    return '<li class="slide-tool-item' + (i ? '' : ' active') + '" data-item="' + i + '"><a href="#" onclick="RevealMenuToolHandlers.' +
      t[0] + '(event)"><kbd>' + t[1] + '</kbd> ' + t[2] + '</a></li>';
  }).join('\n');

  var config = {
    controlsAuto: true, previewLinksAuto: false, pdfSeparateFragments: false,
    autoAnimateEasing: 'ease', autoAnimateDuration: 1, autoAnimateUnmatched: true,
    jumpToSlide: true,
    menu: { side: 'left', useTextContentForMissingTitles: true, markers: false, loadIcons: false, openButton: true,
      custom: [{ title: 'Tools', icon: '<i class="fas fa-gear"></i>', content: '<ul class="slide-menu-items">\n' + tools + '\n</ul>' }] },
    chalkboard: { buttons: true },
    smaller: false,
    controls: false, controlsTutorial: false, controlsLayout: 'edges', controlsBackArrows: 'faded',
    progress: true, slideNumber: 'c/t', showSlideNumber: 'all',
    hash: true, hashOneBasedIndex: false, respondToHashChanges: true, history: true,
    keyboard: true, overview: true, disableLayout: false, center: false, touch: true, loop: false, rtl: false,
    navigationMode: 'linear', shuffle: false, fragments: true, fragmentInURL: false, embedded: false,
    help: true, pause: true, showNotes: false, autoPlayMedia: null, preloadIframes: null,
    autoSlide: 0, autoSlideStoppable: true, autoSlideMethod: null, defaultTiming: null, mouseWheel: false,
    display: 'flex', hideInactiveCursor: true, hideCursorTime: 5000, previewLinks: false,
    transition: 'none', transitionSpeed: 'default', backgroundTransition: 'none',
    viewDistance: 3, mobileViewDistance: 2,
    width: 1920, height: 1080, margin: 0,
    plugins: [PdfExport, RevealMenu, RevealChalkboard, QuartoSupport, RevealNotes, RevealSearch, RevealZoom]
  };
  var extra = window.usmRevealConfig || {};
  Object.keys(extra).forEach(function (k) { config[k] = extra[k]; });
  Reveal.initialize(config);
})();
