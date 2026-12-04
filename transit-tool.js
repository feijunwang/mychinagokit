'use strict';

(() => {
  if (typeof ChinaGoData === 'undefined') return;
  const {
    policy, passportCodes, popular, passportName,
    transitHubs, transitPorts, transitAreas, assessTransit240
  } = ChinaGoData;

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function isoOffset(daysFromToday) {
    const d = new Date();
    d.setUTCDate(d.getUTCDate() + daysFromToday);
    return d.toISOString().slice(0, 10);
  }

  function fillPassportSelect(select) {
    const g1 = el('optgroup');
    g1.label = 'Popular passports';
    for (const c of popular) g1.append(new Option(passportName(c), c));
    const g2 = el('optgroup');
    g2.label = 'All other passports';
    for (const c of passportCodes.filter(x => !popular.includes(x)).sort((a, b) => passportName(a).localeCompare(passportName(b), 'en'))) {
      g2.append(new Option(passportName(c), c));
    }
    select.append(g1, g2);
  }

  function fillRegionSelect(select) {
    const hubCodes = new Set(transitHubs.map(h => h[0]));
    const g1 = el('optgroup');
    g1.label = 'Common transit hubs & SARs';
    for (const [code, label] of transitHubs) g1.append(new Option(label, code));
    const g2 = el('optgroup');
    g2.label = 'All other countries / regions';
    for (const c of passportCodes
      .filter(x => x !== 'CN' && !hubCodes.has(x))
      .sort((a, b) => passportName(a).localeCompare(passportName(b), 'en'))) {
      g2.append(new Option(passportName(c), c));
    }
    select.append(g1, g2);
  }

  function fillPortSelect(select) {
    const g1 = el('optgroup');
    g1.label = 'Designated 240-hour NIA ports';
    const g2 = el('optgroup');
    g2.label = 'Other / non-designated';
    for (const [code, label, , allowed] of transitPorts) {
      (allowed ? g1 : g2).append(new Option(label, code));
    }
    select.append(g1, g2);
  }

  function affLink(key, fallbackHref, label, cls) {
    const a = el('a', label, cls || 'button secondary');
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
    a.href = href;
    a.target = '_blank';
    a.rel = sponsored ? 'sponsored noopener' : 'noopener';
    return a;
  }

  function mountTransitChecker(root) {
    const uid = 't240-' + Math.random().toString(36).slice(2, 7);
    const defaultArr = isoOffset(30);
    const defaultDep = isoOffset(38);

    const presets = [
      {
        label: 'US → Shanghai → Tokyo (8d · Pass)',
        data: { passport: 'US', origin: 'US', onward: 'JP', entryPort: 'PVG', exitPort: 'PVG', arrOff: 30, depOff: 38, areas: ['shanghai', 'zhejiang'], p3m: true, tkt: true }
      },
      {
        label: 'US → Beijing → US (Round-trip · Fail)',
        data: { passport: 'US', origin: 'US', onward: 'US', entryPort: 'PEK', exitPort: 'PEK', arrOff: 30, depOff: 37, areas: ['beijing'], p3m: true, tkt: true }
      },
      {
        label: 'US → Hong Kong → Shanghai → US (HK Stop · Pass)',
        data: { passport: 'US', origin: 'HK', onward: 'US', entryPort: 'PVG', exitPort: 'PVG', arrOff: 30, depOff: 39, areas: ['shanghai', 'jiangsu'], p3m: true, tkt: true }
      },
      {
        label: 'US → Beijing + Xi’an → Shanghai → Seoul (10d Open-Jaw)',
        data: { passport: 'US', origin: 'US', onward: 'KR', entryPort: 'PEK', exitPort: 'PVG', arrOff: 30, depOff: 40, areas: ['beijing', 'shaanxi', 'shanghai'], p3m: true, tkt: true }
      },
      {
        label: 'US → Beijing + Tibet → Tokyo (Restricted · Fail)',
        data: { passport: 'US', origin: 'US', onward: 'JP', entryPort: 'PEK', exitPort: 'PEK', arrOff: 30, depOff: 38, areas: ['beijing', 'tibet'], p3m: true, tkt: true }
      }
    ];

    // Quick preset bar
    const presetWrap = el('div', undefined, 'transit-presets');
    presetWrap.append(el('span', 'Try a real flight example:', 'preset-label'));
    const presetBtns = [];
    for (const p of presets) {
      const btn = el('button', p.label, 'preset-chip');
      btn.type = 'button';
      presetWrap.append(btn);
      presetBtns.push([btn, p.data]);
    }

    const split = el('div', undefined, 'tool-split transit-split');
    const form = el('form', undefined, 'input-grid transit-form');
    form.addEventListener('submit', e => e.preventDefault());

    function makeField(idSuffix, labelText, control, wide, hint) {
      const lab = el('label', undefined, wide ? 'wide' : '');
      lab.htmlFor = uid + '-' + idSuffix;
      const titleSpan = el('span', labelText);
      lab.append(titleSpan);
      if (hint) {
        const small = el('small', ' ' + hint);
        lab.append(small);
      }
      control.id = uid + '-' + idSuffix;
      lab.append(control);
      return lab;
    }

    const selPassport = el('select');
    fillPassportSelect(selPassport);
    selPassport.value = 'US';

    const selOrigin = el('select');
    fillRegionSelect(selOrigin);
    selOrigin.value = 'US';

    const selOnward = el('select');
    fillRegionSelect(selOnward);
    selOnward.value = 'JP';

    const selEntry = el('select');
    fillPortSelect(selEntry);
    selEntry.value = 'PVG';

    const selExit = el('select');
    fillPortSelect(selExit);
    selExit.value = 'PVG';

    const inpArr = el('input');
    inpArr.type = 'date';
    inpArr.value = defaultArr;

    const inpDep = el('input');
    inpDep.type = 'date';
    inpDep.value = defaultDep;

    form.append(
      makeField('passport', 'Passport nationality', selPassport, true),
      makeField('origin', 'Leg A · Stop right BEFORE China', selOrigin, false, '(last layover counts)'),
      makeField('onward', 'Leg B · Stop right AFTER China', selOnward, false, '(HK/Macao/TW count)'),
      makeField('entry', 'Mainland entry port', selEntry, false),
      makeField('exit', 'Mainland exit port', selExit, false, '(open-jaw allowed)'),
      makeField('arr', 'Arrival date in China', inpArr, false),
      makeField('dep', 'Departure date from China', inpDep, false)
    );

    // Permitted & restricted provinces fieldset
    const areaFs = el('fieldset', undefined, 'card-form wide transit-areas');
    areaFs.append(el('legend', 'Provinces / cities you plan to visit (cross-province travel allowed)'));
    const areaGrid = el('div', undefined, 'choice-grid transit-area-grid');
    const areaBoxes = new Map();
    for (const [id, label, allowed] of transitAreas) {
      const cb = el('input');
      cb.type = 'checkbox';
      cb.value = id;
      if (id === 'shanghai') cb.checked = true;
      const lab = el('label', undefined, allowed ? '' : 'area-restricted');
      lab.append(cb, el('span', allowed ? label : '⚠ ' + label));
      areaGrid.append(lab);
      areaBoxes.set(id, cb);
    }
    areaFs.append(areaGrid);
    form.append(areaFs);

    // Check-in document readiness
    const docFs = el('fieldset', undefined, 'card-form wide');
    docFs.append(el('legend', 'Airline check-in readiness'));
    const docGrid = el('div', undefined, 'choice-grid one-col');
    const cbP3m = el('input');
    cbP3m.type = 'checkbox';
    cbP3m.checked = true;
    const labP3m = el('label');
    labP3m.append(cbP3m, el('span', 'Ordinary passport valid for at least 3 months beyond entry date'));
    const cbTkt = el('input');
    cbTkt.type = 'checkbox';
    cbTkt.checked = true;
    const labTkt = el('label');
    labTkt.append(cbTkt, el('span', 'Confirmed onward ticket with seat & date to Leg B (not standby/open)'));
    docGrid.append(labP3m, labTkt);
    docFs.append(docGrid);
    form.append(docFs);

    // Result panel
    const resultCard = el('div', undefined, 'result-card transit-result');
    resultCard.setAttribute('aria-live', 'polite');
    resultCard.setAttribute('aria-atomic', 'true');

    split.append(form, resultCard);
    root.replaceChildren(presetWrap, split);

    function currentState() {
      const areas = [];
      for (const [id, cb] of areaBoxes.entries()) {
        if (cb.checked) areas.push(id);
      }
      return {
        passport: selPassport.value,
        origin: selOrigin.value,
        onward: selOnward.value,
        entryPort: selEntry.value,
        exitPort: selExit.value,
        arrivalDate: inpArr.value,
        departureDate: inpDep.value,
        areas,
        passportValid3m: cbP3m.checked,
        confirmedTicket: cbTkt.checked
      };
    }

    function render() {
      const state = currentState();
      const res = assessTransit240(state);
      const toneMap = { pass: 'positive', bonus30: 'positive', warn: 'warn', fail: 'fail', empty: 'neutral' };
      const badgeMap = {
        pass: '✓ COMPLIANT · 240H TRANSIT',
        bonus30: '★ 30-DAY VISA-FREE AVAILABLE',
        warn: '! CHECK-IN ACTION NEEDED',
        fail: '✕ NOT COMPLIANT · BOARDING RISK',
        empty: '240-HOUR COMPLIANCE AUDIT'
      };
      resultCard.dataset.tone = toneMap[res.status] || 'neutral';
      resultCard.replaceChildren();

      resultCard.append(
        el('p', badgeMap[res.status] || 'AUDIT', 'eyebrow'),
        el('h4', res.headline),
        el('p', res.summary)
      );

      // Visual route pill diagram
      const routeBar = el('div', undefined, 'route-visual');
      const legA = el('span', state.origin ? passportName(state.origin) : 'Leg A', 'route-pill');
      const midText = state.entryPort === state.exitPort
        ? state.entryPort.replace('OTHER_NON_PORT', 'Non-NIA Port')
        : state.entryPort.replace('OTHER_NON_PORT', 'Other') + ' → ' + state.exitPort.replace('OTHER_NON_PORT', 'Other');
      const mid = el('span', 'China (' + midText + ')', 'route-pill route-mid');
      const legB = el('span', state.onward ? passportName(state.onward) : 'Leg B', 'route-pill');
      routeBar.append(legA, el('span', '✈', 'route-arrow'), mid, el('span', '✈', 'route-arrow'), legB);
      resultCard.append(routeBar);

      // 240h Midnight Clock summary box
      if (res.window && res.window.deadlineLabel) {
        const clockBox = el('div', undefined, 'clock-box');
        clockBox.append(
          el('strong', '240-Hour Legal Clock: '),
          el('span', 'Starts 00:00 ' + res.window.clockStartLabel + ' → Must exit by 23:59 ' + res.window.deadlineLabel)
        );
        resultCard.append(clockBox);
      }

      // 6-point audit breakdown
      if (res.checks.length) {
        const list = el('ul', undefined, 'audit-list');
        for (const item of res.checks) {
          const li = el('li', undefined, item.pass ? 'audit-pass' : 'audit-fail');
          const icon = el('span', item.pass ? '✓' : '✕', 'audit-icon');
          icon.setAttribute('aria-hidden', 'true');
          const body = el('div');
          body.append(el('strong', item.label), el('p', item.detail));
          li.append(icon, body);
          list.append(li);
        }
        resultCard.append(list);
      }

      // Smart fix suggestions if any failed
      if (res.fixes.length && res.status !== 'bonus30') {
        const fixBox = el('div', undefined, 'fix-box');
        fixBox.append(el('p', 'HOW TO FIX YOUR ITINERARY', 'eyebrow'));
        const ul = el('ul');
        for (const f of res.fixes) ul.append(el('li', f));
        fixBox.append(ul);
        resultCard.append(fixBox);
      }

      // Copy compliance report + official link
      const actions = el('div', undefined, 'button-row transit-actions');
      const copyBtn = el('button', 'Copy compliance summary', 'button secondary');
      copyBtn.type = 'button';
      copyBtn.addEventListener('click', async () => {
        const lines = [
          'ChinaGoKit 240-Hour Transit Compliance Check',
          'Verdict: ' + res.headline,
          'Passport: ' + passportName(state.passport),
          'Route: ' + passportName(state.origin) + ' -> China (' + state.entryPort + ' to ' + state.exitPort + ') -> ' + passportName(state.onward),
          'Dates: ' + state.arrivalDate + ' to ' + state.departureDate + (res.window && res.window.deadlineLabel ? ' (Latest legal exit: ' + res.window.deadlineLabel + ' 23:59)' : ''),
          ...res.checks.map(c => (c.pass ? '[PASS] ' : '[FAIL] ') + c.label + ': ' + c.detail),
          'Checked at https://mychinagokit.com/240-hour-transit-checker/'
        ];
        try {
          await navigator.clipboard.writeText(lines.join('\n'));
          copyBtn.textContent = 'Copied summary ✓';
          setTimeout(() => { copyBtn.textContent = 'Copy compliance summary'; }, 2200);
        } catch {
          copyBtn.textContent = 'Select & copy manually';
        }
      });
      actions.append(copyBtn);

      const ruleLink = el('a', 'Official NIA 240h ports & areas ↗', 'text-link');
      ruleLink.href = policy.sources.ports;
      ruleLink.target = '_blank';
      ruleLink.rel = 'noopener';
      actions.append(ruleLink);
      resultCard.append(actions);

      // Contextual booking CTA strip (monetization)
      const ctaBox = el('div', undefined, 'transit-cta');
      ctaBox.append(el('p', 'NEXT STEP FOR THIS TRIP', 'eyebrow'));
      ctaBox.append(el('p', 'Keep Google & WhatsApp working without a VPN, book intercity bullet trains, and reserve top sights ahead:', 'fineprint'));
      const ctaRow = el('div', undefined, 'button-row');
      ctaRow.append(
        affLink('aviasalesFlights', 'https://www.aviasales.com/', 'Compare Transit Flights ↗', 'button primary'),
        affLink('esimAiralo', 'https://www.airalo.com/china-esim', 'Airalo eSIM ↗', 'button secondary'),
        affLink('esimSaily', 'https://saily.com/esim-china/', 'Saily eSIM (NordVPN) ↗', 'button secondary'),
        affLink('esimHolafly', 'https://yesim.app/', 'Yesim Unlimited ↗', 'button secondary'),
        affLink('klookTours', 'https://www.klook.com/', 'Klook Tickets ↗', 'button secondary')
      );
      ctaBox.append(ctaRow);
      resultCard.append(ctaBox);
    }

    for (const [btn, data] of presetBtns) {
      btn.addEventListener('click', () => {
        selPassport.value = data.passport;
        selOrigin.value = data.origin;
        selOnward.value = data.onward;
        selEntry.value = data.entryPort;
        selExit.value = data.exitPort;
        inpArr.value = isoOffset(data.arrOff);
        inpDep.value = isoOffset(data.depOff);
        for (const [id, cb] of areaBoxes.entries()) cb.checked = data.areas.includes(id);
        cbP3m.checked = data.p3m;
        cbTkt.checked = data.tkt;
        render();
      });
    }

    form.addEventListener('input', render);
    form.addEventListener('change', render);
    render();
  }

  for (const container of document.querySelectorAll('[data-transit-checker]')) {
    mountTransitChecker(container);
  }
})();
