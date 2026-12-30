'use strict';

const { policy, passportCodes, popular, passportName, assessVisa, estimateBudget,
  planningCnyPerUsd, paymentFee, foodChoices, landmarks } = ChinaGoData;
const $ = id => document.getElementById(id);

function node(tag, value, className) {
  const element = document.createElement(tag);
  if (value !== undefined) element.textContent = value;
  if (className) element.className = className;
  return element;
}

function link(label, href, className) {
  const element = node('a', label, className);
  element.href = href;
  return element;
}

const tabs = Array.from(document.querySelectorAll('[role="tab"]'));

function showTab(id) {
  for (const tab of tabs) {
    const selected = tab.getAttribute('aria-controls') === id;
    tab.setAttribute('aria-selected', selected);
    tab.tabIndex = selected ? 0 : -1;
    $(tab.getAttribute('aria-controls')).hidden = !selected;
  }
}

function tabFromHash() {
  const id = location.hash.slice(1);
  if (!id) showTab('visa');
  else if (tabs.some(tab => tab.getAttribute('aria-controls') === id)) showTab(id);
}

for (const tab of tabs) {
  tab.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const id = tab.getAttribute('aria-controls');
    if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
    showTab(id);
  });
  tab.addEventListener('keydown', event => {
    const index = tabs.indexOf(tab);
    const target = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0, End: tabs.length - 1
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    tabs[target].focus();
    tabs[target].click();
  });
}

document.addEventListener('click', event => {
  const anchor = event.target.closest('a[href^="#"]');
  if (!anchor || event.defaultPrevented) return;
  const id = anchor.hash.slice(1);
  if (tabs.some(tab => tab.getAttribute('aria-controls') === id)) showTab(id);
});
window.addEventListener('hashchange', tabFromHash);
tabFromHash();

const queryPassport = new URLSearchParams(location.search).get('passport');

function optionGroup(label, codes) {
  const group = node('optgroup');
  group.label = label;
  for (const code of codes) group.append(new Option(passportName(code), code));
  return group;
}
$('passport').append(
  optionGroup('Popular passports', popular),
  optionGroup('Other passports and travel documents', passportCodes
    .filter(code => !popular.includes(code))
    .sort((a, b) => passportName(a).localeCompare(passportName(b), 'en')))
);
if (passportCodes.includes(queryPassport)) $('passport').value = queryPassport;

function writeResult(target, label, title, message, tone) {
  target.dataset.tone = tone || 'neutral';
  target.replaceChildren(node('p', label, 'eyebrow'), node('h4', title));
  if (message) target.append(node('p', message));
}

function updateVisa() {
  const code = $('passport').value;
  const days = Number($('days').value);
  const route = $('route').value;
  const result = $('visa-result');
  $('days-value').textContent = days + (days === 1 ? ' day' : ' days');
  const kind = assessVisa(code, days, route, $('purpose').value);
  const nationality = code ? passportName(code) : '';
  const outcomes = {
    empty: ['ENTRY SCREENING', 'Start with your passport', 'Select the country that issued your ordinary passport.'],
    documents: ['DOCUMENT CHECK', 'Confirm your mainland entry document', 'Mainland Chinese residents and Hong Kong, Macao or Taiwan travelers may use different travel documents. Confirm the document and rules that apply to you.', 'warn'],
    restricted: ['PURPOSE CHECK', 'Check the visa for your purpose', 'Employment, long-term study and journalism generally require the applicable visa or authorization before travel.', 'warn'],
    unilateral: ['POTENTIALLY ELIGIBLE', 'Up to 30 days visa-free', nationality + ' ordinary passports can use the unilateral waiver for eligible visits, including round trips. ' + (code === 'BN' ? 'Brunei has a separate arrangement with no published end date.' : 'The current extension runs through ' + policy.expiry + '.'), 'positive', policy.sources.unilateral],
    mutual: ['POTENTIALLY ELIGIBLE', 'Up to 30 days under a mutual agreement', 'This agreement can cover eligible round trips and short visits on an ordinary ' + nationality + ' passport. Review any cumulative stay caps and passport conditions.', 'positive', policy.sources.agreements],
    transit: ['POTENTIALLY ELIGIBLE', 'Up to 240 hours visa-free in transit', 'Use a designated port, hold a passport valid for at least three months and a confirmed onward ticket with a date and seat, meet your onward destination’s entry rules, and stay within permitted areas. Compare the places immediately before and after mainland China. They must be different countries or regions.', 'positive', policy.sources.transit],
    hainan: ['POTENTIALLY ELIGIBLE', 'Up to 30 days in Hainan only', 'For a direct Hainan itinerary, enter through an open Hainan port, remain in Hainan for up to 30 days, and exit internationally from Hainan. Work, study and journalism require appropriate visas. From February 1, 2027, eligible travelers may also connect via Guangzhou Baiyun Airport within 24 hours, with activities limited to Guangzhou during the transfer. This checker does not validate connecting flights or travel dates; confirm your exact route with your airline and border authorities.', 'positive', policy.sources.hainan],
    roundTrip: ['ROUTE CHANGE NEEDED', 'This round trip does not qualify', 'Same-country round trips cannot use the 240-hour transit waiver. Consider flying from mainland China to Hong Kong, Macao, Tokyo or Seoul and then home. The destination directly after mainland China must differ from the country or region immediately before it. Hong Kong, Macao and Taiwan count as separate regions for this check.', 'warn', policy.sources.transit],
    shortTransit: ['CHECK THE PORT RULES', 'Check 24-hour airside transit', 'A separate 24-hour option may cover a confirmed onward journey to a different country or region. Leaving the port requires a temporary entry permit. Confirm the exact hours and any port or document conditions.', 'warn', policy.sources.transit],
    visa: ['CHECK BEFORE BOOKING', 'Check visa requirements before travel', 'The selected passport, length or itinerary is outside the waiver conditions covered here. Confirm other routes or apply for the visa appropriate to your trip.', 'warn', policy.sources.unilateral]
  };
  const [label, title, detail, tone, url] = outcomes[kind];
  writeResult(result, label, title, detail, tone);
  if (kind === 'transit' || kind === 'roundTrip') {
    const note = kind === 'roundTrip' && days > 10
      ? 'Shorten your mainland stay to fit 240 hours. Confirm ports and tickets before booking.'
      : 'The 240-hour clock starts at midnight following entry. Check the 65 designated ports and travel areas.';
    result.append(
      node('p', note, 'fineprint'),
      link('Run full 6-point 240h route audit →', '#transit', 'text-link'),
      link('Designated ports and areas ↗', policy.sources.ports, 'text-link')
    );
  }
  if (url) result.append(link('Read the official rule ↗', url, 'text-link'));
}
$('visa-form').addEventListener('input', updateVisa);
$('visa-form').addEventListener('submit', event => event.preventDefault());
updateVisa();

const foodInputs = [];
for (const [index, choice] of foodChoices.entries()) {
  const checkbox = node('input');
  checkbox.type = 'checkbox';
  checkbox.value = index;
  const label = node('label');
  label.append(checkbox, node('span', choice[0]));
  $('food-choices').append(label);
  foodInputs.push(checkbox);
}
foodInputs[0].checked = true;
for (const [index, landmark] of landmarks.entries()) {
  $('landmark').append(new Option(landmark[0], index));
}

function currentCard() {
  const mode = document.querySelector('[name="card-mode"]:checked').value;
  if (mode === 'food') {
    const rows = foodChoices.filter((_, index) => foodInputs[index].checked);
    const urgent = [2, 3, 7].some(index => foodInputs[index].checked);
    return { title: urgent ? 'Food allergy' : 'Food request', zh: urgent ? '食物过敏' : '饮食需求', rows };
  }
  const preset = $('landmark').value === '' ? null : landmarks[Number($('landmark').value)];
  const address = $('address').value.trim();
  const phone = $('phone').value.trim();
  const rows = [];
  if (preset || address) {
    rows.push(['Destination', '师傅您好，请送我去这里。', 'Shīfu nín hǎo, qǐng sòng wǒ qù zhèlǐ.']);
    if (preset) rows.push(preset);
    if (address) rows.push(['Hotel or address', address, '']);
    if (phone) rows.push(['Front desk', '前台电话：' + phone, 'Qiántái diànhuà']);
    rows.push(['Taxi meter', '请打表，非常感谢！', 'Qǐng dǎbiǎo, fēicháng gǎnxiè!']);
  }
  return { title: 'Taxi & hotel card', zh: '打车卡', rows };
}

function renderCard(target, card) {
  target.replaceChildren(node('p', card.title, 'eyebrow'));
  if (!card.rows.length) {
    target.append(node('p', 'Choose a request or enter a destination to make your card.'));
    return;
  }
  const title = node('h4', card.zh, 'chinese-title');
  title.lang = 'zh-Hans';
  target.append(title);
  for (const [label, chinese, pinyin] of card.rows) {
    const row = node('div', undefined, 'card-line');
    const text = node('p', chinese, 'chinese');
    text.lang = 'zh-Hans';
    row.append(text);
    if (pinyin) {
      const pronunciation = node('p', pinyin, 'pinyin');
      pronunciation.lang = 'zh-Latn';
      row.append(pronunciation);
    }
    row.append(node('p', label, 'card-translation'));
    target.append(row);
  }
}

function updateCard(event) {
  for (const pair of [[0, 1], [10, 11]]) {
    const included = pair.map(index => foodInputs[index]);
    if (included.some(checkbox => checkbox === event?.target && checkbox.checked)) {
      included.find(checkbox => checkbox !== event.target).checked = false;
    }
  }
  const taxi = document.querySelector('[name="card-mode"]:checked').value === 'taxi';
  $('food-form').hidden = taxi;
  $('taxi-form').hidden = !taxi;
  const card = currentCard();
  renderCard($('card-preview'), card);
  $('fullscreen-card').disabled = !card.rows.length;
  $('download-card').disabled = !card.rows.length;
  $('download-status').textContent = '';
}

$('cards').addEventListener('input', updateCard);
$('fullscreen-card').addEventListener('click', () => {
  renderCard($('dialog-card'), currentCard());
  $('full-card').showModal();
});
updateCard();

function wrappedLines(context, value, maxWidth, chinese) {
  const result = [];
  for (const paragraph of value.split('\n')) {
    const pieces = chinese ? Array.from(paragraph) : paragraph.match(/\S+\s*/g) || [];
    let line = '';
    for (const piece of pieces) {
      if (context.measureText(line + piece).width > maxWidth && line) {
        result.push(line.trimEnd());
        line = '';
      }
      line += piece;
      if (context.measureText(line).width > maxWidth) {
        let partial = '';
        for (const character of line) {
          if (context.measureText(partial + character).width > maxWidth && partial) {
            result.push(partial);
            partial = '';
          }
          partial += character;
        }
        line = partial;
      }
    }
    if (line) result.push(line.trimEnd());
  }
  return result;
}

async function makePng(card) {
  const canvas = node('canvas');
  canvas.width = 1200;
  const context = canvas.getContext('2d');
  const glyphs = card.zh + card.rows.map(row => row[1]).join('');
  const cjk = '"Card Chinese", "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif';
  try {
    await document.fonts.load('60px "Card Chinese"', glyphs);
  } catch {
    // The browser can still use a matching system font if the bundled font fails.
  }
  const left = 64;
  const maxWidth = canvas.width - left * 2;
  let y = 65;
  const lines = [];
  function add(value, font, color, step, chinese = false) {
    context.font = font;
    for (const text of wrappedLines(context, value, maxWidth, chinese)) {
      lines.push({ text, font, color, y });
      y += step;
    }
  }
  add('CHINAGOKIT  /  ' + card.title.toUpperCase(), 'bold 27px Arial', '#C43625', 52);
  add(card.zh, '86px ' + cjk, '#171717', 113, true);
  for (const [label, chinese, pinyin] of card.rows) {
    add(chinese, '56px ' + cjk, '#171717', 73, true);
    if (pinyin) add(pinyin, '30px Arial', '#47403A', 43);
    add(label, '24px Arial', '#5E564E', 39);
    y += 33;
  }
  canvas.height = y + 25;
  context.fillStyle = '#FAF8F4';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = '#C43625';
  context.fillRect(0, 0, canvas.width, 15);
  context.textBaseline = 'top';
  for (const row of lines) {
    context.font = row.font;
    context.fillStyle = row.color;
    context.fillText(row.text, left, row.y);
  }
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG encoding failed')), 'image/png');
  });
}

$('download-card').addEventListener('click', async () => {
  const card = currentCard();
  try {
    const blob = await makePng(card);
    const url = URL.createObjectURL(blob);
    const download = link('Download', url);
    download.download = 'chinagokit-' + (card.zh === '打车卡' ? 'taxi-card' : 'food-card') + '.png';
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    $('download-status').textContent = 'PNG ready. Save it in Files or Photos for offline use.';
  } catch {
    $('download-status').textContent = 'PNG could not be created. You can still show the card in Full-Screen Mode.';
  }
});

const cny = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const inYuan = amount => '¥' + cny.format(amount);
const inDollars = amount => usd.format(amount / planningCnyPerUsd);
const budgetFields = ['budget-days', 'travelers', 'rides'].map($);

function updateBudget() {
  const result = $('budget-result');
  if (budgetFields.some(field => !field.validity.valid)) {
    writeResult(result, 'GROUP ESTIMATE', 'Check the highlighted numbers', 'Use whole numbers in the displayed ranges.', 'warn');
  } else {
    const [days, people, rides] = budgetFields.map(field => field.valueAsNumber);
    const { items, total } = estimateBudget(days, people, $('tier').value, rides);
    writeResult(result, 'ESTIMATED GROUP TOTAL', inYuan(total) + ' · ' + inDollars(total), 'Per day for the group: ' + inYuan(total / days) + ' · ' + inDollars(total / days), 'positive');
    const breakdown = node('dl', undefined, 'breakdown');
    breakdown.setAttribute('aria-label', 'Estimated costs by category');
    for (const [label, amount] of items) {
      breakdown.append(node('dt', label), node('dd', inYuan(amount) + ' · ' + inDollars(amount)));
    }
    result.append(breakdown);
  }

  const charge = $('charge');
  const feeResult = $('fee-result');
  if (!charge.validity.valid) {
    writeResult(feeResult, 'INTERNATIONAL CARD FEE', 'Enter a valid payment', 'Enter an amount in yuan with up to two decimal places.', 'warn');
    return;
  }
  const fee = paymentFee(charge.valueAsNumber);
  writeResult(feeResult, 'INTERNATIONAL CARD FEE', inYuan(fee) + (fee ? ' estimated fee' : ' service fee'),
    fee ? '3% applies to the whole payment above ¥200. Estimated total: ' + inYuan(charge.valueAsNumber + fee) + '.'
      : 'A single QR payment of ¥200 or less has no standard 3% service fee.',
    fee ? 'warn' : 'positive');
  if (fee) {
    const note = node('p', 'Ask whether the merchant accepts split payments, or ');
    const booking = link('pay by card when booking on Trip.com', affiliates.tripTrains.url, 'text-link');
    if (affiliates.tripTrains.sponsored) booking.rel = 'sponsored';
    note.append(booking,
      ' to avoid this specific QR payment surcharge. Check the booking price and card terms.');
    feeResult.append(note);
  }
}
$('budget-form').addEventListener('input', updateBudget);
$('budget-form').addEventListener('submit', event => event.preventDefault());
updateBudget();
