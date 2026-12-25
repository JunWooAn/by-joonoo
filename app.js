/* BY joonoo — local prototype interactions (v0.5.0 · no network, no storage) */
(function () {
  'use strict';

  var doc = document;
  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function fmtNum(n) { return Number(n).toLocaleString('ko-KR'); }

  var CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';

  /* ======================================================================
     1. Catalog (catalog.js) → #demos grid + category filter tabs
     ====================================================================== */
  var ITEMS = Array.isArray(window.BYJOONOO_CATALOG) ? window.BYJOONOO_CATALOG.slice() : [];
  var grid = document.getElementById('catalog-grid');
  var filterTabs = $all('.filter-tab');
  var catalogCount = document.getElementById('catalog-count');
  var activeFilter = 'all';

  var EMPTY_STATES = {
    'n8n·Make': {
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5" cy="6" r="2.2"/><circle cx="19" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M7.2 6h9.6M6.2 8l4.6 8M17.8 8l-4.6 8"/></svg>',
      title: '맞춤 연동 세팅 상담 가능',
      text: 'n8n·Make 다중 앱 연동은 공개 샘플 파일을 준비 중입니다. 샘플 파일을 확인한 뒤 필요한 흐름을 설계해 드리고, 예상 견적은 계산기에서 먼저 확인하실 수 있습니다.',
      cta: '계산기에서 예상 견적 보기',
      href: '#calculator'
    }
  };
  var DEFAULT_EMPTY = {
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
    title: '준비 중인 데모입니다',
    text: '이 카테고리의 데모는 준비 중입니다. 비슷한 업무의 예상 견적은 계산기에서 확인하실 수 있습니다.',
    cta: '계산기에서 예상 견적 보기',
    href: '#calculator'
  };

  function catalogCardHtml(item, idx, total) {
    var badge = esc(item.demoBadge || '가상 샘플 데이터');
    var title = esc(item.title);
    // v0.4: 이미지가 있으면 status 가 'coming'(오픈 예정)이어도 화면을 보여 줍니다 (예: 오픈 예정인 웹·랜딩 상품).
    var ready = !!item.image;
    // v0.4.2: 승인된 상품은 실제 크몽 공개 페이지로 새 탭 이동하는 버튼으로 렌더링
    var escrow = item.kmongUrl
      ? '<a class="escrow-chip escrow-chip--live" href="' + esc(item.kmongUrl) + '" target="_blank" rel="noopener noreferrer" aria-label="' + title + ' — 크몽 안전결제 바로가기 (새 탭)">크몽 안전결제 바로가기 <span aria-hidden="true">↗</span></a>'
      : '<span class="escrow-chip">크몽 안전결제 · 오픈 예정</span>';
    var soonPill = item.status === 'coming' ? '<span class="pill pill--soon">오픈 예정</span>' : '';
    var idSafe = esc(item.id);
    // v0.4.3: demoVideoUrl 이 있는 카드만 '작동 영상 보기' 버튼 (클릭 시에만 iframe 로드)
    var videoBtn = item.demoVideoUrl
      ? '<button type="button" class="catalog-video-btn" data-video="' + esc(item.demoVideoUrl) + '" data-video-title="' + title + '" aria-label="' + title + ' 작동 영상 보기">▶ ' + esc(item.demoVideoLabel || '작동 영상 보기') + '</button>'
      : '';

    var media = ready
      ? '<div class="catalog-media">' +
          '<div class="window window--light">' +
            '<div class="window-bar">' +
              '<span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
              '<span class="window-url">' + esc(item.windowUrl || ('demo · ' + item.title)) + '</span>' +
              '<span class="window-tag">' + badge + '</span>' +
            '</div>' +
            '<div class="window-body">' +
              '<button type="button" class="shot-btn" data-lightbox data-src="' + esc(item.image) + '" data-caption="' + esc(item.caption || item.title) + '" data-alt="' + esc(item.imageAlt) + '" aria-label="' + title + ' 데모 화면 크게 보기">' +
                '<img src="' + esc(item.image) + '" width="' + (item.imageWidth || 1800) + '" height="' + (item.imageHeight || 1060) + '" loading="lazy" alt="' + esc(item.imageAlt) + '">' +
                '<span class="shot-btn-label" aria-hidden="true">크게 보기 ↗</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
          (item.caption ? '<p class="catalog-caption">' + esc(item.caption) + '</p>' : '') +
        '</div>'
      : '<div class="catalog-media catalog-media--soon"><span>데모 이미지 준비 중</span></div>';

    var features = (item.features || []).map(function (f) {
      return '<li>' + CHECK_SVG + esc(f) + '</li>';
    }).join('');

    return '' +
      '<article class="catalog-card reveal" data-id="' + idSafe + '" data-category="' + esc(item.category) + '">' +
        media +
        '<div class="catalog-body">' +
          '<div class="catalog-index">' +
            '<span class="num">' + pad2(idx + 1) + ' / ' + pad2(total) + '</span>' +
            '<span class="pill pill--sample">' + badge + '</span>' +
            soonPill +
            '<span class="catalog-cat">' + esc(item.category) + '</span>' +
          '</div>' +
          '<h3>' + title + '</h3>' +
          '<p class="catalog-sub">' + esc(item.subtitle) + '</p>' +
          '<p class="catalog-summary" id="summary-' + idSafe + '">' + esc(item.summary) + '</p>' +
          '<ul class="catalog-features" id="features-' + idSafe + '">' + features + '</ul>' +
          '<button type="button" class="catalog-more" data-more aria-expanded="false" aria-controls="features-' + idSafe + '">' +
            '<span class="catalog-more-text">자세히 보기</span> <span aria-hidden="true">▾</span>' +
          '</button>' +
          '<p class="catalog-meta">' + esc(item.meta) + '</p>' +
          '<dl class="catalog-specs">' +
            '<div><dt>시작가</dt><dd>' + esc(item.priceFrom) + '</dd></div>' +
            '<div><dt>기간</dt><dd>' + esc(item.duration) + '</dd></div>' +
            '<div><dt>수정</dt><dd>' + esc(item.revisions) + '</dd></div>' +
          '</dl>' +
          '<div class="catalog-actions">' +
            videoBtn +
            escrow +
            '<a class="catalog-link" href="#calculator">비슷한 업무 견적 →</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  // v0.4.3: LIVE DEMOS 작동 영상 스트립 — demoVideoUrl 이 있는 카드만 자동 노출
  function renderVideoShowcase() {
    var wrap = document.getElementById('video-showcase');
    var vgrid = document.getElementById('video-grid');
    if (!wrap || !vgrid) return;
    var vids = ITEMS.filter(function (it) { return !!it.demoVideoUrl; })
      .sort(function (a, b) { return (a.demoVideoOrder || 9) - (b.demoVideoOrder || 9); });
    if (!vids.length) { wrap.hidden = true; return; }
    vgrid.innerHTML = vids.map(function (it) {
      var t = esc(it.title);
      return '<article class="video-card">' +
        '<button type="button" class="video-poster" data-video="' + esc(it.demoVideoUrl) + '" data-video-title="' + t + '" aria-label="' + t + ' 작동 영상 보기">' +
          '<img src="' + esc(it.image) + '" alt="' + esc(it.imageAlt) + '" loading="lazy">' +
          '<span class="video-play" aria-hidden="true">▶</span>' +
          '<span class="video-dur">' + esc(it.demoVideoDur || '25초') + '</span>' +
        '</button>' +
        '<div class="video-body">' +
          '<p class="video-kicker">' + esc(it.demoVideoLabel || '작동 영상') + '</p>' +
          '<h3>' + t + '</h3>' +
          '<button type="button" class="video-btn" data-video="' + esc(it.demoVideoUrl) + '" data-video-title="' + t + '" aria-label="' + t + ' 작동 영상 보기">▶ 작동 영상 보기</button>' +
        '</div>' +
      '</article>';
    }).join('');
    wrap.hidden = false;
  }

  function renderCatalog() {
    if (!grid) return;
    var html = ITEMS.map(function (item, i) { return catalogCardHtml(item, i, ITEMS.length); }).join('');
    html += '<article class="catalog-empty" id="catalog-empty" hidden></article>';
    grid.innerHTML = html;

    // Tab counts (data-count in the static filter buttons)
    filterTabs.forEach(function (tab) {
      var key = tab.getAttribute('data-filter');
      var count = key === 'all' ? ITEMS.length : ITEMS.filter(function (it) { return it.category === key; }).length;
      var slot = tab.querySelector('.tab-count');
      if (slot) slot.textContent = count;
    });
  }

  function renderEmpty(key) {
    var empty = document.getElementById('catalog-empty');
    if (!empty) return;
    var cfg = EMPTY_STATES[key] || DEFAULT_EMPTY;
    empty.innerHTML = '' +
      '<span class="catalog-empty-icon">' + cfg.icon + '</span>' +
      '<p class="catalog-empty-kicker">' + esc(key) + ' · 공개 데모 0개</p>' +
      '<h3>' + esc(cfg.title) + '</h3>' +
      '<p>' + esc(cfg.text) + '</p>' +
      '<a class="btn btn-dark btn-sm" href="' + esc(cfg.href) + '">' + esc(cfg.cta) + ' →</a>';
  }

  function applyFilter(key) {
    if (!grid) return;
    activeFilter = key;
    filterTabs.forEach(function (tab) {
      var on = tab.getAttribute('data-filter') === key;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var cards = $all('.catalog-card', grid);
    var shown = 0;
    cards.forEach(function (card) {
      var match = key === 'all' || card.getAttribute('data-category') === key;
      card.hidden = !match;
      if (match) {
        shown++;
        card.classList.add('in'); // never leave a filtered card at opacity 0
      }
    });
    var empty = document.getElementById('catalog-empty');
    if (empty) {
      if (shown === 0) {
        renderEmpty(key);
        empty.hidden = false;
        empty.classList.add('in');
      } else {
        empty.hidden = true;
      }
    }
    if (catalogCount) {
      catalogCount.textContent = (key === 'all' ? '전체' : key) + ' · 데모 ' + shown + '개' + (shown === 0 ? ' (맞춤 상담 가능)' : '');
    }
  }

  // v0.5.0: 영상 스트립은 카탈로그 그리드가 없는 페이지(index.html)에서도 렌더링
  renderVideoShowcase();
  if (grid) {
    renderCatalog();
    filterTabs.forEach(function (tab) {
      tab.addEventListener('click', function () { applyFilter(tab.getAttribute('data-filter')); });
    });
    applyFilter('all');

    // Mobile "자세히 보기" expand / collapse on catalog cards
    grid.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-more]');
      if (!btn) return;
      var card = btn.closest('.catalog-card');
      if (!card) return;
      var open = !card.classList.contains('is-open');
      card.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      var label = btn.querySelector('.catalog-more-text');
      if (label) label.textContent = open ? '접기' : '자세히 보기';
    });
  }

  /* ======================================================================
     2. Estimate calculator (#calculator) → auto-fill #diagnostic
     ====================================================================== */
  var CALC_TIER_META = {
    basic: { name: '기본', en: 'Essential', sub: '소규모 자동화' },
    standard: { name: '표준', en: 'Standard', sub: '정산·문의 자동화' },
    advanced: { name: '고급', en: 'Advanced', sub: 'n8n·Make 통합 세팅' }
  };
  var CALC_TYPES = {
    settlement: {
      label: '정산·엑셀 취합',
      task: '정산·마진 정리',
      // 카탈로그 '스마트스토어·쿠팡 정산 자동화 세팅' (크몽 4호) 기준:
      // STANDARD 149,000원 / 3일 / 수정 1회 · DELUXE 249,000원 / 5일 / 수정 2회 · PREMIUM 390,000원 / 10일 / 수정 3회
      cells: {
        s: { tier: 'basic', lo: 50000, hi: 100000, days: [1, 2], rev: 1 },
        m: { tier: 'standard', lo: 149000, hi: 249000, days: [3, 5], rev: [1, 2] },
        l: { tier: 'advanced', lo: 290000, hi: 450000, days: [7, 10], rev: 3 }
      }
    },
    inquiry: {
      label: '문의 분류·AI 초안',
      task: '문의·메일 정리',
      // 카탈로그 '폼·메일 문의 자동 정리 + AI 답장 초안' (크몽 5호) 기준:
      // STANDARD 119,000원 / 2일 / 수정 1회 · DELUXE 189,000원 / 4일 / 수정 2회 · PREMIUM 249,000원 / 6일 / 수정 3회
      cells: {
        s: { tier: 'standard', lo: 119000, hi: 189000, days: [2, 4], rev: [1, 2] },
        m: { tier: 'standard', lo: 189000, hi: 249000, days: [4, 6], rev: [2, 3] },
        l: { tier: 'advanced', lo: 290000, hi: 390000, days: [7, 10], rev: 3 }
      }
    },
    dashboard: {
      label: '손익·마진 대시보드',
      task: '손익·마진 대시보드',
      // 대시보드(엑셀 템플릿)는 규모 옵션 대신 템플릿 구성을 보여줍니다.
      scaleLegend: '템플릿 구성',
      scaleKey: '템플릿 구성',
      scaleLabels: { s: 'STANDARD · 7시트', m: 'DELUXE · 11시트', l: 'PREMIUM · 15시트' },
      // 카탈로그 '셀러 손익·마진 대시보드 (엑셀)' (크몽 3호 · 자료·템플릿) 기준:
      // 오픈가 STANDARD 35,000원 · DELUXE 59,000원 · PREMIUM 89,000원 (2027-01-05부터 정가 39,000/69,000/99,000원)
      // v0.5.0: 3호 안전장치 통일 — 구매 후 14일 동일 원인 오류 무상 케어 (결제 즉시 다운로드)
      cells: {
        s: { tier: 'basic', lo: 35000, hi: 35000, days: [0, 0], rev: '14일 무상 케어', instant: true, name: '엑셀 템플릿', en: 'STANDARD', sub: '엑셀 7시트 + 가이드 PDF 2종' },
        m: { tier: 'basic', lo: 59000, hi: 59000, days: [0, 0], rev: '14일 무상 케어', instant: true, name: '엑셀 템플릿', en: 'DELUXE', sub: '엑셀 11시트 + 세금 가이드' },
        l: { tier: 'basic', lo: 89000, hi: 89000, days: [0, 0], rev: '14일 무상 케어', instant: true, name: '엑셀 템플릿', en: 'PREMIUM', sub: '엑셀 15시트 + 재고·가격 가이드' }
      }
    },
    integration: {
      label: '다중 앱 연동(n8n·Make)',
      task: 'n8n·Make 연동',
      cells: {
        s: { tier: 'advanced', lo: 290000, hi: 350000, days: [7, 10], rev: 3 },
        m: { tier: 'advanced', lo: 350000, hi: 450000, days: [7, 10], rev: 3 },
        l: { tier: 'advanced', lo: 450000, hi: null, days: [10, 14], rev: 3, custom: true }
      }
    },
    // v0.4: 웹·랜딩 상품 2종 (크몽 오픈 예정 · 카탈로그 카드 시작가와 같은 STANDARD 기준)
    landing: {
      label: '원페이지 랜딩 제작',
      task: '웹 랜딩·전용 폼',
      scaleLegend: '랜딩 구성',
      scaleKey: '랜딩 구성',
      scaleLabels: { s: '1페이지 기본', m: '섹션 확장', l: '폼·예약 연동' },
      cells: {
        s: { tier: 'standard', lo: 190000, hi: 290000, days: [3, 5], rev: [1, 2], name: '원페이지 랜딩', en: 'STANDARD', sub: '1페이지 기본 구성 · 반응형 · OG·파비콘' },
        m: { tier: 'advanced', lo: 290000, hi: 390000, days: [5, 7], rev: [2, 3], name: '원페이지 랜딩', en: 'DELUXE', sub: '섹션 확장 구성 · 문의 폼 연결' },
        l: { tier: 'advanced', lo: 390000, hi: 490000, days: [7, 10], rev: 3, name: '원페이지 랜딩', en: 'PREMIUM', sub: '폼·예약 연동 포함 맞춤 구성' }
      }
    },
    webbundle: {
      label: '자동화 + 전용 웹 폼',
      task: '웹 랜딩·전용 폼',
      scaleLegend: '결합 범위',
      scaleKey: '결합 범위',
      scaleLabels: { s: '기본 구성', m: '앱 1~2개 연동', l: '앱 3개 이상 연동' },
      cells: {
        s: { tier: 'advanced', lo: 390000, hi: 590000, days: [7, 10], rev: [2, 3], name: '결합 패키지', en: 'STANDARD', sub: '웹 폼 + 구글시트 + AI 답장 초안' },
        m: { tier: 'advanced', lo: 590000, hi: 790000, days: [10, 14], rev: 3, name: '결합 패키지', en: 'DELUXE', sub: '기본 구성 + 앱 1~2개 연동' },
        l: { tier: 'advanced', lo: 790000, hi: null, days: [14, 20], rev: 3, custom: true, name: '결합 패키지', en: 'PREMIUM', sub: '기본 구성 + 앱 3개 이상 맞춤 설계' }
      }
    }
  };
  var SCALE_LABELS = { s: '1~2개', m: '3~5개', l: '6개 이상' };
  var RUSH_LABELS = { normal: '일반(표준)', rush: '급행(우선 제작)' };

  function scaleConfig() {
    var t = CALC_TYPES[calc.type] || {};
    return {
      legend: t.scaleLegend || '연동 앱·파일 수',
      prefix: t.scaleKey ? t.scaleKey + ': ' : '연동 앱/파일: ',
      labels: t.scaleLabels || SCALE_LABELS
    };
  }

  var calc = { type: 'settlement', scale: 's', rush: 'normal' };

  function calcRush(lo, hi, days) {
    // 급행(우선 제작): 금액 +20~30%, 기간 약 40% 단축 기준의 참고 범위
    var rLo = Math.ceil(lo * 1.2 / 10000) * 10000;
    var rHi = hi === null ? null : Math.ceil(hi * 1.3 / 10000) * 10000;
    var a = Math.max(1, Math.round(days[0] * 0.6));
    var b = Math.max(a, Math.round(days[1] * 0.6));
    return { lo: rLo, hi: rHi, days: [a, b] };
  }
  function rangeText(lo, hi) {
    if (hi === null) return fmtNum(lo) + '원~';
    if (lo === hi) return fmtNum(lo) + '원';
    return fmtNum(lo) + '~' + fmtNum(hi) + '원';
  }
  function daysText(days) {
    if (days[0] === 0 && days[1] === 0) return '즉시 다운로드';
    return days[0] === days[1] ? days[0] + '일' : days[0] + '~' + days[1] + '일';
  }
  function revText(rev) {
    if (typeof rev === 'string') return rev;
    if (Array.isArray(rev)) return '수정 ' + rev[0] + '~' + rev[1] + '회';
    return '수정 ' + rev + '회';
  }

  function calcState() {
    var t = CALC_TYPES[calc.type];
    var cell = t.cells[calc.scale];
    var meta = CALC_TIER_META[cell.tier];
    var instant = !!cell.instant; // 디지털 템플릿(즉시 다운로드)은 급행 선택이 적용되지 않습니다.
    var rush = !instant && calc.rush === 'rush';
    var r = rush ? calcRush(cell.lo, cell.hi, cell.days) : { lo: cell.lo, hi: cell.hi, days: cell.days };
    return {
      typeDef: t,
      cell: cell,
      tier: cell.tier,
      instant: instant,
      name: cell.name || meta.name,
      en: cell.en || meta.en,
      sub: cell.sub || (cell.custom ? 'n8n·Make 맞춤 설계 · 범위 협의' : meta.sub),
      price: rangeText(r.lo, r.hi),
      days: daysText(r.days),
      rev: revText(cell.rev),
      rush: rush
    };
  }

  function updateCalc() {
    var st = calcState();
    var tierEl = document.getElementById('calc-tier');
    var subEl = document.getElementById('calc-tier-sub');
    var badgeEl = document.getElementById('calc-badge');
    var priceEl = document.getElementById('calc-price');
    var daysEl = document.getElementById('calc-days');
    var revEl = document.getElementById('calc-rev');
    var rushNote = document.getElementById('calc-rush-note');
    var box = $('.calc-result');
    var scaleLegend = document.getElementById('calc-scale-legend');
    var sc = scaleConfig();
    if (tierEl) tierEl.textContent = st.name;
    if (subEl) subEl.textContent = st.sub;
    if (badgeEl) badgeEl.textContent = st.en;
    if (priceEl) priceEl.textContent = st.price;
    if (daysEl) daysEl.textContent = st.days;
    if (revEl) revEl.textContent = st.rev;
    if (scaleLegend) scaleLegend.textContent = sc.legend;
    $all('.calc-opt[data-calc="scale"]').forEach(function (b) {
      b.textContent = sc.labels[b.getAttribute('data-value')];
    });
    $all('.calc-opt[data-calc="rush"]').forEach(function (b) {
      b.disabled = !!st.instant;
    });
    if (rushNote) {
      if (st.instant) {
        rushNote.hidden = false;
        rushNote.textContent = '디지털 템플릿은 결제 후 즉시 다운로드되며, 급행(우선 제작) 선택은 적용되지 않습니다';
      } else if (st.rush) {
        rushNote.hidden = false;
        rushNote.textContent = '급행(우선 제작) 기준 · 금액 +20~30% · 기간 약 40% 단축을 반영한 추정입니다';
      } else {
        rushNote.hidden = true;
        rushNote.textContent = '';
      }
    }
    if (box) box.setAttribute('data-tier', st.tier);
  }

  // v0.5.0: 계산기 → diagnostic.html 쿼리스트링 자동 전달 (?task=&tool=&time=&note=)
  var CALC_TOOLS = {
    settlement: ['스마트스토어·쿠팡', '엑셀'],
    inquiry: ['메일', '구글시트'],
    dashboard: ['스마트스토어·쿠팡', '엑셀'],
    integration: ['n8n·Make'],
    landing: ['아직 없음'],
    webbundle: ['n8n·Make']
  };

  function calcApply() {
    var st = calcState();
    var sc = scaleConfig();
    var scaleLabel = sc.labels[calc.scale];
    var line = '[계산기] 업무: ' + st.typeDef.label + ' · ' + sc.prefix + scaleLabel +
      ' · 일정: ' + RUSH_LABELS[calc.rush] + ' · 추천: ' + st.name + (st.en ? ' ' + st.en : '') +
      ' · 예상 ' + st.price + ' / ' + st.days + ' (참고용 추정)';
    var tools = (CALC_TOOLS[calc.type] || []).join(',');
    var qs = new URLSearchParams();
    qs.set('task', st.typeDef.task);
    if (tools) qs.set('tool', tools);
    qs.set('time', RUSH_LABELS[calc.rush]);
    qs.set('note', line);
    window.location.href = 'diagnostic.html?' + qs.toString();
    return line;
  }

  var calcOpts = $all('.calc-opt');
  if (calcOpts.length) {
    calcOpts.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var group = btn.getAttribute('data-calc');
        var value = btn.getAttribute('data-value');
        calc[group] = value;
        calcOpts.forEach(function (other) {
          if (other.getAttribute('data-calc') !== group) return;
          var on = other === btn;
          other.classList.toggle('is-active', on);
          other.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        updateCalc();
      });
    });
    updateCalc();
    var applyBtn = document.getElementById('calc-apply');
    if (applyBtn) applyBtn.addEventListener('click', calcApply);
  }

  /* ======================================================================
     3. Lightbox (demo image zoom) — ESC / × / backdrop close
     ====================================================================== */
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightbox-img');
  var lbCaption = document.getElementById('lightbox-caption');
  var lbStage = document.getElementById('lightbox-stage');
  var lbZoom = document.getElementById('lightbox-zoom');
  var lbClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;
  var lbLastFocus = null;

  function setZoom(on) {
    if (!lbStage || !lbZoom) return;
    lbStage.classList.toggle('is-zoomed', on);
    lbZoom.setAttribute('aria-pressed', on ? 'true' : 'false');
    lbZoom.textContent = on ? '원래 크기' : '확대';
  }
  function openLightbox(btn) {
    if (!lightbox || !lbImg) return;
    lbLastFocus = btn;
    lbImg.src = btn.getAttribute('data-src') || '';
    lbImg.alt = btn.getAttribute('data-alt') || '';
    if (lbCaption) lbCaption.textContent = btn.getAttribute('data-caption') || '';
    setZoom(false);
    lightbox.hidden = false;
    doc.documentElement.classList.add('no-scroll');
    doc.body.classList.add('no-scroll');
    lightbox.classList.add('is-open');
    if (lbClose) lbClose.focus();
  }
  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    lightbox.classList.remove('is-open');
    doc.documentElement.classList.remove('no-scroll');
    doc.body.classList.remove('no-scroll');
    setZoom(false);
    if (lbLastFocus && typeof lbLastFocus.focus === 'function') lbLastFocus.focus();
    lbLastFocus = null;
  }
  if (lightbox) {
    doc.addEventListener('click', function (e) {
      var trigger = e.target.closest ? e.target.closest('[data-lightbox]') : null;
      if (trigger) {
        e.preventDefault();
        openLightbox(trigger);
        return;
      }
      if (lightbox.hidden) return;
      if (e.target.closest('[data-lightbox-close]')) {
        e.preventDefault();
        closeLightbox();
      }
    });
    if (lbZoom) lbZoom.addEventListener('click', function () { setZoom(!lbStage.classList.contains('is-zoomed')); });
    if (lbStage) lbStage.addEventListener('click', function (e) {
      if (e.target && e.target.id === 'lightbox-img') setZoom(!lbStage.classList.contains('is-zoomed'));
    });
    doc.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') { closeLightbox(); return; }
      if (e.key === 'Tab') {
        // keep focus inside the dialog (zoom button ↔ close button)
        var focusables = [lbZoom, lbClose].filter(Boolean);
        if (!focusables.length) return;
        var idx = focusables.indexOf(doc.activeElement);
        e.preventDefault();
        var next = e.shiftKey ? (idx <= 0 ? focusables.length - 1 : idx - 1) : (idx + 1) % focusables.length;
        focusables[next].focus();
      }
    });
  }

  /* ======================================================================
     3-B. Video modal (v0.4.3 — youtube-nocookie lazy embed, click to load)
     ====================================================================== */
  var vmodal = document.getElementById('video-modal');
  var vstage = document.getElementById('video-modal-stage');
  var vtitle = document.getElementById('video-modal-title');
  var vLastFocus = null;

  function videoIdFromUrl(url) {
    var m = String(url || '').match(/(?:shorts\/|watch\?v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : '';
  }
  function openVideo(btn) {
    if (!vmodal || !vstage) return;
    var id = videoIdFromUrl(btn.getAttribute('data-video'));
    if (!id) return;
    vLastFocus = btn;
    if (vtitle) vtitle.textContent = btn.getAttribute('data-video-title') || '작동 영상';
    vstage.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id +
      '?autoplay=1&rel=0&playsinline=1&modestbranding=1" title="' +
      esc(btn.getAttribute('data-video-title') || '작동 영상') +
      '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe>';
    vmodal.hidden = false;
    doc.documentElement.classList.add('no-scroll');
    doc.body.classList.add('no-scroll');
    vmodal.classList.add('is-open');
    var vc = vmodal.querySelector('.video-modal-close');
    if (vc) vc.focus();
  }
  function closeVideo() {
    if (!vmodal || vmodal.hidden) return;
    vmodal.hidden = true;
    vmodal.classList.remove('is-open');
    if (vstage) vstage.innerHTML = '';
    doc.documentElement.classList.remove('no-scroll');
    doc.body.classList.remove('no-scroll');
    if (vLastFocus && typeof vLastFocus.focus === 'function') vLastFocus.focus();
    vLastFocus = null;
  }
  if (vmodal) {
    doc.addEventListener('click', function (e) {
      var trigger = e.target.closest ? e.target.closest('[data-video]') : null;
      if (trigger) {
        e.preventDefault();
        openVideo(trigger);
        return;
      }
      if (vmodal.hidden) return;
      if (e.target.closest('[data-video-close]')) {
        e.preventDefault();
        closeVideo();
      }
    });
    doc.addEventListener('keydown', function (e) {
      if (vmodal.hidden) return;
      if (e.key === 'Escape') closeVideo();
    });
  }

  /* ======================================================================
     4. Before / After example-flow toggle (#demos)
     ====================================================================== */
  var flowTabs = $all('.flow-tab');
  var flowPanels = $all('[data-flow-panel]');
  if (flowTabs.length && flowPanels.length) {
    flowTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var key = tab.getAttribute('data-flow');
        flowTabs.forEach(function (t) {
          var on = t === tab;
          t.classList.toggle('is-active', on);
          t.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        flowPanels.forEach(function (p) {
          p.hidden = p.getAttribute('data-flow-panel') !== key;
        });
      });
    });
  }

  /* ======================================================================
     5. Compact mobiles — collapsible pricing feature lists
     ====================================================================== */
  var priceMoreBtns = $all('[data-price-more]');
  var priceCards = $all('.price-card');
  if (priceCards.length) {
    // Desktop: all lists are always visible (CSS ignores is-open). ≤640px: collapsed by default,
    // expanded by the '포함 범위 보기' button — on desktop load the featured tier starts open.
    var isCompact = window.matchMedia && window.matchMedia('(max-width: 640px)').matches;
    priceCards.forEach(function (card) {
      if (!isCompact && card.classList.contains('price-card--featured')) card.classList.add('is-open');
      syncPriceMore(card);
    });
  }
  function syncPriceMore(card) {
    var btn = card.querySelector('[data-price-more]');
    if (!btn) return;
    var open = card.classList.contains('is-open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    var label = btn.querySelector('.price-more-text');
    if (label) label.textContent = open ? '포함 범위 접기' : '포함 범위 보기';
  }
  priceMoreBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.closest('.price-card');
      if (!card) return;
      card.classList.toggle('is-open');
      syncPriceMore(card);
    });
  });

  /* ======================================================================
     6. Scroll progress hairline + header state + nav scroll-spy
     ====================================================================== */
  var header = $('.site-header');
  var progressBar = document.getElementById('scroll-progress-bar');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
    if (progressBar) {
      var docEl = doc.documentElement;
      var max = docEl.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progressBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('load', onScroll);
  onScroll();

  var spyLinks = $all('.nav-link[data-spy]');
  if (spyLinks.length) {
    var spyPairs = spyLinks.map(function (link) {
      return { link: link, section: document.getElementById(link.getAttribute('data-spy')) };
    }).filter(function (p) { return p.section; });
    var spy = function () {
      var mark = window.scrollY + (header ? header.offsetHeight : 72) + 80;
      var current = null;
      spyPairs.forEach(function (p) {
        if (p.section.getBoundingClientRect().top + window.scrollY <= mark) current = p.link;
      });
      spyLinks.forEach(function (link) { link.classList.toggle('is-active', link === current); });
    };
    window.addEventListener('scroll', spy, { passive: true });
    window.addEventListener('resize', spy);
    spy();
  }

  /* ======================================================================
     7. Mobile menu
     ====================================================================== */
  var toggle = $('.menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  if (toggle && mobileMenu) {
    var closeMenu = function () {
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '메뉴 열기');
      mobileMenu.classList.remove('is-open');
    };
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      mobileMenu.classList.toggle('is-open', open);
    });
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeMenu);
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        closeMenu();
        toggle.focus();
      }
    });
  }

  /* ======================================================================
     8. Reveal on scroll (progressive enhancement — runs after catalog render)
     ====================================================================== */
  var revealEls = $all('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    doc.documentElement.classList.add('has-io');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    revealEls.forEach(function (el) { io.observe(el); });
    window.addEventListener('beforeprint', function () {
      revealEls.forEach(function (el) { el.classList.add('in'); });
    });
  }
  // Filtered-in cards should never stay hidden by the reveal animation
  window.addEventListener('beforeprint', function () {
    $all('.catalog-card').forEach(function (c) { c.classList.add('in'); });
  });

  /* ======================================================================
     9. FAQ accordion
     ====================================================================== */
  var faqItems = $all('.faq-item');
  faqItems.forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    var panel = item.querySelector('.faq-a');
    if (!btn || !panel) return;
    var panelId = panel.id;
    btn.setAttribute('aria-controls', panelId);
    btn.addEventListener('click', function () {
      var willOpen = !item.classList.contains('is-open');
      faqItems.forEach(function (other) {
        if (other === item) return;
        other.classList.remove('is-open');
        var ob = other.querySelector('.faq-q');
        if (ob) ob.setAttribute('aria-expanded', 'false');
      });
      item.classList.toggle('is-open', willOpen);
      btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });
  });

  /* ======================================================================
     10. Free diagnostic form → Google Forms 접수
         (BY joonoo 무료 1차 진단 접수 · 응답은 연결된 구글시트에 저장 + 담당자 메일 알림)
     ====================================================================== */
  var DIAG_FORM = {
    endpoint: 'https://docs.google.com/forms/d/e/1FAIpQLSdohZ1XnnqeCSHwue47d6sMKSYGPpNtVh5XqxM44wKMlfBy1A/formResponse',
    viewUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdohZ1XnnqeCSHwue47d6sMKSYGPpNtVh5XqxM44wKMlfBy1A/viewform',
    entries: {
      task: 'entry.262110039',
      tools: 'entry.1361946082',
      hours: 'entry.787877072',
      memo: 'entry.860157395',
      // v0.4.5: Q5 회신받을 이메일 또는 연락처 (Google Form 단답형 · 필수)
      contact: 'entry.92299928'
    }
  };
  var form = document.getElementById('diagnostic-form');
  var result = document.getElementById('diag-result');
  var hint = document.getElementById('form-hint');
  if (form && result) {
    var submitBtn = form.querySelector('[type="submit"]');
    var submitLabel = submitBtn ? submitBtn.innerHTML : '';
    var sending = false;
    var resetBtn = result.querySelector('[data-reset]');
    var buildResult = function () {
      var task = form.querySelector('input[name="task"]:checked');
      var tools = $all('input[name="tools"]:checked', form).map(function (i) { return i.value; });
      var hours = form.querySelector('#field-hours');
      var contact = form.querySelector('#field-contact');
      var memo = form.querySelector('#field-memo');

      result.querySelector('[data-out="task"]').textContent = task ? task.value : '—';
      result.querySelector('[data-out="tools"]').textContent = tools.length ? tools.join(', ') : '선택 없음';
      result.querySelector('[data-out="hours"]').textContent = hours && hours.value ? hours.options[hours.selectedIndex].text : '선택 없음';
      result.querySelector('[data-out="contact"]').textContent = contact && contact.value.trim() ? contact.value.trim() : '—';
      result.querySelector('[data-out="memo"]').textContent = memo && memo.value.trim() ? memo.value.trim() : '입력 없음';
    };

    var setSending = function (on) {
      sending = on;
      if (!submitBtn) return;
      submitBtn.disabled = on;
      submitBtn.innerHTML = on ? '접수 중…' : submitLabel;
    };

    var showFallback = function () {
      if (!hint) return;
      hint.innerHTML = '전송이 되지 않았습니다. 잠시 후 다시 시도하시거나 <a href="' + DIAG_FORM.viewUrl + '" target="_blank" rel="noopener noreferrer">Google 설문지로 직접 보내 주세요</a>.';
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sending) return;
      var task = form.querySelector('input[name="task"]:checked');
      if (!task) {
        hint.textContent = '업무 유형을 하나 선택해 주세요.';
        var first = form.querySelector('input[name="task"]');
        if (first) first.focus();
        return;
      }
      var contactInput = form.querySelector('#field-contact');
      var contactText = contactInput ? contactInput.value.trim() : '';
      if (!contactText) {
        hint.textContent = '회신받을 이메일 또는 연락처를 입력해 주세요.';
        if (contactInput) { contactInput.classList.add('is-invalid'); contactInput.focus(); }
        return;
      }
      if (contactInput) contactInput.classList.remove('is-invalid');
      var tools = $all('input[name="tools"]:checked', form).map(function (i) { return i.value; });
      var hours = form.querySelector('#field-hours');
      var memo = form.querySelector('#field-memo');
      var memoText = memo ? memo.value.trim() : '';

      hint.textContent = '';
      buildResult();
      setSending(true);

      var body = new URLSearchParams();
      body.append(DIAG_FORM.entries.task, task.value);
      tools.forEach(function (t) { body.append(DIAG_FORM.entries.tools, t); });
      if (hours && hours.value) body.append(DIAG_FORM.entries.hours, hours.value);
      if (memoText) body.append(DIAG_FORM.entries.memo, memoText);
      body.append(DIAG_FORM.entries.contact, contactText);

      fetch(DIAG_FORM.endpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: body.toString()
      }).then(function () {
        // no-cors 요청은 응답 내용을 읽을 수 없으므로(opaque) 요청 완료 시점에 접수 완료 화면을 보여 준다.
        setSending(false);
        result.classList.add('is-shown');
        result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'diagnostic_submit', {
            task: task.value,
            tools: tools.join(', '),
            hours: hours && hours.value ? hours.value : '',
            has_memo: memoText ? 'yes' : 'no',
            has_contact: 'yes',
            transport_type: 'beacon'
          });
        }
      }).catch(function () {
        setSending(false);
        showFallback();
      });
    });

    form.querySelectorAll('input[name="task"]').forEach(function (input) {
      input.addEventListener('change', function () { if (hint) hint.textContent = ''; });
    });

    var contactField = form.querySelector('#field-contact');
    if (contactField) {
      contactField.addEventListener('input', function () {
        contactField.classList.remove('is-invalid');
        if (hint) hint.textContent = '';
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        result.classList.remove('is-shown');
        if (hint) hint.textContent = '';
        setSending(false);
        var first = form.querySelector('input[name="task"]');
        if (first) first.focus();
      });
    }
  }

  /* ======================================================================
     10-B. v0.5.0 — diagnostic.html 쿼리스트링 프리필
           (?task=...&tool=...&time=...&note=... → Q1·Q2·Q3·Q4 자동 채움)
     ====================================================================== */
  if (form) {
    try {
      var qp = new URLSearchParams(window.location.search);
      var qTask = (qp.get('task') || '').trim();
      var qTool = (qp.get('tool') || '').trim();
      var qTime = (qp.get('time') || '').trim();
      var qNote = (qp.get('note') || '').trim();
      if (qTask || qTool || qTime || qNote) {
        var prefilled = [];
        if (qTask) {
          $all('input[name="task"]', form).forEach(function (r) {
            if (r.value === qTask) r.checked = true;
          });
          prefilled.push(['업무 유형', qTask]);
        }
        if (qTool) {
          var toolList = qTool.split(',').map(function (t) { return t.trim(); }).filter(Boolean);
          var matchedTools = [];
          $all('input[name="tools"]', form).forEach(function (c) {
            if (toolList.indexOf(c.value) !== -1) { c.checked = true; matchedTools.push(c.value); }
          });
          if (matchedTools.length) prefilled.push(['사용 도구', matchedTools.join(', ')]);
        }
        if (qTime) {
          var hoursSel = form.querySelector('#field-hours');
          var matchedTime = false;
          if (hoursSel) {
            $all('option', hoursSel).forEach(function (o) { if (o.value === qTime) matchedTime = true; });
            if (matchedTime) hoursSel.value = qTime;
          }
          prefilled.push(['희망 일정', qTime + (matchedTime ? '' : ' (계산기 선택값)')]);
        }
        if (qNote) {
          var memoEl = form.querySelector('#field-memo');
          if (memoEl) {
            var cur = memoEl.value.trim();
            if (!cur || cur.indexOf('[계산기]') === 0) memoEl.value = qNote;
            else memoEl.value = cur + '\n' + qNote;
            memoEl.dispatchEvent(new Event('input', { bubbles: true }));
          }
          prefilled.push(['계산기 메모', qNote]);
        }
        var banner = document.getElementById('prefill-banner');
        var listEl = document.getElementById('prefill-list');
        if (banner && listEl) {
          listEl.innerHTML = prefilled.map(function (pair) {
            return '<li><strong>' + esc(pair[0]) + '</strong><span>' + esc(pair[1]) + '</span></li>';
          }).join('');
          banner.hidden = false;
        }
        var cardEl = document.getElementById('diag-card');
        if (cardEl) {
          cardEl.classList.add('is-flash');
          window.setTimeout(function () { cardEl.classList.remove('is-flash'); }, 2400);
        }
      }
    } catch (err) { /* URLSearchParams 미지원 환경은 무시 */ }
  }

  /* ======================================================================
     11. GA4 — 크몽 안전결제 버튼 클릭 이벤트 (kmong_click)
     ====================================================================== */
  doc.addEventListener('click', function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a[href*="kmong.com"]') : null;
    if (!link || typeof window.gtag !== 'function') return;
    var card = link.closest('[data-id]');
    var params = {
      link_url: link.href,
      link_text: (link.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 100),
      transport_type: 'beacon'
    };
    if (card) params.item_id = card.getAttribute('data-id');
    window.gtag('event', 'kmong_click', params);
  });

  /* ======================================================================
     12. v0.4.5 — Mobile sticky CTA bar: hide while #diagnostic is in view
         (<= 768px only; desktop bar is display:none via styles.css)
     ====================================================================== */
  var ctaBar = document.getElementById('mobile-cta-bar');
  var diagSection = document.getElementById('diagnostic');
  if (ctaBar && diagSection && 'IntersectionObserver' in window) {
    var ctaObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        ctaBar.classList.toggle('is-hidden', entry.isIntersecting);
      });
    }, { threshold: 0.08 });
    ctaObserver.observe(diagSection);
  }
})();
