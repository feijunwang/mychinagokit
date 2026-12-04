'use strict';

(() => {
  const STORAGE_KEY = 'chinagokit_ready_v1';
  const checklist = [
    ['Verify passport visa-free or 240h transit route', '../240-hour-transit-checker/', 'Check route'],
    ['Install offshore China travel eSIM at home (no VPN needed on cellular)', '../guides/best-china-esim/', 'eSIM guide'],
    ['Link foreign Visa/Mastercard in Alipay & verify passport', '../guides/alipay-wechat-pay-foreigners/', 'Payment guide'],
    ['Set up WeChat Pay as backup wallet', '../guides/alipay-wechat-pay-foreigners/', 'Payment guide'],
    ['Install Amap (Gaode) or Apple Maps + Trip.com', '../guides/best-apps-for-china-travel/', 'App guide'],
    ['Save offline Chinese hotel, taxi & food allergy PNG card', '../#cards', 'Get cards'],
    ['Check power bank has visible China 3C (CCC) mark for domestic flights', '../guides/china-power-bank-ccc-rules/', 'CCC rules'],
    ['Pre-book foreigner-friendly hotels & intercity bullet trains', '../guides/book-hotels-in-china-foreigners/', 'Booking guide']
  ];

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function field(labelText, options) {
    const label = el('label', undefined, 'field');
    label.append(el('span', labelText, 'field-label'));
    const select = el('select');
    for (const [value, text] of options) select.append(new Option(text, value));
    label.append(select);
    return [label, select];
  }

  function affiliateLink(key, fallbackHref, label, primary) {
    const link = el('a', label, primary ? 'button primary' : 'button secondary');
    const offer = globalThis.affiliates && globalThis.affiliates[key];
    link.href = offer && offer.url ? offer.url : fallbackHref;
    link.target = '_blank';
    link.rel = offer && offer.sponsored ? 'sponsored noopener' : 'noopener';
    return link;
  }

  function loadChecklist() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(saved) ? checklist.map((_, i) => saved[i] === true) : checklist.map(() => false);
    } catch {
      return checklist.map(() => false);
    }
  }

  function saveChecklist(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage can be unavailable in private or restricted browsing modes.
    }
  }

  function readyStatus(score) {
    if (score === 100) return ['中国行 100% 就绪', '100% China-Ready!'];
    if (score >= 80) return ['几乎万无一失', 'Nearly spotless'];
    if (score >= 40) return ['快能出发了', 'Almost airport-ready'];
    return ['刚刚起步', 'Just getting started'];
  }

  function mount(root) {
    const uid = 'ready-' + Math.random().toString(36).slice(2, 8);
    const sectionReady = el('section', undefined, 'ready-score tool-card');
    sectionReady.append(
      el('p', 'CHINA TRIP READY SCORE', 'eyebrow'),
      el('h2', 'How ready are you for China?'),
      el('p', 'Tick each item as you finish it. Your progress is saved automatically.', 'fineprint')
    );

    const scoreRow = el('div', undefined, 'ready-score-row');
    const scoreText = el('strong', '0%', 'ready-score-value');
    const badge = el('span', undefined, 'status-badge');
    scoreRow.append(scoreText, badge);
    sectionReady.append(scoreRow);

    const bar = el('div', undefined, 'ready-bar');
    bar.setAttribute('role', 'progressbar');
    bar.setAttribute('aria-label', 'China trip readiness');
    bar.setAttribute('aria-valuemin', '0');
    bar.setAttribute('aria-valuemax', '100');
    const barFill = el('div', undefined, 'ready-bar-fill');
    bar.append(barFill);
    sectionReady.append(bar);

    const list = el('div', undefined, 'ready-checklist');
    const saved = loadChecklist();
    const boxes = checklist.map(([text, href, linkText], i) => {
      const row = el('div', undefined, 'ready-check-item');
      const label = el('label');
      const box = el('input');
      box.type = 'checkbox';
      box.id = uid + '-' + i;
      box.checked = saved[i];
      label.htmlFor = box.id;
      label.append(box, el('span', text));
      const guide = el('a', linkText + ' →', 'text-link ready-item-link');
      guide.href = href;
      row.append(label, guide);
      list.append(row);
      return box;
    });
    sectionReady.append(list);

    const reset = el('button', 'Reset checklist', 'button secondary ready-reset');
    reset.type = 'button';
    sectionReady.append(reset);

    function renderScore(save) {
      const state = boxes.map(box => box.checked);
      const score = Math.round(state.filter(Boolean).length / checklist.length * 100);
      const [zh, en] = readyStatus(score);
      scoreText.textContent = score + '%';
      badge.textContent = zh + ' · ' + en;
      badge.dataset.tone = score === 100 ? 'positive' : score >= 40 ? 'warn' : 'neutral';
      barFill.style.width = score + '%';
      bar.setAttribute('aria-valuenow', String(score));
      if (save) saveChecklist(state);
    }

    list.addEventListener('change', () => renderScore(true));
    reset.addEventListener('click', () => {
      for (const box of boxes) box.checked = false;
      renderScore(true);
    });
    renderScore(false);

    const sectionEsim = el('section', undefined, 'esim-recommender tool-card');
    sectionEsim.append(
      el('p', 'PHONE & INTERNET CHECK', 'eyebrow'),
      el('h2', 'eSIM compatibility & plan recommender'),
      el('p', 'Choose your phone and travel style before buying a China data plan.', 'fineprint')
    );

    const [phoneField, phone] = field('Phone model', [
      ['iphone_global', 'iPhone XR / 11–16 (bought outside Mainland China)'],
      ['iphone_cn', 'iPhone bought in Mainland China / HK dual physical SIM'],
      ['samsung', 'Samsung Galaxy S20–S25 / Z Fold / Z Flip (unlocked)'],
      ['pixel', 'Google Pixel 4–9 (unlocked)'],
      ['locked_old', 'Carrier-locked phone or older model without eSIM']
    ]);
    const [lengthField, length] = field('Trip length', [
      ['short', '1–5 days'],
      ['medium', '6–10 days'],
      ['long', '11–20 days'],
      ['extended', '21–30 days']
    ]);
    const [usageField, usage] = field('Daily internet usage', [
      ['light', 'Maps, Alipay & messaging · ~0.5–1 GB/day'],
      ['balanced', 'Maps, social photos & WhatsApp · ~1–1.5 GB/day'],
      ['heavy', 'Video calls, Reels/TikTok, work hotspot · Unlimited']
    ]);
    const fields = el('div', undefined, 'form-grid ready-fields');
    fields.append(phoneField, lengthField, usageField);
    sectionEsim.append(fields);

    const result = el('div', undefined, 'result-card');
    const resultTitle = el('h3');
    const resultText = el('p');
    const wifiNote = el('p', 'Hotel Wi-Fi note: Western apps may still need a backup VPN. Install and test it before arrival.', 'fineprint');
    const ctaIntro = el('p', 'Compare trusted travel essentials:', 'eyebrow');
    const ctas = el('div', undefined, 'button-row ready-affiliates');
    result.append(resultTitle, resultText, wifiNote, ctaIntro, ctas);
    sectionEsim.append(result);

    function renderRecommendation() {
      const incompatible = phone.value === 'iphone_cn' || phone.value === 'locked_old';
      const unlimited = usage.value === 'heavy' || length.value === 'extended';
      const maxDays = { short: 5, medium: 10, long: 20, extended: 30 }[length.value];
      const dailyGb = usage.value === 'light' ? 1 : 1.5;
      const gb = Math.ceil(maxDays * dailyGb);

      if (incompatible) {
        result.dataset.tone = 'fail';
        resultTitle.textContent = 'Stop: this phone may not support a normal travel eSIM';
        resultText.textContent = phone.value === 'iphone_cn'
          ? 'Mainland China iPhones and many HK dual-physical-SIM models usually lack eSIM. Verify the exact model first; use roaming, pocket Wi-Fi, or a local physical SIM with a VPN installed before arrival.'
          : 'Check whether your carrier can unlock the phone and confirm eSIM support before buying. Otherwise use roaming, pocket Wi-Fi, or a local physical SIM with a VPN installed before arrival.';
      } else if (unlimited) {
        result.dataset.tone = 'positive';
        resultTitle.textContent = 'Best fit: Yesim Unlimited eSIM';
        resultText.textContent = 'Your long trip or heavy usage makes an unlimited plan the safer, simpler choice. Confirm your exact device appears on the provider compatibility list before checkout.';
      } else {
        result.dataset.tone = 'positive';
        resultTitle.textContent = 'Best fit: Airalo China eSIM · about ' + gb + ' GB';
        resultText.textContent = 'Plan for up to ' + gb + ' GB based on the longest stay in your selected range. Buy and install it at home, but activate data only when instructed by the provider.';
      }

      ctas.replaceChildren(
        affiliateLink('esimAiralo', 'https://www.airalo.com/china-esim', 'Airalo China eSIM →', !incompatible && !unlimited),
        affiliateLink('esimSaily', 'https://saily.com/esim-china/', 'Saily eSIM (by NordVPN) →', false),
        affiliateLink('esimHolafly', 'https://yesim.app/', 'Yesim Unlimited eSIM →', !incompatible && unlimited),
        affiliateLink('welcomePickups', 'https://www.welcomepickups.com/', 'Airport Pickup →', incompatible),
        affiliateLink('klookTours', 'https://www.klook.com/', 'Klook Tickets →', false)
      );
    }

    fields.addEventListener('change', renderRecommendation);
    renderRecommendation();
    root.append(sectionReady, sectionEsim);
  }

  for (const root of document.querySelectorAll('[data-ready-checker]')) mount(root);
})();
