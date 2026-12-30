'use strict';

const assert = require('node:assert/strict');
const { existsSync, readFileSync, readdirSync } = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { assessVisa, assessTransit240, compute240Window, buildChinaItinerary, estimateBudget, guides, paymentFee, policy, passportCodes, passportName } = require('./data.js');
const { seoArticles } = require('./guides-content.js');

const root = __dirname;
const origin = 'https://mychinagokit.com';
const read = file => readFileSync(path.join(root, file), 'utf8');
const rootScripts = readdirSync(root).filter(file => file.endsWith('.js'));
for (const file of rootScripts) execFileSync(process.execPath, ['--check', path.join(root, file)]);

const expected = [
  '/',
  '/visa-free/',
  ...guides.map(guide => '/visa-free/' + guide.slug + '/'),
  '/240-hour-transit-checker/',
  '/china-itinerary-planner/',
  '/china-ready-esim-checker/',
  '/guides/',
  ...seoArticles.map(article => '/guides/' + article.slug + '/')
];
const totalPages = expected.length;
const sitemapUrls = Array.from(read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => url);
assert.equal(new Set(sitemapUrls).size, totalPages);
assert.deepEqual(sitemapUrls, expected.map(url => origin + url));
assert.equal(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'), true);

const titles = new Set();
const descriptions = new Set();
for (const url of expected) {
  const html = read('.' + url + 'index.html');
  assert(html.includes('<link rel="canonical" href="' + origin + url + '">'), url);
  assert(html.includes('<meta property="og:url" content="' + origin + url + '">'), url);
  const ogImgMatch = html.match(/<meta property="og:image" content="([^"]+)">/);
  assert(ogImgMatch && ogImgMatch[1].startsWith(origin + '/'), url);
  const ogImgFile = '.' + decodeURIComponent(new URL(ogImgMatch[1]).pathname);
  assert(existsSync(path.join(root, ogImgFile)), url + ' missing og:image file ' + ogImgFile);
  titles.add(html.match(/<title>([^<]+)<\/title>/)[1]);
  descriptions.add(html.match(/<meta name="description" content="([^"]+)"/)[1]);
  const faq = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
  assert.equal(faq['@type'], 'FAQPage', url);
  assert.equal(faq.mainEntity.length, Array.from(html.matchAll(/<details><summary>/g)).length, url);
  assert(faq.mainEntity.length >= 3, url);
  assert(html.includes('data-affiliates') && html.includes('Before You Land'), url);
  assert(html.includes('https://tp-em.com/NjEwNjAz.js?t=610603'), url + ' missing Travelpayouts Drive script');
  for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (!href.startsWith('#') && !href.startsWith('tel:')) {
      const target = new URL(href, origin + url);
      if (target.origin === origin) {
        const candidate = '.' + decodeURIComponent(target.pathname);
        const file = target.pathname.endsWith('/') ? candidate + 'index.html' : candidate;
        assert(existsSync(path.join(root, file)), url + ' references missing ' + href);
      }
    }
  }
}
assert.equal(titles.size, totalPages, 'Every page needs a unique title');
assert.equal(descriptions.size, totalPages, 'Every page needs a unique description');
assert(readFileSync(path.join(root, 'card-chinese.woff2')).subarray(0, 4).equals(Buffer.from('wOF2')));

assert.equal(assessVisa('US', 7, 'return', 'visit'), 'roundTrip');
assert.equal(assessVisa('US', 10, 'transit', 'visit'), 'transit');
assert.equal(assessVisa('US', 11, 'transit', 'visit'), 'visa');
assert.equal(assessVisa('GB', 30, 'return', 'visit'), 'unilateral');
assert.equal(assessVisa('CA', 31, 'return', 'visit'), 'visa');
assert.equal(assessVisa('SG', 30, 'return', 'visit'), 'mutual');
// NIA Announcement No. 9, effective 2026-12-18: exact official 81-country Hainan cohort.
const officialHainan = 'AT BE CZ DK EE FI FR DE GR HU IS IT LV LT LU MT NL PL PT SK SI ES SE CH MC RU GB IE CY BG RO UA RS HR BA ME MK AL BY NO MD KR JP SG MY TH KZ PH ID BN AE QA VN KG LA TL NP JO US CA MX BR AR CL TT NI BO GY JM AU NZ PG CK FM VU NU NR KI TN TZ ZM'.split(' ');
assert.equal(officialHainan.length, 81);
assert.deepEqual([...policy.hainan].sort(), [...officialHainan].sort());
assert.equal(new Set([...policy.hainan, ...policy.unilateral, ...policy.mutual]).size, 108);
assert.equal(policy.sources.hainan, 'https://en.nia.gov.cn/n147418/n147468/c243794/content.html');
const addedHainan = 'MD LA TL NP JO PG CK FM VU NU NR KI TT NI BO GY JM TN TZ ZM'.split(' ');
for (const code of addedHainan) {
  assert(passportCodes.includes(code), code + ' is missing from the passport picker');
  for (const days of [1, 7, 30]) assert.equal(assessVisa(code, days, 'hainan', 'visit'), 'hainan', code);
  assert.equal(assessVisa(code, 31, 'hainan', 'visit'), 'visa', code);
  assert.equal(assessVisa(code, 7, 'hainan', 'restricted'), 'restricted', code);
  assert.equal(assessVisa(code, 7, 'return', 'visit'), 'visa', code);
  assert.equal(assessVisa(code, 7, 'transit', 'visit'), 'visa', code);
  assert(!policy.unilateral.includes(code) && !policy.mutual.includes(code) && !policy.transit.includes(code), code);
}
assert.equal(passportName('CK'), 'Cook Islands');
assert.equal(passportName('NU'), 'Niue');
const hainanDirectory = read('visa-free/index.html').split('30-day Hainan-only entry (81 countries)')[1].split('</section>')[0];
assert.equal((hainanDirectory.match(/<(?:a|span)(?: |[>])/g) || []).length, 82); // official source plus 81 entries
assert(hainanDirectory.includes('All 81 nationalities'));
assert(!hainanDirectory.includes('61 verified codes'));
const hainanGuide = read('guides/hainan-visa-free-travel-guide/index.html');
assert(hainanGuide.includes('February 1, 2027'));
assert(hainanGuide.includes('Depart directly from an open Hainan port internationally, or connect via'));
assert(hainanGuide.includes('depart internationally directly from an open Hainan port or via CAN within 24 hours'));
assert(read('visa-free/nepali-citizens/index.html').includes('Kathmandu → Sanya → Kathmandu'));
assert(read('index.html').includes('data.js?v=20261230hainan'));
assert(read('index.html').includes('Hainan update checked'));
assert.equal(assessVisa('VN', 30, 'hainan', 'visit'), 'hainan');
assert.equal(assessVisa('PH', 30, 'hainan', 'visit'), 'hainan');
assert.equal(assessVisa('PH', 7, 'transit', 'visit'), 'visa');
assert.equal(assessVisa('IN', 1, 'transit', 'visit'), 'shortTransit');
assert.equal(assessVisa('FR', 7, 'return', 'restricted'), 'restricted');
assert.deepEqual(estimateBudget(3, 3, 'mid', 2).items.map(([, amount]) => amount), [3120, 1440, 2280, 495, 720, 255]);
assert.equal(estimateBudget(3, 3, 'mid', 2).total, 8310);
assert.deepEqual([0, 199.99, 200, 200.01, 250, 1000].map(paymentFee), [0, 0, 0, 6, 7.5, 30]);

// 240-hour transit compliance engine tests
assert.equal(compute240Window('2027-05-01', '2027-05-11').valid, true);
assert.equal(compute240Window('2027-05-01', '2027-05-12').valid, false);
assert.equal(compute240Window('2027-05-01', '2027-05-12').overBy, 1);
assert.equal(compute240Window('2027-05-10', '2027-05-05').reason, 'reversed');
assert.equal(assessTransit240({ passport: 'US', origin: 'US', onward: 'JP', entryPort: 'PVG', exitPort: 'PVG', arrivalDate: '2027-05-01', departureDate: '2027-05-09', areas: ['shanghai'] }).status, 'pass');
assert.equal(assessTransit240({ passport: 'US', origin: 'US', onward: 'US', entryPort: 'PEK', exitPort: 'PEK', arrivalDate: '2027-05-01', departureDate: '2027-05-08', areas: ['beijing'] }).status, 'fail');
assert.equal(assessTransit240({ passport: 'US', origin: 'HK', onward: 'US', entryPort: 'PVG', exitPort: 'PVG', arrivalDate: '2027-05-01', departureDate: '2027-05-10', areas: ['shanghai', 'jiangsu'] }).status, 'pass');
assert.equal(assessTransit240({ passport: 'US', origin: 'US', onward: 'KR', entryPort: 'PEK', exitPort: 'PVG', arrivalDate: '2027-05-01', departureDate: '2027-05-11', areas: ['beijing', 'shaanxi', 'shanghai'] }).status, 'pass');
assert.equal(assessTransit240({ passport: 'US', origin: 'US', onward: 'JP', entryPort: 'PEK', exitPort: 'PEK', arrivalDate: '2027-05-01', departureDate: '2027-05-08', areas: ['beijing', 'tibet'] }).status, 'fail');
assert.equal(assessTransit240({ passport: 'US', origin: 'US', onward: 'JP', entryPort: 'OTHER_NON_PORT', exitPort: 'PVG', arrivalDate: '2027-05-01', departureDate: '2027-05-08', areas: ['shanghai'] }).status, 'fail');
assert.equal(assessTransit240({ passport: 'US', origin: 'US', onward: 'JP', entryPort: 'PVG', exitPort: 'PVG', arrivalDate: '2027-05-01', departureDate: '2027-05-08', areas: ['shanghai'], confirmedTicket: false }).status, 'warn');
assert.equal(assessTransit240({ passport: 'GB', origin: 'GB', onward: 'GB', entryPort: 'PEK', exitPort: 'PEK', arrivalDate: '2027-05-01', departureDate: '2027-05-10', areas: ['beijing'] }).status, 'bonus30');

// China itinerary builder unit tests
const validGuideSlugs = new Set(seoArticles.map(a => a.slug));
for (const cfg of [
  { days: 5, theme: 'classic', gateway: 'PEK', pace: 'relaxed', travelers: 2, tier: 'mid' },
  { days: 7, theme: 'classic', gateway: 'PVG', pace: 'balanced', travelers: 2, tier: 'backpacker' },
  { days: 10, theme: 'transit240', gateway: 'PEK', pace: 'fast', travelers: 1, tier: 'mid' },
  { days: 10, theme: 'nature', gateway: 'TFU', pace: 'balanced', travelers: 2, tier: 'mid' },
  { days: 14, theme: 'food', gateway: 'CAN', pace: 'relaxed', travelers: 4, tier: 'luxury' },
  { days: 7, theme: 'nature', gateway: 'CAN', pace: 'balanced', travelers: 2, tier: 'mid' }
]) {
  const plan = buildChinaItinerary(cfg);
  assert.equal(plan.daysPlan.length, cfg.days);
  assert.equal(plan.transit240Friendly.eligible, cfg.days <= 10);
  assert.equal(plan.budget.total, estimateBudget(cfg.days, cfg.travelers, cfg.tier, Math.max(0, plan.cities.length - 1)).total);
  for (const day of plan.daysPlan) {
    assert(validGuideSlugs.has(day.guideSlug), 'Unknown itinerary guideSlug: ' + day.guideSlug);
  }
}

console.log('Checked ' + rootScripts.length + ' JS files, ' + totalPages + ' unique pages, local links, FAQ schema, policy cases, budget and both sides of the ¥200 threshold.');
