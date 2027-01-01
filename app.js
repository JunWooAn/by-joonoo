/* BY joonoo — JN site v2.4.0 local interactions (no network, no storage) */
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

  var SITE = 'https://junwooan.github.io/by-joonoo/';
  var CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';
  var ARROW = '<span aria-hidden="true">→</span>';
  var ITEMS = Array.isArray(window.JN_CATALOG) ? window.JN_CATALOG.slice() : [];
  var CATEGORIES = Array.isArray(window.JN_CATEGORIES) ? window.JN_CATEGORIES.slice() : [{ key: 'all', label: '전체' }];
  var POLICY = window.JN_POLICY || {};

  var STATUS_META = {
    live: { label: '판매중', cls: 'status--live' },
    review: { label: '승인 대기 · 심사 중', cls: 'status--review' }
  };

  function statusPill(item) {
    var m = STATUS_META[item.status] || STATUS_META.live;
    return '<span class="status ' + m.cls + '">' + m.label + '</span>';
  }
  function productHref(item) { return 'product.html?id=' + encodeURIComponent(item.id); }
  function inquiryHref(item) {
    var qs = new URLSearchParams();
    if (item.inquiryTask) qs.set('task', item.inquiryTask);
    qs.set('note', item.inquiryNote || ('문의: ' + item.name));
    return 'diagnostic.html?' + qs.toString();
  }
  function byId(id) {
    for (var i = 0; i < ITEMS.length; i++) if (ITEMS[i].id === id) return ITEMS[i];
    return null;
  }
  function windowFrame(item) {
    var badge = esc(item.demoBadge || '가상 샘플 데이터');
    var title = esc(item.name);
    var body;
    if (item.image) {
      var img = '<img src="' + esc(item.image) + '" width="' + (item.imageWidth || 1600) + '" height="' + (item.imageHeight || 1000) + '" loading="lazy" decoding="async" alt="' + esc(item.imageAlt || item.name) + '">';
      var shot = '<button type="button" class="shot-btn" data-lightbox data-src="' + esc(item.image) + '" data-caption="' + esc(item.caption || item.name) + '" data-alt="' + esc(item.imageAlt || item.name) + '" aria-label="' + title + ' 화면 크게 보기">' + img + '<span class="shot-btn-label" aria-hidden="true">크게 보기 ↗</span></button>';
      body = '<div class="window-body">' + shot + '</div>';
    } else {
      body = '<div class="window-body"><div class="window-placeholder"><strong>' + title + '</strong><span>크몽 승인을 기다리는 심사 중 상품입니다. 실제 화면은 승인 후 이 자리에 올립니다.</span></div></div>';
    }
    return '<div class="window">' +
      '<div class="window-bar">' +
        '<span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
        '<span class="window-url">' + esc(item.windowUrl || item.name) + '</span>' +
        '<span class="window-tag">' + (item.image ? badge : '심사 중') + '</span>' +
      '</div>' +
      body +
    '</div>' +
    (item.image ? '<p class="shot-tap-hint">눌러서 크게 보기</p>' : '') +
    (item.caption ? '<p class="shot-caption">' + esc(item.caption) + '</p>' : '');
  }

  /* ======================================================================
     1. Home — JN 10 미니 카드
     ====================================================================== */
  var homeGrid = document.getElementById('home-grid');
  if (homeGrid && ITEMS.length) {
    homeGrid.innerHTML = ITEMS.map(function (item) {
      return '<a class="mini-card" href="' + productHref(item) + '" data-id="' + esc(item.id) + '">' +
        '<div class="mini-top"><span class="mini-kind">' + esc(item.kind || '') + '</span>' + statusPill(item) + '</div>' +
        '<h3>' + esc(item.name) + '</h3>' +
        '<p class="mini-tagline">' + esc(item.tagline) + '</p>' +
        '<div class="mini-foot">' +
          '<div class="mini-price"><small>시작가</small><strong>' + esc(item.priceFrom) + '</strong></div>' +
          '<span class="mini-more">자세히 보기 →</span>' +
        '</div>' +
      '</a>';
    }).join('');
  }

  /* ======================================================================
     2. Solutions — 필터 + 10종 카드 + 비교표
     ====================================================================== */
  var grid = document.getElementById('catalog-grid');
  var compareRows = document.getElementById('compare-rows');
  var filterTabs = $all('.filter-tab');
  var catalogCount = document.getElementById('catalog-count');
  var activeFilter = 'all';
  var HAS_LIGHTBOX = !!document.getElementById('lightbox');

  function catalogCardHtml(item) {
    var media = '';
    if (item.image) {
      var badge = esc(item.demoBadge || '가상 샘플 데이터');
      media = '<div class="p-card-media">' +
        '<img src="' + esc(item.image) + '" width="' + (item.imageWidth || 1600) + '" height="' + (item.imageHeight || 1000) + '" loading="lazy" decoding="async" alt="' + esc(item.imageAlt || item.name) + '">' +
        '<span class="p-card-badge">' + badge + '</span>' +
      '</div>';
    } else {
      media = '<div class="p-card-media p-card-media--placeholder">' +
        '<span class="p-card-badge">크몽 심사 중</span>' +
        '<p>승인 후 실제 화면과 사례를 이 자리에 올립니다.</p>' +
      '</div>';
    }
    var tiers = (item.tiers || []).map(function (t) {
      return '<div><span>' + esc(t.label) + '</span><strong>' + esc(t.price) + '</strong></div>';
    }).join('');
    var actions = '<a class="btn btn-primary btn-sm" href="' + productHref(item) + '">자세히 보기 ' + ARROW + '</a>';
    if (item.status === 'live' && item.kmongUrl) {
      actions += '<a class="btn btn-ghost btn-sm" href="' + esc(item.kmongUrl) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(item.name) + ' — 크몽 안전결제 바로가기 (새 탭)">크몽 안전결제 <span aria-hidden="true">↗</span></a>';
    } else {
      actions += '<a class="btn btn-ghost btn-sm" href="' + esc(inquiryHref(item)) + '" aria-label="' + esc(item.name) + ' — 무료 1차 진단으로 먼저 문의">무료 1차 진단으로 먼저 문의 ' + ARROW + '</a>';
      if (item.externalLinks && item.externalLinks.length) {
        actions += '<a class="btn btn-ghost btn-sm" href="' + esc(item.externalLinks[0].url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(item.name) + ' — ' + esc(item.externalLinks[0].label) + ' (새 탭)">' + esc(item.externalLinks[0].label) + ' <span aria-hidden="true">↗</span></a>';
      }
    }
    var note = '';
    if (item.compareLine) {
      note += '<p class="p-card-note p-card-note--compare"><strong>구분</strong> — ' + esc(item.compareLine) + '</p>';
    }
    if (item.priceNote) {
      note += '<p class="p-card-note">' + esc(item.priceNote) + '</p>';
    }
    return '<article class="p-card" data-id="' + esc(item.id) + '" data-category="' + esc(item.category) + '">' +
      media +
      '<div class="p-card-body">' +
        '<div class="p-card-top"><span class="p-card-kind">' + esc(item.kind || '') + ' · ' + esc(item.type || '') + '</span>' + statusPill(item) + '</div>' +
        '<h3>' + esc(item.name) + '</h3>' +
        '<p class="p-card-tagline">' + esc(item.tagline) + '</p>' +
        '<div class="tier-mini" aria-label="' + esc(item.name) + ' 3단 가격">' + tiers + '</div>' +
        '<div class="p-card-actions">' + actions + '</div>' +
        note +
      '</div>' +
    '</article>';
  }

  function compareRowHtml(item) {
    var buy = statusPill(item);
    if (item.status === 'live' && item.kmongUrl) {
      buy += '<a class="link" href="' + esc(item.kmongUrl) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(item.name) + ' — 크몽 안전결제 바로가기 (새 탭)">크몽 안전결제 <span aria-hidden="true">↗</span></a>';
    } else {
      buy += '<a class="link" href="' + esc(inquiryHref(item)) + '">무료 1차 진단으로 먼저 문의 ' + ARROW + '</a>';
      if (item.externalLinks && item.externalLinks.length) {
        buy += '<a class="link" href="' + esc(item.externalLinks[0].url) + '" target="_blank" rel="noopener noreferrer">' + esc(item.externalLinks[0].label) + ' <span aria-hidden="true">↗</span></a>';
      }
    }
    return '<tr data-id="' + esc(item.id) + '" data-category="' + esc(item.category) + '">' +
      '<td data-label="제품"><div><a class="ct-name" href="' + productHref(item) + '">' + esc(item.name) + '</a><span class="ct-kind">' + esc(item.kind || '') + ' · ' + esc(item.type || '') + '</span></div></td>' +
      '<td data-label="무엇을 하나"><div>' + esc(item.outcome) + '</div></td>' +
      '<td data-label="이런 분께"><div>' + esc(item.audience) + '</div></td>' +
      '<td data-label="시작가"><div><span class="ct-price">' + esc(item.priceFrom) + '</span></div></td>' +
      '<td data-label="구매 방법"><div class="ct-buy">' + buy + '</div></td>' +
    '</tr>';
  }

  function renderCompare() {
    if (!compareRows) return;
    compareRows.innerHTML = ITEMS.map(compareRowHtml).join('');
  }

  function renderCatalog() {
    if (!grid) return;
    grid.innerHTML = ITEMS.map(catalogCardHtml).join('');
    filterTabs.forEach(function (tab) {
      var key = tab.getAttribute('data-filter');
      var count = key === 'all' ? ITEMS.length : ITEMS.filter(function (it) { return it.category === key; }).length;
      var slot = tab.querySelector('.tab-count');
      if (slot) slot.textContent = count;
    });
  }

  function applyFilter(key) {
    if (!grid) return;
    activeFilter = key;
    filterTabs.forEach(function (tab) {
      var on = tab.getAttribute('data-filter') === key;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var cards = $all('.p-card', grid);
    var shown = 0;
    cards.forEach(function (card) {
      var match = key === 'all' || card.getAttribute('data-category') === key;
      card.hidden = !match;
      if (match) shown++;
    });
    if (catalogCount) {
      var label = '전체';
      CATEGORIES.forEach(function (c) { if (c.key === key) label = c.label; });
      catalogCount.textContent = label + ' · ' + shown + '개';
    }
  }

  renderCompare();
  if (grid) {
    renderCatalog();
    filterTabs.forEach(function (tab) {
      tab.addEventListener('click', function () { applyFilter(tab.getAttribute('data-filter')); });
    });
    applyFilter('all');
  }

  /* ======================================================================
     3. Guide — JN 10종 3단계 사용법 카드
     ====================================================================== */
  var useGrid = document.getElementById('use-grid');
  if (useGrid && ITEMS.length) {
    useGrid.innerHTML = ITEMS.map(function (item) {
      var steps = (item.steps || []).map(function (s, i) {
        return '<li><span class="use-num">' + (i + 1) + '</span><div><strong>' + esc(s.t) + '</strong><span class="desc">' + esc(s.d) + '</span></div></li>';
      }).join('');
      return '<article class="use-card" data-id="' + esc(item.id) + '">' +
        '<div class="use-top">' + statusPill(item) + '<span class="use-kind">' + esc(item.kind || '') + ' · ' + esc(item.type || '') + '</span></div>' +
        '<h3>' + esc(item.name) + '</h3>' +
        '<p class="use-tagline">' + esc(item.tagline) + '</p>' +
        '<ol class="use-steps">' + steps + '</ol>' +
        '<p class="use-note"><strong>동봉 가이드</strong> · ' + esc(item.guide || '') + '</p>' +
        '<a class="text-link" href="' + productHref(item) + '">제품 상세 보기 ' + ARROW + '</a>' +
      '</article>';
    }).join('');
  }

  /* ======================================================================
     4. Product detail — product.html?id=...
     ====================================================================== */
  var productRoot = document.getElementById('product-root');
  if (productRoot) {
    var params = new URLSearchParams(window.location.search);
    var pid = (params.get('id') || '').trim();
    var product = pid ? byId(pid) : (ITEMS[0] || null);
    if (!product) {
      productRoot.innerHTML = '<div class="product-missing">' +
        '<p class="eyebrow">JN Product</p>' +
        '<h1>제품을 찾을 수 없습니다</h1>' +
        '<p>주소의 제품 번호가 올바르지 않습니다. JN 10종 목록에서 다시 선택해 주세요.</p>' +
        '<div class="other-grid" style="justify-content:center">' + ITEMS.map(function (it) {
          return '<a class="other-chip" href="' + productHref(it) + '">' + esc(it.name) + '</a>';
        }).join('') + '</div>' +
        '<p style="margin-top:24px"><a class="btn btn-primary" href="solutions.html">제품·가격 전체 보기 ' + ARROW + '</a></p>' +
      '</div>';
      document.title = '제품을 찾을 수 없습니다 — BY joonoo';
    } else {
      renderProduct(product);
    }
  }

  function setMeta(selector, attr, value) {
    var el = doc.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  }

  function renderProduct(item) {
    var title = esc(item.name);
    var live = item.status === 'live' && item.kmongUrl;
    var primaryCta, secondaryCta;
    if (live) {
      primaryCta = '<a class="btn btn-primary btn-lg" href="' + esc(item.kmongUrl) + '" target="_blank" rel="noopener noreferrer" data-kmong aria-label="' + title + ' — 크몽 안전결제 바로가기 (새 탭)">크몽 안전결제 바로가기 <span aria-hidden="true">↗</span></a>';
      secondaryCta = '<a class="btn btn-ghost btn-lg" href="' + esc(inquiryHref(item)) + '">무료 1차 진단</a>';
    } else {
      primaryCta = '<a class="btn btn-primary btn-lg" href="' + esc(inquiryHref(item)) + '">무료 1차 진단으로 먼저 문의 ' + ARROW + '</a>';
      secondaryCta = '<a class="btn btn-ghost btn-lg" href="solutions.html">JN 10종 보기 ' + ARROW + '</a>';
    }

    var linkNote = '';
    if (item.compareLine) {
      linkNote += '<p class="product-meta product-meta--compare"><strong>상품 구분</strong> · ' + esc(item.compareLine) + '</p>';
    }
    if (Array.isArray(item.externalLinks) && item.externalLinks.length) {
      linkNote += '<p class="product-meta product-meta--links"><strong>바로가기</strong> · ' + item.externalLinks.map(function (l) {
        return '<a class="inline-link" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + ' <span aria-hidden="true">↗</span></a>';
      }).join(' · ') + (item.linksNote ? ' · ' + esc(item.linksNote) : '') + '</p>';
    }

    var media = windowFrame(item);
    var videoBtns = '';
    if (item.demoVideoUrl) {
      videoBtns = '<button type="button" class="btn btn-primary" data-video="' + esc(item.demoVideoUrl) + '" data-video-title="' + title + '" aria-label="' + title + ' 작동 영상 보기">▶ ' + esc(item.demoVideoLabel || '작동 영상 보기') + ' <span class="mono" style="font-size:12px;opacity:.75">' + esc(item.demoVideoDur || '') + '</span></button>';
    }

    var features = (item.features || []).map(function (f) {
      return '<li>' + CHECK_SVG + '<span>' + esc(f) + '</span></li>';
    }).join('');

    var tiers = (item.tiers || []).map(function (t) {
      return '<div class="tier-card">' +
        '<span class="tier-label">' + esc(t.label) + '</span>' +
        '<strong class="tier-price">' + esc(t.price) + '</strong>' +
        '<span class="tier-meta">' + esc(t.meta) + '</span>' +
      '</div>';
    }).join('');

    var tierNotes = '';
    if (item.priceNote) tierNotes += '<p class="tier-note">' + esc(item.priceNote) + '</p>';
    if (item.benefit) tierNotes += '<p class="tier-note tier-note--benefit">' + esc(item.benefit) + '</p>';
    if (POLICY.priceBasis) tierNotes += '<p class="tier-note"><strong>가격 기준</strong> — ' + esc(POLICY.priceBasis) + '</p>';
    tierNotes += '<p class="tier-note"><strong>안내</strong> — ' + esc(POLICY.disclaimer || '참고용 업무 도구이며 세무·회계·법무 자문이 아닙니다.') + '</p>';

    var scopeSection = '';
    var isCare = item.id === 'care';
    var isSuite = item.id === 'suite';
    var scopeIncList = item.scopeInclude || (isCare ? POLICY.scopeIncludeCare : (isSuite ? POLICY.scopeIncludeSuite : POLICY.scopeInclude));
    var scopeExcList = item.scopeExclude || (isCare ? POLICY.scopeExcludeCare : POLICY.scopeExclude);
    if (Array.isArray(scopeIncList) && Array.isArray(scopeExcList)) {
      var scopeInc = scopeIncList.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
      var scopeExc = scopeExcList.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
      var scopeNotes = [POLICY.supportNote, POLICY.taxNote, POLICY.privacyRetention ? '개인정보 보관: ' + POLICY.privacyRetention : ''].filter(Boolean).map(esc).join(' · ');
      scopeSection = '<section class="product-block" aria-labelledby="sec-scope">' +
        '<div class="product-block-head"><p class="eyebrow">Scope</p><h2 id="sec-scope">포함 / 포함되지 않음</h2></div>' +
        '<div class="scope-grid">' +
          '<div class="scope-box scope-box--in"><h3>포함</h3><ul>' + scopeInc + '</ul></div>' +
          '<div class="scope-box scope-box--out"><h3>포함되지 않음</h3><ul>' + scopeExc + '</ul></div>' +
        '</div>' +
        (scopeNotes ? '<p class="scope-note">' + scopeNotes + '</p>' : '') +
      '</section>';
    }

    var warrantyFull = (POLICY.warranty && POLICY.warranty.full) || '단품 6종(장부·오토주문·오토문의·마진레이더·미니봇·쇼룸) 14일 · 통합형 JN 스위트 30일 · 월 구독 JN 케어 30일 이용권';
    var warrantyExclude = (POLICY.warranty && POLICY.warranty.exclude) || '무상 보완 제외: 플랫폼 양식 변경 · 새 채널 추가 · 고객 파일 형식 변경 · 수정 횟수 초과(별도 견적) · 신규 기능 추가·문구/디자인 변경(별도 견적 또는 JN 케어 월 구독)';
    var warrantyBoundary = (POLICY.warranty && POLICY.warranty.boundary) || warrantyExclude;
    var warrantyMeta = '';
    if (item.warrantyText) {
      warrantyMeta = '<p class="product-meta product-meta--warranty"><strong>무상 보완·이용 안내</strong> · ' + esc(item.warrantyText) + '</p>';
    } else if (isCare) {
      warrantyMeta = '<p class="product-meta product-meta--warranty"><strong>이용 방식</strong> · 월 구독 상품(1개월 이용권 · 약정 없음) · 판매중 8종 무상 보완 기준: ' + esc(warrantyFull) + ' · JN 케어는 무상 보완 기간과 별개 · ' + esc(warrantyBoundary) + '</p>';
    } else if (isSuite) {
      warrantyMeta = '<p class="product-meta product-meta--warranty"><strong>무상 보완</strong> · ' + esc((POLICY.warranty && POLICY.warranty.suite) || '납품 후 30일 동일 오류 무상 수정') + ' (통합형 JN 스위트) · 판매중 8종 기준: ' + esc(warrantyFull) + ' · ' + esc(warrantyBoundary) + '</p>';
    } else {
      warrantyMeta = '<p class="product-meta product-meta--warranty"><strong>무상 보완</strong> · ' + esc((POLICY.warranty && POLICY.warranty.single) || '납품 후 14일 동일 오류 무상 수정') + ' (단품 6종 · 확정 범위 내 추가 비용 0원) · 판매중 8종 기준: ' + esc(warrantyFull) + ' · ' + esc(warrantyBoundary) + '</p>';
    }

    var steps = (item.steps || []).map(function (s, i) {
      return '<div class="step-card">' +
        '<span class="step-num">' + (i + 1) + '</span>' +
        '<h3>' + esc(s.t) + '</h3>' +
        '<p>' + esc(s.d) + '</p>' +
      '</div>';
    }).join('');

    var baSection = '';
    if (item.beforeAfter) {
      baSection = '<section class="product-block product-block--ba" aria-labelledby="sec-ba">' +
        '<div class="product-block-head"><p class="eyebrow">Before / After</p><h2 id="sec-ba">전후 비교 시연</h2></div>' +
        '<figure class="ba-figure">' +
          '<button type="button" class="shot-btn" data-lightbox data-src="' + esc(item.beforeAfter) + '" data-caption="' + esc(item.beforeAfterCaption || (item.name + ' 전후 비교 시연')) + '" data-alt="' + esc(item.beforeAfterAlt || item.name) + '" aria-label="' + title + ' 전후 비교 시연 이미지 크게 보기">' +
            '<img src="' + esc(item.beforeAfter) + '" width="1280" height="720" loading="lazy" decoding="async" alt="' + esc(item.beforeAfterAlt || item.name) + '">' +
            '<span class="shot-btn-label" aria-hidden="true">크게 보기 ↗</span>' +
          '</button>' +
          (item.beforeAfterCaption ? '<figcaption class="shot-caption">' + esc(item.beforeAfterCaption) + '</figcaption>' : '') +
        '</figure>' +
      '</section>';
    }

    var demoCopy = item.demoNote
      ? esc(item.demoNote)
      : (item.demoVideoUrl
        ? '스크린샷과 ' + esc(item.demoVideoDur || '') + ' 작동 영상은 가상 샘플 데이터로 실행한 결과이며 실제 고객 정보가 아닙니다. 버튼을 누르면 그때 영상만 불러옵니다.'
        : '스크린샷은 가상 샘플 데이터로 실행한 결과이며 실제 고객 정보가 아닙니다. 이 제품의 작동 영상은 준비 중이고, 무료 진단에서 실제 화면을 먼저 보여 드립니다.');
    var demoActions = videoBtns + '<a class="btn btn-ghost" href="solutions.html">다른 JN 제품 보기 ' + ARROW + '</a>';

    var others = ITEMS.map(function (it) {
      var cur = it.id === item.id;
      return '<a class="other-chip' + (cur ? ' is-current' : '') + '" href="' + productHref(it) + '"' + (cur ? ' aria-current="page"' : '') + '>' + esc(it.name) + '</a>';
    }).join('');

    productRoot.innerHTML =
      '<nav class="breadcrumb" aria-label="현재 위치">' +
        '<a href="index.html">홈</a><span aria-hidden="true">/</span>' +
        '<a href="solutions.html">제품·가격</a><span aria-hidden="true">/</span>' +
        '<span aria-current="page">' + title + '</span>' +
      '</nav>' +

      '<section class="product-hero" aria-labelledby="product-title">' +
        '<div class="product-copy">' +
          '<div class="product-tags">' + statusPill(item) + '<span class="product-kind">' + esc(item.kind || '') + ' · ' + esc(item.type || '') + '</span></div>' +
          '<h1 id="product-title">' + title + '</h1>' +
          '<p class="product-tagline">' + esc(item.tagline) + '</p>' +
          '<p class="product-sub">' + esc(item.subtitle) + '</p>' +
          '<div class="product-price-line"><span>시작가</span><strong>' + esc(item.priceFrom) + '</strong><span>· 3단 구성</span></div>' +
          '<div class="product-actions">' + primaryCta + secondaryCta + '</div>' +
          '<p class="product-meta"><strong>동봉 가이드</strong> · ' + esc(item.guide || '') + '</p>' +
          linkNote +
          warrantyMeta +
        '</div>' +
        '<div class="product-media">' + media + '</div>' +
      '</section>' +

      baSection +

      '<section class="product-block" aria-labelledby="sec-benefit">' +
        '<div class="product-block-head"><p class="eyebrow">Benefits</p><h2 id="sec-benefit">핵심 혜택</h2></div>' +
        '<div class="benefit-grid">' +
          '<div class="benefit-box"><span class="label">이렇게 바뀝니다</span><p>' + esc(item.outcome) + '</p></div>' +
          '<div class="benefit-box"><span class="label">이런 분께</span><p>' + esc(item.audience) + '</p></div>' +
        '</div>' +
        '<ul class="check-list">' + features + '</ul>' +
      '</section>' +

      scopeSection +

      '<section class="product-block" aria-labelledby="sec-price">' +
        '<div class="product-block-head"><p class="eyebrow">Pricing</p><h2 id="sec-price">3단 가격</h2></div>' +
        '<div class="tier-grid">' + tiers + '</div>' +
        (tierNotes ? '<div class="tier-notes">' + tierNotes + '</div>' : '') +
        '<div class="product-actions" style="margin-top:22px">' + primaryCta + '</div>' +
      '</section>' +

      '<section class="product-block" aria-labelledby="sec-steps">' +
        '<div class="product-block-head"><p class="eyebrow">How it works</p><h2 id="sec-steps">3단계 사용법</h2></div>' +
        '<div class="step-grid">' + steps + '</div>' +
      '</section>' +

      '<section class="product-block" aria-labelledby="sec-demo">' +
        '<div class="demo-box">' +
          '<div><h3 id="sec-demo">데모 안내</h3><p>' + demoCopy + '</p></div>' +
          '<div class="demo-box-actions">' + demoActions + '</div>' +
        '</div>' +
      '</section>' +

      '<section class="product-block" aria-labelledby="sec-other">' +
        '<div class="product-block-head"><p class="eyebrow">More JN</p><h2 id="sec-other">다른 JN 제품</h2></div>' +
        '<div class="other-grid">' + others + '</div>' +
      '</section>' +

      '<section class="product-block" style="border-top:0;padding-top:0">' +
        '<div class="cta-band">' +
          '<div><h2>어떤 JN 제품이 맞을지 모르겠다면,</h2><p>반복되는 일을 5개 항목으로 알려 주시면 가능 여부·포함 범위·금액·기간을 무료로 안내해 드립니다.</p></div>' +
          '<a class="btn btn-primary btn-lg" href="diagnostic.html">무료 1차 진단 신청 ' + ARROW + '</a>' +
        '</div>' +
      '</section>';

    // dynamic title / meta / JSON-LD
    document.title = item.name + ' — BY joonoo';
    var desc = item.tagline + ' · ' + item.name + ' 시작가 ' + item.priceFrom;
    setMeta('meta[name="description"]', 'content', desc);
    setMeta('meta[property="og:title"]', 'content', item.name + ' — BY joonoo');
    setMeta('meta[property="og:description"]', 'content', desc);
    setMeta('meta[name="twitter:title"]', 'content', item.name + ' — BY joonoo');
    setMeta('meta[name="twitter:description"]', 'content', desc);
    var canon = SITE + 'product.html?id=' + encodeURIComponent(item.id);
    setMeta('link[rel="canonical"]', 'href', canon);
    setMeta('meta[property="og:url"]', 'content', canon);
    var ogImage = SITE + (item.image || 'assets/og-image.png');
    setMeta('meta[property="og:image"]', 'content', ogImage);
    setMeta('meta[property="og:image:secure_url"]', 'content', ogImage);
    setMeta('meta[name="twitter:image"]', 'content', ogImage);

    var oldLd = document.getElementById('product-jsonld');
    if (oldLd && oldLd.parentNode) oldLd.parentNode.removeChild(oldLd);
    var ld = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      'name': item.name,
      'description': item.subtitle,
      'brand': { '@type': 'Brand', 'name': 'JN' },
      'image': ogImage,
      'offers': (item.tiers || []).map(function (t) {
        var o = {
          '@type': 'Offer',
          'name': item.name + ' ' + t.label,
          'price': String(parseInt(String(t.price).replace(/[^0-9]/g, ''), 10) || 0),
          'priceCurrency': 'KRW',
          'availability': live ? 'https://schema.org/InStock' : 'https://schema.org/PreOrder'
        };
        if (live) o.url = item.kmongUrl;
        return o;
      })
    };
    var script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'product-jsonld';
    script.textContent = JSON.stringify(ld);
    document.head.appendChild(script);
  }

  /* ======================================================================
     5. Lightbox (demo image zoom) — ESC / × / backdrop close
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
     6. Video modal (youtube-nocookie lazy embed, click to load)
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
     7. Header state + mobile menu
     ====================================================================== */
  var header = $('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('load', onScroll);
  onScroll();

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
     8. Reveal on scroll (progressive enhancement)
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

  /* ======================================================================
     9. Free diagnostic form → Google Forms 접수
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
      contact: 'entry.92299928'
    },
    /* Google Form Q1 선택지(객관식 8개)에 실제로 있는 값 — 사이트에 새로 추가한 칩(신규 2종 소재)은
       그대로 보내면 폼이 거부하므로 '기타'로 보내고 실제 선택값을 메모 앞에 붙여 접수한다. */
    taskOptions: ['정산·마진 정리', '문의·메일 정리', '반복 보고서·파일 취합', '손익·마진 대시보드', '엑셀·시트 자동화', 'n8n·Make 연동', '웹 랜딩·전용 폼', '기타']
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

      var taskInForm = DIAG_FORM.taskOptions.indexOf(task.value) !== -1;
      var formTask = taskInForm ? task.value : '기타';
      var formMemo = taskInForm ? memoText : ('[업무 유형] ' + task.value + (memoText ? '\n' + memoText : ''));

      var body = new URLSearchParams();
      body.append(DIAG_FORM.entries.task, formTask);
      tools.forEach(function (t) { body.append(DIAG_FORM.entries.tools, t); });
      if (hours && hours.value) body.append(DIAG_FORM.entries.hours, hours.value);
      if (formMemo) body.append(DIAG_FORM.entries.memo, formMemo);
      body.append(DIAG_FORM.entries.contact, contactText);

      fetch(DIAG_FORM.endpoint, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: body.toString()
      }).then(function () {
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
     10. diagnostic.html 쿼리스트링 프리필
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
          prefilled.push(['희망 일정', qTime]);
        }
        if (qNote) {
          var memoEl = form.querySelector('#field-memo');
          if (memoEl) {
            var cur = memoEl.value.trim();
            if (!cur) memoEl.value = qNote;
            else if (cur.indexOf(qNote) === -1) memoEl.value = cur + '\n' + qNote;
            memoEl.dispatchEvent(new Event('input', { bubbles: true }));
          }
          prefilled.push(['메모', qNote]);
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
})();
