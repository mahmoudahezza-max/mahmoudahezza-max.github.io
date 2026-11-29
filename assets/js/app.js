/* app.js - renders the site from data.js, theme and language toggles,
   search, favorites, progress bar, back to top, scroll reveal.
   Everything is client side. Choices are saved in localStorage. */

(function () {
  'use strict';

  var D = window.HEZZA_DATA;
  var LS_THEME = 'mh-theme';
  var LS_LANG = 'mh-lang';
  var LS_FAVS = 'mh-favs';
  var LS_SOUND = 'mh-sound';

  var I18N = {
    searchPh: { ar: 'ابحث: مشروع، كورس، أداة...', en: 'Search: project, course, tool...' },
    results: { ar: 'نتائج البحث', en: 'Search results' },
    clear: { ar: 'مسح', en: 'Clear' },
    favorites: { ar: 'مفضلاتي', en: 'Favorites' },
    favEmpty: { ar: 'لسه مضفتش حاجة لمفضلاتك، دوس على القلب في أي كارت.', en: 'You have not added anything to favorites yet. Tap the heart on any card.' },
    openLink: { ar: 'افتح الرابط', en: 'Open link' },
    ask: { ar: 'اسأل محمود', en: 'Ask Mahmoud' },
    toTop: { ar: 'رجوع لأعلى', en: 'Back to top' },
    themeLight: { ar: 'الوضع الفاتح', en: 'Light mode' },
    themeDark: { ar: 'الوضع الغامق', en: 'Dark mode' },
    soundOn: { ar: 'تشغيل الصوت', en: 'Unmute sound' },
    soundOff: { ar: 'كتم الصوت', en: 'Mute sound' },
    langBtn: { ar: 'EN', en: 'عربي' },
    statProjects: { ar: 'مشاريع', en: 'Projects' },
    statCourses: { ar: 'كورسات', en: 'Courses' },
    statTools: { ar: 'أدوات', en: 'Tools' },
    statVideos: { ar: 'فيديوهات', en: 'Videos' },
    bookWhats: { ar: 'احجز على واتساب', en: 'Book on WhatsApp' },
    sendEmail: { ar: 'ابعت إيميل', en: 'Send an email' },
    favAdd: { ar: 'أضف للمفضلة', en: 'Add to favorites' },
    favRemove: { ar: 'شيل من المفضلة', en: 'Remove from favorites' }
  };

  var state = {
    lang: 'ar',
    theme: 'dark',
    favs: {},
    sound: true,
    favMode: false,
    query: ''
  };

  function loadState() {
    try {
      var t = localStorage.getItem(LS_THEME);
      if (t === 'light' || t === 'dark') state.theme = t;
      var l = localStorage.getItem(LS_LANG);
      if (l === 'ar' || l === 'en') state.lang = l;
      var snd = localStorage.getItem(LS_SOUND);
      if (snd === 'on') state.sound = true;
      else if (snd === 'off') state.sound = false;
      var f = JSON.parse(localStorage.getItem(LS_FAVS) || '{}');
      if (f && typeof f === 'object') state.favs = f;
    } catch (e) { /* storage unavailable, use defaults */ }
  }

  function saveState() {
    try {
      localStorage.setItem(LS_THEME, state.theme);
      localStorage.setItem(LS_LANG, state.lang);
      localStorage.setItem(LS_FAVS, JSON.stringify(state.favs));
      localStorage.setItem(LS_SOUND, state.sound ? 'on' : 'off');
    } catch (e) { /* storage unavailable */ }
  }

  function isEn() { return state.lang === 'en'; }
  function t(key) { return I18N[key][state.lang]; }
  function L(obj, field) { return isEn() ? (obj[field + 'En'] || obj[field]) : obj[field]; }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /* Normalize Arabic for search: hamza forms to plain alef, teh marbuta
     to heh, alef maksura to yeh, strip diacritics and tatweel. */
  function norm(str) {
    return String(str == null ? '' : str)
      .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .replace(/[\u064B-\u0652\u0640]/g, '')
      .toLowerCase();
  }

  var $ = function (sel) { return document.querySelector(sel); };

  function applyChrome() {
    var html = document.documentElement;
    html.lang = isEn() ? 'en' : 'ar';
    html.dir = isEn() ? 'ltr' : 'rtl';
    html.setAttribute('data-theme', state.theme);
    $('#langBtn').textContent = t('langBtn');
    $('#langBtn').title = isEn() ? 'Switch to Arabic' : 'التبديل للإنجليزية';
    $('#themeBtn').textContent = state.theme === 'dark' ? '☀️' : '🌙';
    $('#themeBtn').title = state.theme === 'dark' ? t('themeLight') : t('themeDark');
    var sb = $('#soundBtn');
    if (sb) { sb.textContent = state.sound ? '🔊' : '🔇'; sb.title = state.sound ? t('soundOff') : t('soundOn'); }
    $('#searchInput').placeholder = t('searchPh');
    $('#favBtnLabel').textContent = t('favorites');
    $('#askFabLabel').textContent = t('ask');
    $('#toTopBtn').title = t('toTop');
    document.title = isEn() ? 'Mahmoud Hezza' : 'محمود حزه | Mahmoud Hezza';
  }

  function favCount() {
    return Object.keys(state.favs).filter(function (k) { return state.favs[k]; }).length;
  }

  function updateFavBtn() {
    var b = $('#favCount');
    var n = favCount();
    b.textContent = n;
    b.hidden = n === 0;
    $('#favNavBtn').setAttribute('aria-pressed', state.favMode ? 'true' : 'false');
  }

  function renderHero() {
    var s = D.site;
    $('#hero').innerHTML =
      '<div class="who reveal in">' +
        '<div class="avatar"><img src="' + esc(s.photo) + '" alt="' + esc(L(s, 'name')) + '"></div>' +
        '<div class="owner">' + esc(L(s, 'owner')) + '</div>' +
      '</div>' +
      '<div class="intro reveal in">' +
        '<h1>Mahmoud <span class="grad">Hezza</span></h1>' +
        '<p class="tag">' + esc(L(s, 'tagline')) + '</p>' +
        '<p class="about">' + esc(L(s, 'about')) + '</p>' +
        '<div class="socials">' +
          s.socials.map(function (soc) {
            return '<a href="' + esc(soc.url) + '" target="_blank" rel="noopener">' + esc(L(soc, 'label')) + '</a>';
          }).join('') +
        '</div>' +
      '</div>';
  }

  function countItems(sectionId) {
    var sec = D.sections.find(function (s) { return s.id === sectionId; });
    return sec ? sec.items.length : 0;
  }

  function renderStats() {
    var stats = [
      { n: countItems('projects'), label: t('statProjects') },
      { n: countItems('courses'), label: t('statCourses') },
      { n: countItems('tools'), label: t('statTools') },
      { n: countItems('videos'), label: t('statVideos') }
    ];
    $('#stats').innerHTML = stats.map(function (st) {
      return '<span class="stat"><b>' + st.n + '</b>' + esc(st.label) + '</span>';
    }).join('');
  }

  function renderTiles() {
    $('#tiles').innerHTML = D.sections.map(function (sec) {
      return '<button class="tile reveal in" type="button" data-sec="' + esc(sec.id) + '">' +
        '<span class="tic">' + esc(sec.icon) + '</span>' +
        '<span class="tlbl">' + esc(L(sec, 'title')) + '</span>' +
      '</button>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('.tile'), function (btn) {
      btn.addEventListener('click', function () {
        var el = document.getElementById('sec-' + btn.getAttribute('data-sec'));
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function itemMatches(item, q, secTitle, secTitleEn) {
    if (!q) return true;
    var hay = norm(
      L(item, 'title') + ' ' + (item.titleEn || '') + ' ' +
      L(item, 'desc') + ' ' + (item.descEn || '') + ' ' +
      L(item, 'kind') + ' ' + (item.kindEn || '') + ' ' + (item.keys || '') + ' ' +
      (item.url || '') + ' ' + (secTitle || '') + ' ' + (secTitleEn || ''));
    return hay.indexOf(norm(q)) !== -1;
  }

  function cardHtml(item) {
    var isFav = !!state.favs[item.id];
    var badge = item.badge
      ? '<span class="badge ' + esc(item.badgeClass || '') + '">' + esc(L(item, 'badge')) + '</span>'
      : '';
    var play = item.type === 'video'
      ? '<span class="play" aria-hidden="true">▶</span>'
      : '';
    var ext = item.url.indexOf('mailto:') === 0 ? '' : ' target="_blank" rel="noopener"';
    return '<div class="cwrap reveal">' +
      '<a class="card' + (item.type === 'video' ? ' vcard' : '') + '" href="' + esc(item.url) + '"' + ext + '>' +
        play +
        '<div class="meta"><span class="kind">' + esc(L(item, 'kind')) + '</span>' + badge + '</div>' +
        '<h3>' + esc(L(item, 'title')) + '</h3>' +
        '<p>' + esc(L(item, 'desc')) + '</p>' +
        '<span class="go">' + esc(t('openLink')) + ' ↗</span>' +
      '</a>' +
      '<button class="favbtn' + (isFav ? ' on' : '') + '" type="button" data-id="' + esc(item.id) + '" aria-label="' + esc(isFav ? t('favRemove') : t('favAdd')) + '" aria-pressed="' + (isFav ? 'true' : 'false') + '">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6c-1.9-2-5-2-6.9 0L12 6.5l-1.9-1.9c-1.9-2-5-2-6.9 0-2 2-2 5.2 0 7.2L12 20.6l8.8-8.8c2-2 2-5.2 0-7.2z"/></svg>' +
      '</button>' +
    '</div>';
  }

  function renderSections() {
    var wrap = $('#sections');
    var q = state.query.trim();
    var html = '';
    var total = 0;

    D.sections.forEach(function (sec) {
      var items = sec.items.filter(function (it) {
        if (state.favMode && !state.favs[it.id]) return false;
        return itemMatches(it, q, L(sec, 'title'), sec.titleEn);
      });
      total += items.length;
      if (sec.id === 'contact') {
        if (q || state.favMode) return;
        html += '<section class="sec" id="sec-contact">' +
          '<div class="sec-head reveal" style="--sec-accent:' + esc(sec.accent) + '">' +
            '<div class="sec-text"><h2><i>' + esc(sec.icon) + '</i>' + esc(L(sec, 'title')) + '</h2>' +
            '<p>' + esc(L(sec, 'desc')) + '</p></div>' +
          '</div>' +
          '<div class="contact reveal">' +
            '<a class="contact-btn" href="' + esc(D.site.whatsapp) + '" target="_blank" rel="noopener">💬 ' + esc(t('bookWhats')) + '</a>' +
            '<a class="contact-mail" href="' + esc(D.site.email) + '">✉️ ' + esc(t('sendEmail')) + '</a>' +
          '</div>' +
        '</section>';
        return;
      }
      if (items.length === 0) return;
      html += '<section class="sec" id="sec-' + esc(sec.id) + '">' +
        '<div class="sec-head reveal" style="--sec-accent:' + esc(sec.accent) + '">' +
          '<div class="sec-text"><h2><i>' + esc(sec.icon) + '</i>' + esc(L(sec, 'title')) + '</h2>' +
          '<p>' + esc(L(sec, 'desc')) + '</p></div>' +
        '</div>' +
        '<div class="grid">' + items.map(cardHtml).join('') + '</div>' +
      '</section>';
    });

    if (total === 0) {
      html += '<div class="empty reveal in">' + esc(state.favMode ? t('favEmpty') : t('results') + ': 0') + '</div>';
    }
    wrap.innerHTML = html;

    var bar = $('#resultsBar');
    if (q) {
      bar.classList.add('show');
      $('#resultsText').innerHTML = '<b>' + total + '</b> ' + esc(t('results'));
    } else {
      bar.classList.remove('show');
    }

    bindFavButtons();
    observeReveals();
  }

  function bindFavButtons() {
    Array.prototype.forEach.call(document.querySelectorAll('.favbtn'), function (btn) {
      btn.addEventListener('click', function (ev) {
        ev.preventDefault();
        var id = btn.getAttribute('data-id');
        if (state.favs[id]) { delete state.favs[id]; } else { state.favs[id] = true; }
        saveState();
        updateFavBtn();
        renderSections();
      });
    });
  }

  function renderFavHead() {
    $('#favHead').style.display = state.favMode ? 'flex' : 'none';
    $('#favHeadTitle').textContent = t('favorites');
  }

  function renderAll() {
    applyChrome();
    renderHero();
    renderStats();
    renderTiles();
    renderFavHead();
    renderSections();
    updateFavBtn();
    document.body.classList.toggle('fav-mode', state.favMode);
    $('#tiles').style.display = (state.favMode || state.query.trim()) ? 'none' : '';
    $('#stats').style.display = (state.favMode || state.query.trim()) ? 'none' : '';
  }


  /* Modern UI click sound (Web Audio, synthesized, no audio file) */
  var audioCtx = null;
  function playClick() {
    if (!state.sound) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      var t0 = audioCtx.currentTime;
      var gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.2, t0 + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.09);
      gain.connect(audioCtx.destination);
      var osc = audioCtx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(740, t0);
      osc.frequency.exponentialRampToValueAtTime(420, t0 + 0.07);
      osc.connect(gain);
      osc.start(t0);
      osc.stop(t0 + 0.1);
      var len = Math.floor(audioCtx.sampleRate * 0.03);
      var buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      var data = buf.getChannelData(0);
      for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      var noise = audioCtx.createBufferSource();
      noise.buffer = buf;
      var bp = audioCtx.createBiquadFilter();
      bp.type = 'bandpass'; bp.frequency.value = 3200; bp.Q.value = 1;
      var ng = audioCtx.createGain();
      ng.gain.setValueAtTime(0.1, t0);
      ng.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.03);
      noise.connect(bp); bp.connect(ng); ng.connect(audioCtx.destination);
      noise.start(t0); noise.stop(t0 + 0.03);
    } catch (e) { /* audio unavailable, stay silent */ }
  }
  function closestInteractive(node) {
    while (node && node !== document) {
      if (node.matches && node.matches('button, a, input, select, textarea, label, [role="button"]')) return node;
      node = node.parentNode;
    }
    return null;
  }

  /* Scroll reveal */
  var observer = null;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) { el.classList.add('in'); });
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); observer.unobserve(en.target); }
        });
      }, { threshold: 0.08 });
    }
    Array.prototype.forEach.call(document.querySelectorAll('.reveal:not(.in)'), function (el) { observer.observe(el); });
  }

  /* Progress bar and back to top */
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var p = max > 0 ? (h.scrollTop / max) * 100 : 0;
    $('#progressBar').style.width = p + '%';
    $('#toTopBtn').classList.toggle('show', h.scrollTop > 400);
  }

  function init() {
    loadState();
    renderAll();

    $('#themeBtn').addEventListener('click', function () {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyChrome();
    });

    $('#soundBtn').addEventListener('click', function () {
      state.sound = !state.sound;
      saveState();
      applyChrome();
      if (state.sound) playClick();
    });

    document.addEventListener('click', function (ev) {
      var el = closestInteractive(ev.target);
      if (!el || el.id === 'soundBtn') return;
      playClick();
    });

    $('#langBtn').addEventListener('click', function () {
      state.lang = isEn() ? 'ar' : 'en';
      state.query = '';
      $('#searchInput').value = '';
      state.favMode = false;
      saveState();
      renderAll();
    });

    $('#favNavBtn').addEventListener('click', function () {
      state.favMode = !state.favMode;
      state.query = '';
      $('#searchInput').value = '';
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    $('#searchInput').addEventListener('input', function (ev) {
      state.query = ev.target.value;
      if (state.favMode) { state.favMode = false; }
      renderSections();
      renderFavHead();
      document.body.classList.toggle('fav-mode', state.favMode);
      $('#tiles').style.display = (state.favMode || state.query.trim()) ? 'none' : '';
      $('#stats').style.display = (state.favMode || state.query.trim()) ? 'none' : '';
      if (state.query.trim()) {
        var rb = $('#resultsBar');
        if (rb) rb.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    $('#clearSearch').addEventListener('click', function () {
      state.query = '';
      $('#searchInput').value = '';
      renderSections();
      $('#searchInput').focus();
    });

    $('#toTopBtn').addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === '/' && document.activeElement !== $('#searchInput')) {
        ev.preventDefault();
        $('#searchInput').focus();
      }
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
