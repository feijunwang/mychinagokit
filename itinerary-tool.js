'use strict';

(() => {
  if (typeof ChinaGoData === 'undefined') return;
  const { itineraryThemes, buildChinaItinerary, planningCnyPerUsd } = ChinaGoData;

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function option(value, label) {
    return new Option(label, value);
  }

  function affiliateLink(key, fallbackHref, label) {
    const link = el('a', label + ' ↗', 'button secondary');
    let href = fallbackHref;
    let sponsored = false;
    if (typeof affiliates !== 'undefined') {
      if (key === 'tripHotels' && affiliates.tripTrains) {
        href = affiliates.tripTrains.hotelUrl;
        sponsored = Boolean(affiliates.tripTrains.hotelSponsored);
      } else if (affiliates[key]) {
        href = affiliates[key].url;
        sponsored = Boolean(affiliates[key].sponsored);
      }
    }
    link.href = href;
    link.target = '_blank';
    link.rel = sponsored ? 'sponsored noopener' : 'noopener';
    return link;
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    const area = el('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const copied = document.execCommand('copy');
    area.remove();
    if (!copied) throw new Error('Copy unavailable');
  }

  function mountItineraryPlanner(root) {
    const uid = 'itinerary-' + Math.random().toString(36).slice(2, 7);
    const presets = [
      ['7d Classic First-Timer', { days: 7, theme: 'classic', gateway: 'PEK', pace: 'balanced', travelers: 2, tier: 'mid' }],
      ['10d 240h Transit Sprint', { days: 10, theme: 'transit240', gateway: 'PEK', pace: 'fast', travelers: 1, tier: 'mid' }],
      ['10d Pandas + Guilin Nature', { days: 10, theme: 'nature', gateway: 'TFU', pace: 'balanced', travelers: 2, tier: 'mid' }],
      ['14d Ultimate Heritage & Food', { days: 14, theme: 'food', gateway: 'CAN', pace: 'relaxed', travelers: 2, tier: 'luxury' }]
    ];

    const presetBar = el('div', undefined, 'transit-presets itinerary-presets');
    presetBar.append(el('span', 'Try a ready-made route:', 'preset-label'));

    const planner = el('div', undefined, 'itinerary-planner-grid');
    const form = el('form', undefined, 'input-grid itinerary-form');
    form.addEventListener('submit', event => event.preventDefault());
    const results = el('div', undefined, 'itinerary-results');
    results.setAttribute('aria-live', 'polite');
    results.setAttribute('aria-atomic', 'true');
    const daySection = el('section', undefined, 'itinerary-days');
    daySection.setAttribute('aria-labelledby', uid + '-days-title');
    const cta = el('aside', undefined, 'itinerary-cta');

    function field(idSuffix, labelText, control, wide) {
      const label = el('label', undefined, wide ? 'wide' : '');
      label.htmlFor = uid + '-' + idSuffix;
      control.id = uid + '-' + idSuffix;
      label.append(el('span', labelText), control);
      return label;
    }

    const days = el('select');
    days.append(option('5', '5 days'), option('7', '7 days'), option('10', '10 days · 240h friendly'), option('14', '14 days'));
    days.value = '7';

    const theme = el('select');
    for (const [key, value] of Object.entries(itineraryThemes)) theme.append(option(key, value.label));

    const gateway = el('select');
    gateway.append(
      option('PEK', 'Beijing · PEK'),
      option('PVG', 'Shanghai · PVG'),
      option('TFU', 'Chengdu · TFU'),
      option('CAN', 'Guangzhou / Hong Kong · CAN')
    );

    const pace = el('select');
    pace.append(option('relaxed', 'Relaxed'), option('balanced', 'Balanced'), option('fast', 'Fast'));
    pace.value = 'balanced';

    const travelers = el('input');
    travelers.type = 'number';
    travelers.min = '1';
    travelers.max = '10';
    travelers.step = '1';
    travelers.value = '2';
    travelers.required = true;

    const tier = el('select');
    tier.append(option('backpacker', 'Backpacker'), option('mid', 'Mid-Range'), option('luxury', 'Luxury'));
    tier.value = 'mid';

    form.append(
      field('days', 'Trip length', days),
      field('theme', 'Trip theme', theme),
      field('gateway', 'Arrival gateway', gateway),
      field('pace', 'Travel pace', pace),
      field('travelers', 'Travelers', travelers),
      field('tier', 'Spending tier', tier)
    );

    function state() {
      return {
        days: Number(days.value),
        theme: theme.value,
        gateway: gateway.value,
        pace: pace.value,
        travelers: Number(travelers.value),
        tier: tier.value
      };
    }

    function formatMoney(amount, currency) {
      return new Intl.NumberFormat('en-US', {
        style: 'currency', currency, maximumFractionDigits: 0
      }).format(amount);
    }

    function copyBody(plan) {
      return [
        plan.title,
        plan.summary,
        '',
        'Route: ' + plan.cities.map(city => city.name).join(' → '),
        'Estimated group budget: ' + formatMoney(plan.budget.total, 'CNY') + ' / ' + formatMoney(plan.budget.total / planningCnyPerUsd, 'USD'),
        '240-hour note: ' + plan.transit240Friendly.note,
        '',
        ...plan.daysPlan.flatMap(day => [
          'DAY ' + day.day + ' · ' + day.city + ' · ' + day.title,
          'Morning: ' + day.morning,
          'Afternoon: ' + day.afternoon,
          'Evening: ' + day.evening,
          'Rail: ' + day.railNote,
          'Guide: https://mychinagokit.com/guides/' + day.guideSlug + '/',
          ''
        ]),
        'Built at https://mychinagokit.com/china-itinerary-planner/'
      ].join('\n');
    }

    function render() {
      travelers.value = String(Math.max(1, Math.min(10, Math.round(Number(travelers.value) || 1))));
      const plan = buildChinaItinerary(state());
      results.replaceChildren();
      daySection.replaceChildren();

      const routeCard = el('section', undefined, 'itinerary-overview');
      routeCard.append(el('p', 'YOUR CHINA ROUTE', 'eyebrow'), el('h2', plan.title));
      const routeLine = el('div', undefined, 'itinerary-route-line');
      plan.cities.forEach((city, index) => {
        if (index) routeLine.append(el('span', '→', 'route-arrow'));
        routeLine.append(el('span', city.name, 'route-pill'));
      });
      routeCard.append(routeLine, el('p', plan.summary, 'muted'));

      const facts = el('div', undefined, 'itinerary-facts');
      facts.append(el('span', plan.cities.length + ' cities'), el('span', Math.max(0, plan.cities.length - 1) + ' high-speed rail sectors'));
      const transitLink = el('a', plan.transit240Friendly.eligible ? '✓ 240h duration-friendly' : '14d · not 240h eligible', 'itinerary-transit-badge ' + (plan.transit240Friendly.eligible ? 'is-friendly' : 'is-not-friendly'));
      transitLink.href = '../240-hour-transit-checker/';
      transitLink.title = plan.transit240Friendly.note;
      facts.append(transitLink);
      routeCard.append(facts);

      const budgetCard = el('section', undefined, 'itinerary-budget-card');
      budgetCard.append(
        el('p', 'ESTIMATED GROUP TOTAL', 'eyebrow'),
        el('p', formatMoney(plan.budget.total, 'CNY'), 'itinerary-budget-total'),
        el('p', '≈ ' + formatMoney(plan.budget.total / planningCnyPerUsd, 'USD') + ' at ¥' + planningCnyPerUsd.toFixed(2) + '/US$1', 'fineprint')
      );
      const breakdown = el('dl', undefined, 'breakdown');
      for (const [label, amount] of plan.budget.items) {
        breakdown.append(el('dt', label), el('dd', formatMoney(amount, 'CNY')));
      }
      budgetCard.append(breakdown);

      const copy = el('button', 'Copy Full Itinerary', 'button primary itinerary-copy');
      copy.type = 'button';
      copy.addEventListener('click', async () => {
        try {
          await copyText(copyBody(plan));
          copy.textContent = 'Copied Full Itinerary ✓';
        } catch {
          copy.textContent = 'Copy unavailable — try again';
        }
        setTimeout(() => { copy.textContent = 'Copy Full Itinerary'; }, 2200);
      });
      budgetCard.append(copy);
      results.append(routeCard, budgetCard);

      const heading = el('div', undefined, 'section-heading');
      const h2 = el('h2', 'Day-by-day itinerary');
      h2.id = uid + '-days-title';
      heading.append(h2, el('p', plan.daysPlan.length + ' days · every city linked to a practical guide', 'fineprint'));
      const grid = el('div', undefined, 'itinerary-day-grid');
      for (const day of plan.daysPlan) {
        const card = el('article', undefined, 'itinerary-day-card');
        const top = el('div', undefined, 'itinerary-day-top');
        top.append(el('p', 'DAY ' + day.day, 'eyebrow'));
        const guide = el('a', day.city + ' guide ↗', 'text-link');
        guide.href = '../guides/' + day.guideSlug + '/';
        top.append(guide);
        card.append(top, el('h3', day.title));
        const schedule = el('dl', undefined, 'itinerary-schedule');
        for (const [label, value] of [['Morning', day.morning], ['Afternoon', day.afternoon], ['Evening', day.evening]]) {
          schedule.append(el('dt', label), el('dd', value));
        }
        card.append(schedule, el('p', 'RAIL · ' + day.railNote, 'itinerary-rail-note'));
        grid.append(card);
      }
      daySection.append(heading, grid);
    }

    for (const [label, values] of presets) {
      const button = el('button', label, 'preset-chip');
      button.type = 'button';
      button.addEventListener('click', () => {
        days.value = String(values.days);
        theme.value = values.theme;
        gateway.value = values.gateway;
        pace.value = values.pace;
        travelers.value = String(values.travelers);
        tier.value = values.tier;
        render();
      });
      presetBar.append(button);
    }

    cta.append(
      el('p', 'BOOK THE PRACTICAL BITS', 'eyebrow'),
      el('p', 'Set up data first, then compare rail, stays, and timed-entry tickets for the route above.', 'fineprint')
    );
    const ctaRow = el('div', undefined, 'button-row');
    ctaRow.append(
      affiliateLink('esimAiralo', 'https://www.airalo.com/china-esim', 'Airalo China eSIM'),
      affiliateLink('esimHolafly', 'https://yesim.app/', 'Yesim Unlimited eSIM'),
      affiliateLink('tripTrains', 'https://www.trip.com/trains/china/', 'Trip.com China Trains'),
      affiliateLink('tripHotels', 'https://www.trip.com/hotels/', 'Trip.com Hotels'),
      affiliateLink('klookTours', 'https://www.klook.com/', 'Klook Tickets')
    );
    cta.append(ctaRow);

    planner.append(form, results);
    root.replaceChildren(presetBar, planner, daySection, cta);
    form.addEventListener('input', render);
    form.addEventListener('change', render);
    render();
  }

  for (const container of document.querySelectorAll('[data-itinerary-planner]')) {
    mountItineraryPlanner(container);
  }
})();
