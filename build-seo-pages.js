'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { policy, passportName, guides, popular } = require('./data.js');
const { seoArticles } = require('./guides-content.js');

const root = __dirname;
const origin = 'https://mychinagokit.com';
const sources = policy.sources;
const byCode = new Map(guides.map(guide => [guide.code, guide]));
const checked = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long', timeZone: 'UTC'
}).format(new Date(policy.reviewed));
const hainanChecked = new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(policy.hainanReviewed));
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const urls = ['/', '/visa-free/'];

const homeFaq = [
  ['Can I visit China without a visa?', 'Yes, if your ordinary passport, purpose and trip length meet a nationwide waiver or a bilateral agreement. Other eligible travelers can use the 240-hour transit policy or a Hainan-only stay under specific conditions. Check your passport and itinerary above.'],
  ['Does a round trip qualify for the 240-hour China transit waiver?', 'A same-country or same-region round trip does not qualify for the 240-hour waiver. The place immediately before mainland China must differ from the place immediately after it. Confirm your onward ticket, ports and permitted travel areas.'],
  ['Can I use the Chinese cards without internet?', 'Yes. Download the PNG while you have the tool open, and keep the image on your phone. Open the saved image to show it to a taxi driver, hotel receptionist or server.'],
  ['When is the Alipay or WeChat Pay 3% fee charged?', 'The standard fee for a QR payment using a linked international card is waived at ¥200 or less. Above ¥200, check whether the app applies a 3% fee to the full payment. Offers and issuer charges may differ.']
];

function faqJson(items) {
  const data = {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: items.map(([name, text]) => ({
      '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text }
    }))
  };
  return '<script type="application/ld+json">' + JSON.stringify(data).replace(/</g, '\\u003c') + '</script>';
}

function faqDetails(items) {
  return items.map(([question, answer]) =>
    '<details><summary>' + escape(question) + '</summary><p>' + escape(answer) + '</p></details>'
  ).join('\n');
}

function countryLink(guide, prefix) {
  return '<a class="country-link" href="' + prefix + guide.slug + '/">' +
    escape(passportName(guide.code)) + ' <span aria-hidden="true">↗</span></a>';
}

const assetVer = '20261207b';
function inferEssentialsTheme(url) {
  if (/esim/.test(url)) return 'esim';
  if (/visa-free|240-hour|transit|hainan/.test(url)) return 'visa';
  if (/airport|transport|train|apps|power-bank|alipay/.test(url)) return 'airport';
  return 'tours';
}
function page({ title, description, url, base, body, faqs, esim = 'airalo', ogImage = 'great-wall.webp', ogImageAlt = 'A Great Wall watchtower among misty mountains', theme, extraScripts = [] }) {
  const resolvedTheme = theme || inferEssentialsTheme(url);
  return [
    '<!doctype html>',
    '<html lang="en"><head>',
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    '<title>' + escape(title) + '</title>',
    '<meta name="description" content="' + escape(description) + '">',
    '<link rel="canonical" href="' + origin + url + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="ChinaGoKit">',
    '<meta property="og:locale" content="en_US">',
    '<meta property="og:title" content="' + escape(title) + '">',
    '<meta property="og:description" content="' + escape(description) + '">',
    '<meta property="og:url" content="' + origin + url + '">',
    '<meta property="og:image" content="' + origin + '/' + ogImage + '">',
    '<meta property="og:image:alt" content="' + escape(ogImageAlt) + '">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:image" content="' + origin + '/' + ogImage + '">',
    '<meta name="theme-color" content="#FAF8F4">',
    '<link rel="stylesheet" href="' + base + 'styles.css?v=' + assetVer + '">',
    '<link rel="icon" href="' + base + 'favicon.svg?v=' + assetVer + '" type="image/svg+xml">',
    '<script src="' + base + 'affiliates.js?v=' + assetVer + '" defer></script>',
    ...extraScripts.map(src => '<script src="' + base + src + '?v=' + (src === 'data.js' ? '20261230hainan' : assetVer) + '" defer></script>'),
    '<script nowprocket data-noptimize="1" data-cfasync="false" data-wpfc-render="false" seraph-accel-crit="1" data-no-defer="1" data-cmp-ab="2">',
    '  (function () {',
    '      var script = document.createElement("script");',
    '      script.async = 1;',
    '      script.setAttribute("data-cmp-ab","2");',
    '      script.src = \'https://tp-em.com/NjEwNjAz.js?t=610603\';',
    '      document.head.appendChild(script);',
    '  })();',
    '</script>',
    faqJson(faqs),
    '</head><body>',
    '<a class="skip-link" href="#main">Skip to content</a>',
    '<header class="site-header"><div class="wrap header-inner">',
    '<a class="wordmark" href="' + base + '"><img src="' + base + 'favicon.svg?v=' + assetVer + '" width="36" height="36" alt="">ChinaGoKit <span class="zh-seal" lang="zh-Hans">中国行囊</span></a>',
    '<nav aria-label="Main navigation"><a href="' + base + '#visa">Travel tools</a>',
    '<a href="' + base + '240-hour-transit-checker/">240h Checker</a>',
    '<a href="' + base + 'china-itinerary-planner/">Itinerary</a>',
    '<a href="' + base + 'china-ready-esim-checker/">Ready &amp; eSIM</a>',
    '<a href="' + base + 'visa-free/">Visa guides</a>',
    '<a href="' + base + 'guides/">Guides</a>',
    '<a class="nav-accent" href="#essentials">Trip essentials ↗</a></nav>',
    '</div></header>',
    '<main class="wrap" id="main">',
    body,
    '<section class="content-section faq" aria-labelledby="faq-title"><div class="section-heading"><h2 id="faq-title"><span class="zh-kicker" lang="zh-Hans">行旅问答</span> Frequently asked questions</h2></div>',
    faqDetails(faqs),
    '</section>',
    '<section class="essentials content-section" id="essentials" aria-labelledby="essentials-title">',
    '<div class="section-heading"><h2 id="essentials-title"><span class="zh-kicker" lang="zh-Hans">丝路必备</span> Before You Land <em>3 Essentials</em></h2></div>',
    '<div class="partner-grid" data-affiliates data-esim="' + esim + '" data-theme="' + resolvedTheme + '"></div><p class="fineprint"></p>',
    '</section></main>',
    '<footer class="site-footer"><div class="wrap footer-inner">',
    '<a class="wordmark" href="' + base + '"><img src="' + base + 'favicon.svg?v=' + assetVer + '" width="29" height="29" alt="">ChinaGoKit <span class="zh-seal outline" lang="zh-Hans">中国行囊</span></a>',
    '<p>NIA 24-hour hotline <a href="tel:+8612367">+86-12367</a> · Confirm your trip with your airline or border authorities.</p>',
    '<a href="' + sources.hotline + '">Official hotline details ↗</a>',
    '</div></footer></body></html>\n'
  ].join('\n');
}

function sourcePanel(items) {
  return '<aside><h3>Official sources</h3><p>Policy checked <time datetime="' + policy.reviewed + '">' + checked + '</time>.</p>' +
    '<ul class="source-list">' + items.map(([label, url]) => '<li><a href="' + url + '">' + escape(label) + '</a></li>').join('') +
    '</ul><p class="fineprint">General travel information. Admission is decided by Chinese border authorities.</p></aside>';
}

const policies = [
  [policy.unilateral, '30-day unilateral visa-free entry', '50 ordinary-passport nationalities. The extension through ' + policy.expiry + ' covers 49 countries. Brunei follows a separate arrangement with no published end date.', sources.unilateral],
  [policy.mutual, '30-day bilateral visa exemption', '29 ordinary-passport agreements or arrangements on the official national list. Passport conditions and cumulative stay limits can vary by country.', sources.mutual],
  [policy.transit, '240-hour visa-free transit', '57 nationalities across 65 designated ports in 24 provincial-level areas. Confirm your onward ticket and the permitted areas for your journey.', sources.transit],
  [policy.hainan, '30-day Hainan-only entry (81 countries)', 'Expanded from 61 to 81 nationalities effective December 18, 2026 (108 combined with nationwide waivers; 20 newly added countries include Laos, Nepal, Jordan, Moldova, Jamaica, Tanzania, Zambia, Timor-Leste, Tunisia, Bolivia and Papua New Guinea). From February 1, 2027, eligible travelers may also transit via Guangzhou Baiyun Airport (CAN) within 24 hours to/from Hainan. All 81 nationalities below are included in the interactive checker. Direct international travel to and from an open Hainan port remains available; the Guangzhou connection is optional.', sources.hainan]
];

function policyGroup([codes, title, description, url]) {
  const entries = codes.slice().sort((a, b) => passportName(a).localeCompare(passportName(b), 'en'))
    .map(code => byCode.has(code)
      ? '<a href="./' + byCode.get(code).slug + '/">' + escape(passportName(code)) + '</a>'
      : '<span>' + escape(passportName(code)) + '</span>');
  return '<section class="policy-group"><h2>' + title + '</h2><p>' + escape(description) +
    ' <a href="' + url + '">Official rule ↗</a></p><div class="passport-list">' + entries.join('\n') + '</div></section>';
}

function writePage(relativePath, content) {
  const filename = path.join(root, relativePath);
  fs.mkdirSync(path.dirname(filename), { recursive: true });
  fs.writeFileSync(filename, content);
}

const directoryFaq = [
  ['How do I read the China visa-free country lists?', 'Match the country that issued your ordinary passport. Lists can overlap. Nationwide waivers may cover round trips, while 240-hour transit requires different countries or regions immediately before and after mainland China.'],
  ['How many countries are eligible for 240-hour visa-free transit?', 'The National Immigration Administration lists 57 nationalities, 65 designated ports and permitted areas across 24 provincial-level areas. Kyrgyzstan and Vietnam joined on August 20, 2026.'],
  ['Can Hainan visa-free visitors travel to other parts of mainland China?', 'The Hainan-only 30-day waiver limits your stay to Hainan. For onward travel to other mainland provinces, check whether you qualify independently for a national waiver or need a visa.'],
  ['Has China extended its 30-day visa-free policy until 2028?', 'Yes. Per China’s Ministry of Foreign Affairs announcement on December 1, 2026, the 30-day unilateral visa-free policy covering 49 countries has been extended through December 31, 2028 for tourism, business, family visits, exchange and transit.'],
  ['Did Hainan expand its 30-day visa-free list to 81 countries on December 18, 2026?', 'Yes! Under National Immigration Administration Announcement No. 9 (effective December 18, 2026), Hainan expanded its 30-day regional visa-free policy from 61 to 81 countries (108 total combined with nationwide waivers), adding 20 countries including Laos, Nepal, Jordan, Moldova, Jamaica, Tanzania and Zambia. Starting February 1, 2027, eligible Hainan travelers may connect via Guangzhou Baiyun Airport (CAN) within 24 hours; on departure, they can exit directly from an open Hainan port or connect via CAN and exit within 24 hours.']
];
const directoryBody = [
  '<section class="guide-hero">',
  '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="../">Home</a> / Visa guides</nav>',
  '<h1>China visa-free <em>country directory.</em></h1>',
  '<p>Find your passport under the national waivers, 240-hour transit policy and Hainan-only entry rules. Policy checked ' + checked + '; Hainan update checked ' + hainanChecked + '.</p>',
  '<div class="button-row"><a class="button primary" href="../#visa">Check your itinerary ↓</a></div></section>',
  ...policies.map(policyGroup),
  '<section class="content-section"><div class="section-heading"><h2>All 56 passport guides</h2></div><div class="country-grid">',
  ...guides.slice().sort((a, b) => passportName(a.code).localeCompare(passportName(b.code), 'en')).map(guide => countryLink(guide, './')),
  '</div></section>'
].join('\n');

function countryPage(guide, index) {
  const { code, slug, origin: from, gateway, onward } = guide;
  const country = passportName(code);
  const unilateral = policy.unilateral.includes(code);
  const mutual = policy.mutual.includes(code);
  const transit = policy.transit.includes(code);
  const hainan = policy.hainan.includes(code);
  const national = unilateral || mutual;
  const waiver = unilateral ? '30-day unilateral visa waiver' : '30-day bilateral visa agreement';
  const headline = national ? 'Up to 30 days visa-free' :
    transit ? 'Up to 240 hours in transit' : hainan ? 'A Hainan-only visa-free option' : 'Check your visa before booking';
  const waiverText = national
    ? 'Eligible ordinary passports from ' + country + ' can use the ' + waiver + ' for qualifying short visits, including round trips. ' +
      (unilateral ? (code === 'BN' ? 'Brunei has a separate waiver with no published expiry.' : 'The extension applies through ' + policy.expiry + '.') :
        'Review the agreement for passport conditions and any cumulative stay cap.')
    : 'Ordinary passports from ' + country + ' are outside the two nationwide 30-day lists covered by this guide. ' +
      (transit ? 'Consider the 240-hour transit route below.' : hainan ? 'A qualifying Hainan-only itinerary may be available.' :
        'Plan for the visa appropriate to your purpose for a mainland visit. A separate 24-hour airside transit option may apply during an onward journey.');
  const route = national ? from + ' → ' + gateway + ' → ' + from : from + ' → ' + gateway + ' → ' + onward;
  const routeNote = national ? 'A same-country return is possible under the nationwide short-visit waiver.' :
    transit ? 'The last place before mainland China and the first place afterward must be in different countries or regions. Check ports, seats and permitted travel areas. Hong Kong, Macao and Taiwan count as separate regions.' :
      hainan ? 'This illustrative route uses direct Hainan entry and international departure; a same-country return is permitted. Your stay must remain within Hainan under this waiver.' :
        'This route illustrates a mainland visit to plan with the appropriate visa. Confirm any airside transit exception separately.';
  const faqs = [
    ['Do travelers with a passport from ' + country + ' need a visa for China?', waiverText],
    ['Does ' + route + ' qualify for visa-free entry?', routeNote + ' Check actual schedules and all stops with your airline.'],
    ['Can travelers with a passport from ' + country + ' use the 240-hour transit waiver?',
      transit ? 'Yes, if you have an ordinary passport and a confirmed onward booking to a different country or region, and you use designated ports and stay in approved areas. The 240-hour clock starts at midnight following entry.' :
        'This nationality is outside the official 57-country list for 240-hour transit. A separate 24-hour transit rule may apply for qualifying onward itineraries.']
  ];
  if (code === 'MY') {
    faqs.push(['Malaysia to China visa: do Malaysians need a visa for China in 2027–2028?', 'Ordinary Malaysian passport holders can use the bilateral 30-day visa-free arrangement for qualifying visits to China. Before travel, confirm your passport validity and check that your planned stay, including any cumulative-stay limits under the agreement, remains eligible.']);
  } else if (code === 'ID') {
    faqs.push(['Visa China Indonesia: do Indonesian citizens get 30 days visa-free or 240-hour transit?', 'Indonesian citizens are not currently covered by China’s nationwide 30-day unilateral or bilateral visa-free lists. However, eligible Indonesian passport holders can use the 240-hour visa-free transit policy available to 57 nationalities when their route, port and onward ticket qualify, or the separate 30-day Hainan visa-free policy for a qualifying Hainan-only trip.']);
  } else if (code === 'PH') {
    faqs.push(['Philippines to China visa: is China visa-free for Philippine passports in 2027?', 'Philippine passport holders are not currently covered by mainland China’s nationwide 30-day visa-free policy or the 240-hour visa-free transit list, so they need an appropriate visa for a mainland China visit. A qualifying Hainan-only itinerary may use Hainan’s separate 30-day visa-free policy.']);
  } else if (code === 'RU') {
    faqs.push(['Visa requirements for Russian citizens traveling to China in 2026–2027: do Russians need a visa?', 'Check whether your exact travel dates fall under China’s active unilateral 30-day visa-free trial (extended through December 31, 2028 per the December 1, 2026 MFA notice for eligible listed nationalities) or Russia’s 57-country 240-hour visa-free transit and 30-day Hainan options. Always verify your ordinary passport validity (6+ months recommended) and confirm direct/transit routing with your airline before departure.']);
  } else if (code === 'KR') {
    faqs.push(['What new Korea-to-China flights launched in December 2026 under the 30-day visa-free policy?', 'Alongside China’s extended 30-day unilateral visa-free policy for South Korean ordinary passport holders (through December 31, 2028), Air Premia launched nonstop Incheon ↔ Ningbo flights on December 6, 2026 (~2 hours by high-speed rail to Shanghai), and Parata Air launches Yangyang ↔ Shanghai Pudong on December 21, 2026.']);
  }
  const applicable = [
    ...(unilateral ? [['Unilateral visa waiver FAQ', sources.unilateral], ['December 2026 renewal', sources.extension]] : []),
    ...(mutual ? [['Country-by-country agreements', sources.agreements]] : []),
    ['National Immigration Administration transit rules', sources.transit],
    ...(transit ? [['Designated ports and permitted areas', sources.ports]] : []),
    ...(hainan ? [['Hainan entry rules', sources.hainan]] : [])
  ];
  const body = [
    '<section class="guide-hero">',
    '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="../../">Home</a> / <a href="../">Visa guides</a> / ' + escape(country) + '</nav>',
    '<h1>China entry guide for <em>' + escape(country) + '</em> passports.</h1>',
    '<p>' + escape(waiverText) + '</p>',
    '<div class="button-row"><a class="button primary" href="../../?passport=' + code + '#visa">Check my itinerary ↗</a><a class="button secondary" href="../">All passport guides</a></div></section>',
    '<div class="guide-body"><article><h2>' + headline + '</h2>',
    '<h3>Example itinerary</h3>',
    '<p class="routes' + (national || transit || hainan ? '' : ' caution') + '">' + escape(route) + '</p>',
    '<p>' + escape(routeNote) + ' Routes illustrate the rules. Verify schedules, intermediate stops and ticket availability before booking.</p>',
    ...(transit && national ? ['<p>A separate qualifying third-country example is <strong>' + escape(from + ' → ' + gateway + ' → ' + onward) + '</strong>. Follow the authorized port and travel-area rules if using the transit waiver.</p>'] : []),
    ...(hainan ? ['<p>The Hainan-only policy can also cover eligible stays of up to 30 days. Arrive from outside mainland China and remain on the island during the visit.</p>'] : []),
    ...(code === 'GB' ? ['<p>The national waiver applies to ordinary British citizen passports. Check other British nationality classes separately.</p>'] : []),
    ...(code === 'US' ? ['<p>Los Angeles → Shanghai → Los Angeles does not qualify for 240-hour transit. Los Angeles → Shanghai → Tokyo, Hong Kong, Macao or Seoul can meet the third-place condition if all other rules are satisfied.</p>'] : []),
    '<p>Employment, long-term study and journalism generally require separate authorization.</p></article>',
    sourcePanel(applicable),
    '</div>'
  ].join('\n');
  const url = '/visa-free/' + slug + '/';
  urls.push(url);
  writePage('visa-free/' + slug + '/index.html', page({
    title: 'China Visa Requirements for ' + country + ' Passports | ChinaGoKit',
    description: 'Plan China travel with an ordinary passport from ' + country + '. ' +
      headline + '. See example routes, official sources and common visa questions.',
    url, base: '../../', body, faqs, esim: index % 2 ? 'holafly' : 'airalo'
  }));
}

function replaceBlock(html, name, content) {
  const start = '<!-- ' + name + ':start -->';
  const end = '<!-- ' + name + ':end -->';
  assert(html.includes(start) && html.includes(end), 'Missing generated homepage markers: ' + name);
  return html.slice(0, html.indexOf(start) + start.length) + '\n' + content + '\n  ' + html.slice(html.indexOf(end));
}

function articleCard(article, prefix, assetBase) {
  const thumb = article.heroImage
    ? '<img class="guide-card-thumb" src="' + assetBase + article.heroImage + '" alt="' + escape(article.heroAlt || article.title) + '" width="1200" height="805" loading="lazy">'
    : '';
  return '<a class="guide-card" href="' + prefix + article.slug + '/">' +
    '<div>' + thumb + '<p class="eyebrow">' + escape(article.category) + ' · ' + escape(article.readTime) + '</p>' +
    '<h3>' + escape(article.title) + '</h3>' +
    '<p>' + escape(article.heroSummary) + '</p></div>' +
    '<span class="card-more">Read guide ↗</span></a>';
}

function guideArticlePage(article) {
  const url = '/guides/' + article.slug + '/';
  urls.push(url);
  const primaryAttr = article.ctaPrimary.affKey ? ' data-aff-link="' + escape(article.ctaPrimary.affKey) + '"' : '';
  const secondaryAttr = article.ctaSecondary.affKey ? ' data-aff-link="' + escape(article.ctaSecondary.affKey) + '"' : '';
  const tocItems = article.toc.map(([href, label]) => '<li><a href="' + href + '">' + escape(label) + '</a></li>').join('');
  const sourceItems = article.sources.map(([label, href]) => '<li><a href="' + href + '">' + escape(label) + '</a></li>').join('');
  const related = seoArticles
    .filter(item => item.slug !== article.slug)
    .slice(0, 3)
    .map(item => articleCard(item, '../', '../../'))
    .join('\n');
  const banner = article.heroImage
    ? '<figure class="hero-image guide-banner"><img src="../../' + article.heroImage + '" alt="' + escape(article.heroAlt || article.title) + '" width="1200" height="805" fetchpriority="high"><figcaption><span class="photo-dot" aria-hidden="true"></span> ' + escape(article.heroCaption || article.title) + '</figcaption></figure>'
    : '';
  const body = [
    '<section class="guide-hero">',
    '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="../../">Home</a> / <a href="../">Guides</a> / ' + escape(article.category) + '</nav>',
    '<h1>' + article.heroHeadline + '</h1>',
    '<p>' + escape(article.heroSummary) + '</p>',
    '<div class="meta-row"><span>Policy &amp; Info Checked <time datetime="' + (article.slug === 'hainan-visa-free-travel-guide' ? policy.hainanReviewed : policy.reviewed) + '">' + (article.slug === 'hainan-visa-free-travel-guide' ? hainanChecked : checked) + '</time></span><span>' + escape(article.readTime) + '</span><span>ChinaGoKit Editorial · Check Policy First, Then Book</span></div>',
    '<div class="button-row">',
    '<a class="button primary"' + primaryAttr + ' href="' + article.ctaPrimary.href + '">' + escape(article.ctaPrimary.label) + '</a>',
    '<a class="button secondary"' + secondaryAttr + ' href="' + article.ctaSecondary.href + '">' + escape(article.ctaSecondary.label) + '</a>',
    '</div></section>',
    banner,
    '<div class="guide-body">',
    article.articleHtml.trim(),
    '<aside><h3>In this guide</h3><ol class="toc-list">' + tocItems + '</ol>' +
      '<h3>Official sources &amp; tools</h3><ul class="source-list">' + sourceItems + '</ul>' +
      '<p class="fineprint">Checked <time datetime="' + (article.slug === 'hainan-visa-free-travel-guide' ? policy.hainanReviewed : policy.reviewed) + '">' + (article.slug === 'hainan-visa-free-travel-guide' ? hainanChecked : checked) + '</time>. Confirm airline and border rules before travel.</p></aside>',
    '</div>',
    '<section class="content-section"><div class="section-heading"><h2>More China travel guides</h2><a class="text-link" href="../">All guides ↗</a></div>',
    '<div class="guide-cards-grid">' + related + '</div></section>'
  ].join('\n');

  writePage('guides/' + article.slug + '/index.html', page({
    title: article.metaTitle,
    description: article.description,
    url, base: '../../', body, faqs: article.faqs, esim: article.esim,
    ogImage: article.heroImage || 'great-wall.webp',
    ogImageAlt: article.heroAlt || 'A Great Wall watchtower among misty mountains'
  }));
}

const guidesHubFaq = [
  ['Are these China travel guides updated for 2026 and 2027?', 'Yes. All visa, transit and payment guides are updated against December 2026 official announcements, including the unilateral 30-day visa-free extension through December 31, 2028 and the 240-hour transit rules across 65 ports.'],
  ['Which guide should I read first before booking flights to China?', 'Start with the US 240-Hour Visa-Free Transit Guide (or the interactive Visa Checker on the homepage) before buying plane tickets so your route satisfies A → China → B if you need transit entry.'],
  ['Can I use Google, WhatsApp and Alipay together in China?', 'Yes. Set up Alipay and WeChat Pay with a foreign card before flying, and install an international roaming eSIM so your Western apps and Chinese payment apps work side by side without juggling a separate VPN.']
];

const guidesHubBody = [
  '<section class="guide-hero">',
  '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="../">Home</a> / Guides</nav>',
  '<h1>China travel <em>deep-dive guides.</em></h1>',
  '<p>Practical, insider-tested playbooks for independent travelers visiting China in 2026–2027: staying online without a VPN, nailing the 240-hour transit rule, and paying with Alipay without losing 3% in fees.</p>',
  '<div class="button-row"><a class="button primary" href="../#visa">Open interactive toolkit ↓</a><a class="button secondary" href="../visa-free/">56 passport guides</a></div></section>',
  '<section class="content-section"><div class="section-heading"><h2>Featured playbooks</h2></div><div class="guide-cards-grid">',
  ...seoArticles.map(article => articleCard(article, './', '../')),
  '</div></section>'
].join('\n');

assert.equal(guides.length, 56);
assert.equal(new Set(guides.map(guide => guide.slug)).size, guides.length);
assert.equal(byCode.size, guides.length);
for (const [key, count] of Object.entries({ unilateral: 50, mutual: 29, transit: 57, hainan: 81 })) {
  assert.equal(policy[key].length, count, key);
  assert.equal(new Set(policy[key]).size, count, key + ' has duplicate passports');
}
writePage('visa-free/index.html', page({
  title: 'China Visa-Free Countries & Transit Rules | ChinaGoKit',
  description: 'Browse China visa-free countries, 240-hour transit and Hainan rules. Find 56 passport guides, illustrative routes and official policy links.',
  url: '/visa-free/', base: '../', body: directoryBody, faqs: directoryFaq, esim: 'holafly'
}));
guides.forEach(countryPage);
const transitCheckerFaq = [
  ['How does the China 240-hour visa-free transit A → China → B rule work?', 'The country or region immediately BEFORE your flight, train or ferry enters Mainland China (Leg A) must be different from the country or region immediately AFTER you leave Mainland China (Leg B). Same-country round trips like US → Shanghai → US do not qualify and airlines will deny boarding without a visa.'],
  ['Do Hong Kong, Macao and Taiwan count as valid third regions for 240-hour transit?', 'Yes. Under China’s National Immigration Administration (NIA) rules, Hong Kong SAR, Macao SAR and Taiwan count as separate regions from Mainland China and from other countries. For example, US → Hong Kong → Shanghai → US or US → Beijing → Hong Kong → US both satisfy the A ≠ B rule.'],
  ['When does the 240-hour clock actually start?', 'The 240-hour countdown does NOT start the minute your plane lands. It starts at 00:00 (midnight) on the day AFTER your entry. For example, if you land in Shanghai on May 1 at 06:00, your 240 hours begin May 2 at 00:00 and you must clear exit immigration by May 11 at 23:59.'],
  ['Can I fly into Beijing and leave from Shanghai on a 240-hour transit waiver?', 'Yes! China’s expanded 240-hour policy allows cross-province travel across 24 permitted provincial-level areas and open-jaw entry/exit through any of the 65 designated NIA ports — for instance, flying into Beijing (PEK), riding the bullet train through Xi’an to Shanghai, and flying out of Shanghai Pudong (PVG).'],
  ['Can I visit Tibet or Xinjiang on the 240-hour visa-free transit?', 'No. Tibet (Lhasa), Xinjiang (Urumqi/Kashgar), Qinghai, Gansu, Inner Mongolia, Ningxia and Jilin are outside the 24 permitted 240-hour transit areas. Visiting Tibet also requires a Tibet Travel Permit arranged through a licensed agency plus a standard Chinese visa (or qualifying 30-day national entry + Tibet permit).'],
  ['What is the difference between 240-hour transit and flying via Guangzhou (CAN) to Hainan visa-free?', 'The 240-hour (10-day) transit waiver covers 57 countries across 24 mainland provinces on an A → China → B route. Separately, starting February 1, 2027 under NIA Announcement No. 9, citizens of the 81 Hainan 30-day visa-free countries may fly into Guangzhou Baiyun Airport (CAN), stay within Guangzhou during a 24-hour transfer, and connect domestically to Haikou or Sanya for up to 30 days in Hainan (on departure, exit directly from an open Hainan port or via CAN within 24 hours).']
];
const transitCheckerBody = [
  '<section class="guide-hero">',
  '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="../">Home</a> / 240-Hour Transit Compliance Checker</nav>',
  '<h1>China 240-hour transit <em>compliance checker.</em></h1>',
  '<p>Test your exact flight legs, ports, dates, and Chinese provinces against all 6 official National Immigration Administration (NIA) rules before booking tickets or heading to airport check-in.</p>',
  '<div class="meta-row"><span>Updated <time datetime="' + policy.reviewed + '">' + checked + '</time></span><span>57 Countries · 65 Ports · 24 Provinces</span><span>100% Free Interactive Audit</span></div>',
  '</section>',
  '<section class="content-section" aria-label="240-hour transit compliance audit tool">',
  '<div class="tool-panel" style="border-top: 1px solid var(--rule); border-radius: 10px;">',
  '<div data-transit-checker></div>',
  '<p class="fineprint">This tool screens itineraries against published NIA 240-hour transit rules as of ' + checked + '. Airlines verify Timatic at check-in and Chinese border officers make final admission decisions. <a href="tel:+8612367">NIA 24-hour hotline +86-12367</a> · <a href="' + sources.ports + '">Official NIA 65 ports &amp; 24 areas ↗</a></p>',
  '</div></section>',
  '<section class="content-section">',
  '<div class="guide-body"><article class="article-prose">',
  '<h2>Quick Cheat Sheet: Valid vs. Rejected 240-Hour Routes</h2>',
  '<p>Most boarding denials happen because travelers confuse their <em>home country</em> with <em>Leg A / Leg B</em>. Immigration only looks at the stop <strong>immediately before</strong> entering Mainland China and the stop <strong>immediately after</strong> leaving Mainland China.</p>',
  '<div class="guide-table-wrap"><table class="guide-table"><thead><tr><th>Example Flight Itinerary</th><th>Leg A → Leg B</th><th>Verdict</th><th>Why</th></tr></thead><tbody>',
  '<tr><td>Los Angeles → Shanghai → Tokyo → Los Angeles</td><td>US → Japan</td><td><strong>✓ Compliant</strong></td><td>US ≠ Japan; separate onward ticket or connecting ticket works.</td></tr>',
  '<tr><td>New York → Beijing → New York (direct round-trip)</td><td>US → US</td><td><strong>✕ Rejected</strong></td><td>Same country on both ends; airlines will deny boarding without a visa.</td></tr>',
  '<tr><td>San Francisco → Hong Kong → Shanghai → San Francisco</td><td>Hong Kong → US</td><td><strong>✓ Compliant</strong></td><td>Last stop before Mainland China is Hong Kong SAR (HK ≠ US).</td></tr>',
  '<tr><td>Seattle → Beijing (train to Xi’an &amp; Shanghai) → Seoul</td><td>US → South Korea</td><td><strong>✓ Compliant</strong></td><td>Cross-province open-jaw travel across the 24 permitted areas is allowed.</td></tr>',
  '<tr><td>London → Beijing → London (UK passport)</td><td>UK → UK</td><td><strong>★ 30-Day Free</strong></td><td>UK passports qualify for 30-day nationwide visa-free entry through ' + policy.expiry + '.</td></tr>',
  '</tbody></table></div>',
  '<h2>24 Permitted Provinces vs. 7 Restricted Regions</h2>',
  '<p>Under China’s expanded 240-hour visa-free transit policy, travelers may move freely across <strong>24 provincial-level areas</strong>: Beijing, Tianjin, Hebei, Liaoning, Heilongjiang (Harbin only), Shanghai, Jiangsu, Zhejiang, Anhui, Fujian, Jiangxi, Shandong, Henan, Hubei, Hunan, Guangdong, Guangxi (12 cities incl. Guilin), Hainan, Chongqing, Sichuan (11 cities incl. Chengdu), Guizhou, Yunnan (9 areas incl. Kunming/Lijiang/Dali), Shaanxi (Xi’an), and Shanxi (Taiyuan/Datong).</p>',
  '<div class="callout warn"><p><strong>Do NOT include these 7 regions on a 240-hour transit trip:</strong> Tibet (Xizang), Xinjiang, Qinghai, Gansu, Inner Mongolia, Ningxia, and Jilin are outside the 240-hour permitted area. Staying within approved cities/provinces is mandatory.</p></div>',
  '<h2>Airport Check-In Survival Checklist</h2>',
  '<ul><li><strong>Passport validity:</strong> At least 3 months remaining from arrival date (6 months recommended by many airlines).</li><li><strong>Confirmed onward ticket:</strong> Must show your name, confirmed seat, and departure date to Leg B within 240 hours (standby/open tickets are rejected). Print a PDF copy!</li><li><strong>Allow extra check-in time:</strong> Arrive 3 hours early at departure; tell the desk agent clearly: <em>“I am traveling under China’s 240-hour Visa-Free Transit (TWOV) policy.”</em></li><li><strong>Full step-by-step walkthrough:</strong> Read our <a href="../guides/us-240-hour-transit-china/">US 240-Hour Visa-Free Transit Guide</a> or <a href="../guides/10-day-china-itinerary-240-hour-transit/">10-Day China 240h Itinerary</a>.</li></ul>',
  '</article>',
  sourcePanel([
    ['NIA 240-hour transit official rules', sources.transit],
    ['65 designated ports & 24 areas', sources.ports],
    ['30-day unilateral waiver (through 2028)', sources.extension],
    ['56 passport visa guides', '../visa-free/'],
    ['US 240h transit step-by-step guide', '../guides/us-240-hour-transit-china/']
  ]),
  '</div></section>'
].join('\n');
urls.push('/240-hour-transit-checker/');
writePage('240-hour-transit-checker/index.html', page({
  title: 'China 240-Hour Transit Compliance Checker (A → China → B) | ChinaGoKit',
  description: 'Free interactive China 240-hour visa-free transit compliance checker. Audit your passport, A→China→B flights, 65 NIA ports, 24 provinces, and exact midnight exit deadline.',
  url: '/240-hour-transit-checker/', base: '../', body: transitCheckerBody, faqs: transitCheckerFaq, esim: 'airalo',
  ogImage: 'images/china-airport-transit.webp',
  ogImageAlt: 'Sculptural modern Chinese international airport terminal bathed in warm morning light',
  extraScripts: ['data.js', 'transit-tool.js']
}));
const itineraryPlannerFaq = [
  ['How many cities should I visit in 10 days in China?', 'For a balanced 10-day trip (including 240-hour visa-free transit), 3 cities—such as Beijing, Xi’an and Shanghai—or 3–4 connected Southwest cities like Chengdu, Chongqing and Guilin work best without spending every second day packing.'],
  ['Can I follow these itineraries using China’s 240-hour visa-free transit?', 'Yes, all 5-day, 7-day and 10-day routes generated here stay strictly inside China’s 24 permitted 240-hour transit provinces. Remember to confirm an A → Mainland China → B flight structure with our 240-Hour Transit Compliance Checker before booking.'],
  ['How accurate is the high-speed rail and budget estimate?', 'Rail durations reflect typical Fuxing bullet-train times between central stations, and budget totals reuse the same ChinaGoKit ground-cost model (hotel room sharing, meals, trains, local transit, tickets and eSIMs, excluding international flights).'],
  ['When should foreigners book bullet trains and attraction tickets in China?', 'China high-speed rail tickets generally open 15 days ahead (Trip.com lets you pre-reserve earlier), while major sights like the Forbidden City, Terracotta Warriors and Chengdu Panda Base sell out days in advance during peak seasons.']
];
const itineraryPlannerBody = [
  '<section class="guide-hero">',
  '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="../">Home</a> / China Itinerary &amp; Budget Planner</nav>',
  '<h1>China itinerary <em>&amp; budget planner.</em></h1>',
  '<p>Build a practical 5, 7, 10 or 14-day China route in seconds—complete with bullet-train connections, 240-hour transit compatibility, live group cost estimates, and matching city guides.</p>',
  '<div class="meta-row"><span>Updated <time datetime="' + policy.reviewed + '">' + checked + '</time></span><span>5 / 7 / 10 / 14 Days · 4 Themes · 4 Gateways</span><span>100% Free Interactive Planner</span></div>',
  '</section>',
  '<section class="content-section" aria-label="Interactive China itinerary planner">',
  '<div class="tool-panel" style="border-top: 1px solid var(--rule); border-radius: 10px;">',
  '<div data-itinerary-planner></div>',
  '<p class="fineprint">Need to double-check flights before booking? Test your route with our <a href="../240-hour-transit-checker/">240-Hour Transit Compliance Checker ↗</a> or build <a href="../#cards">offline Chinese taxi &amp; food allergy cards ↗</a>.</p>',
  '</div></section>'
].join('\n');
urls.push('/china-itinerary-planner/');
writePage('china-itinerary-planner/index.html', page({
  title: 'China Itinerary & Budget Planner (5, 7, 10 & 14 Days) | ChinaGoKit',
  description: 'Free interactive China trip itinerary and budget generator. Build 5, 7, 10 or 14-day routes across Beijing, Xi’an, Shanghai, Chengdu, Guilin and Zhangjiajie with high-speed rail times.',
  url: '/china-itinerary-planner/', base: '../', body: itineraryPlannerBody, faqs: itineraryPlannerFaq, esim: 'holafly',
  ogImage: 'images/guilin-li-river.webp',
  ogImageAlt: 'Guilin Li River emerald karst mountains reflected at dawn with a traditional bamboo raft near Xingping',
  extraScripts: ['data.js', 'itinerary-tool.js']
}));
const readyCheckerFaq = [
  ['How do I know if my phone supports a China travel eSIM?', 'Most carrier-unlocked iPhones (XR/XS and newer bought outside Mainland China), unlocked Google Pixel 4–9 and Samsung Galaxy S20–S25/Z models support eSIM. However, iPhones purchased in Mainland China (and many Hong Kong dual-physical-SIM models) do NOT support eSIM—always verify in Settings → Cellular/Mobile Service before buying.'],
  ['Will a China travel eSIM let me use Google, WhatsApp and Instagram without a VPN?', 'Yes—international roaming eSIMs (such as Airalo and Yesim) route your cellular data through offshore gateways like Hong Kong or Singapore, so Western apps work natively on mobile data. Note that hotel or café Wi-Fi is still subject to local mainland filters unless you also have a backup VPN installed before arrival.'],
  ['When should I install my China eSIM and link Alipay?', 'Complete BOTH at home 24–48 hours before flying while you still have unrestricted Wi-Fi and SMS access for bank 2FA codes. Do not wait until landing at a Chinese airport.'],
  ['Is this China Ready Score checklist free and saved privately?', 'Yes—100% free with no account required. Your checklist progress is stored locally in your own browser so you can come back before departure and finish every item.'],
  ['Does Airalo, Yesim or Saily work in China without a VPN?', 'International roaming eSIM plans from Airalo, Yesim and Saily route cellular data through offshore gateways outside mainland China’s firewall, allowing Western apps like Google, WhatsApp and Instagram to work on mobile data without a separate VPN. Always confirm your chosen plan specifies mainland China coverage and remember that hotel Wi-Fi still needs a backup VPN.']
];
const readyCheckerBody = [
  '<section class="guide-hero">',
  '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="../">Home</a> / China Ready Score &amp; eSIM Checker</nav>',
  '<h1>China ready score <em>&amp; eSIM checker.</em></h1>',
  '<p>Score your pre-flight preparation in 60 seconds, check whether your phone actually supports a no-VPN China eSIM, and pick the right data plan before boarding.</p>',
  '<div class="meta-row"><span>Updated <time datetime="' + policy.reviewed + '">' + checked + '</time></span><span>8-Point Pre-Flight Audit · Phone eSIM Check</span><span>100% Free Interactive Tool</span></div>',
  '</section>',
  '<section class="content-section" aria-label="China Ready Score and eSIM compatibility tool">',
  '<div data-ready-checker></div>',
  '</section>'
].join('\n');
urls.push('/china-ready-esim-checker/');
writePage('china-ready-esim-checker/index.html', page({
  title: 'China Trip Ready Score & eSIM Compatibility Checker (2027) | ChinaGoKit',
  description: 'Free interactive China pre-departure checklist (Ready Score 0–100%) and phone eSIM compatibility recommender. Check iPhone, Samsung and Pixel eSIM support and compare Airalo vs Yesim.',
  url: '/china-ready-esim-checker/', base: '../', body: readyCheckerBody, faqs: readyCheckerFaq, esim: 'airalo',
  ogImage: 'images/china-cafe-pay.webp',
  ogImageAlt: 'Modern Chinese cafe counter representing seamless mobile payments and travel connectivity',
  extraScripts: ['ready-tool.js']
}));
urls.push('/guides/');
writePage('guides/index.html', page({
  title: 'China Travel Guides 2026–2027: eSIM, 240h Transit & Alipay | ChinaGoKit',
  description: 'In-depth English travel guides for visiting China in 2026–2027: best no-VPN eSIMs, US 240-hour visa-free transit routes, and avoiding the Alipay 3% fee.',
  url: '/guides/', base: '../', body: guidesHubBody, faqs: guidesHubFaq, esim: 'airalo'
}));
seoArticles.forEach(guideArticlePage);
const featuredSlugs = [
  'top-historic-landmarks-china-unesco',
  'chinese-food-night-markets-guide',
  'is-china-safe-for-tourists-2027',
  'china-public-transportation-guide',
  'best-china-esim',
  'us-240-hour-transit-china',
  'alipay-wechat-pay-foreigners',
  'chengdu-panda-base-chongqing-independent-travel',
  'guilin-li-river-yangshuo-travel-guide'
];
const featuredArticles = featuredSlugs.map(slug => seoArticles.find(a => a.slug === slug)).filter(Boolean);
let index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
index = replaceBlock(index, 'home-articles', featuredArticles.map(article => articleCard(article, 'guides/', '')).join('\n'));
index = replaceBlock(index, 'home-guides', popular.map(code => countryLink(byCode.get(code), 'visa-free/')).join('\n'));
index = replaceBlock(index, 'home-faq', faqDetails(homeFaq));
index = replaceBlock(index, 'home-faq-json', faqJson(homeFaq));
writePage('index.html', index);

const hainanUpdatedPaths = new Set([
  '/', '/visa-free/', '/guides/', '/guides/hainan-visa-free-travel-guide/',
  '/240-hour-transit-checker/', '/china-itinerary-planner/',
  ...guides.filter(guide => policy.hainan.includes(guide.code)).map(guide => '/visa-free/' + guide.slug + '/')
]);
const totalPages = 58 + 4 + seoArticles.length;
assert.equal(new Set(urls).size, totalPages);
writePage('sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(url => '  <url><loc>' + origin + url + '</loc><lastmod>' + (hainanUpdatedPaths.has(url) ? policy.hainanReviewed : policy.reviewed) + '</lastmod></url>'),
  '</urlset>\n'
].join('\n'));
writePage('robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n');
console.log('Generated 56 passport guides, 1 visa directory, 1 guides hub, ' + seoArticles.length + ' SEO long-form guides, and 1 home page (' + totalPages + ' sitemap URLs).');
