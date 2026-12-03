'use strict';

// 3 篇高佣金转化英文 SEO 长文攻略（HTML <article> 内容）
// 由 build-seo-pages.js 自动生成到 /guides/<slug>/index.html 并写入 sitemap.xml
const { policy } = require('./data.js');

const seoArticles = [
  {
    slug: 'best-china-esim',
    category: 'Connectivity & eSIM',
    readTime: '7 min read',
    esim: 'airalo',
    title: 'Best China eSIM in 2027 (No VPN Needed)',
    metaTitle: 'Best China eSIM in 2027 (No VPN Needed) | ChinaGoKit',
    description: 'Compare the best China eSIMs for 2027 that work with Google, WhatsApp, Instagram and Maps without a separate VPN. Airalo vs Holafly setup checklist.',
    heroHeadline: 'Best China eSIM in <em>2027 (No VPN Needed).</em>',
    heroSummary: 'How foreign roaming eSIMs keep Google, WhatsApp, Instagram and Gmail working the second your plane lands in China—and how to choose between Airalo and Holafly.',
    ctaPrimary: { label: 'Check China eSIM plans ↗', href: 'https://www.airalo.com/china-esim', affKey: 'esimAiralo' },
    ctaSecondary: { label: 'Estimate full trip budget', href: '../../#budget' },
    toc: [
      ['#why-esim', 'Why an international eSIM beats local SIMs'],
      ['#comparison', 'Airalo vs. Holafly vs. Local SIM (2027)'],
      ['#which-plan', 'Which eSIM should you choose?'],
      ['#setup-checklist', '5-minute pre-flight setup checklist'],
      ['#wifi-trap', 'Watch out for hotel & airport Wi-Fi']
    ],
    sources: [
      ['ChinaGoKit Budget & Fee Calculator', '../../#budget'],
      ['Alipay & WeChat Pay 3% Fee Guide', '../alipay-wechat-pay-foreigners/'],
      ['US 240-Hour Transit Visa Guide', '../us-240-hour-transit-china/']
    ],
    faqs: [
      ['Do I still need a VPN if I buy a China travel eSIM?', 'When you are using cellular data on an international roaming eSIM (such as Airalo or Holafly), your traffic typically routes through a hub like Hong Kong or Singapore, so Google, WhatsApp, Instagram and Gmail usually work without turning on a VPN. However, the moment you switch to Chinese hotel or café Wi-Fi, those apps will be blocked unless you also have a working VPN.'],
      ['Should I install my China eSIM before flying or after landing?', 'Install it at home over fast Wi-Fi 1–2 days before departure, while keeping the line turned off. Do not wait until you land at a Chinese airport, because app stores and eSIM activation servers can be slow or restricted on local airport Wi-Fi.'],
      ['Will an eSIM give me a Chinese +86 phone number?', 'Most data-only travel eSIMs (including Airalo and Holafly) do not include a local +86 phone number. For most tourists this is fine: Alipay, WeChat Pay, Didi (inside Alipay) and Trip.com all accept foreign mobile numbers for sign-up and verification.'],
      ['How much data do I need for 10 to 14 days in China?', 'Most travelers who use Amap/Apple Maps, Alipay QR codes, translation apps, WhatsApp and moderate photo sharing use about 0.8 GB to 1.5 GB per day—roughly 10 GB to 20 GB for a two-week trip.']
    ],
    articleHtml: `
<article class="article-prose">
  <h2 id="why-esim">Why an international eSIM is the easiest way to stay online in China</h2>
  <p>If you buy a local Chinese SIM card at Beijing Capital or Shanghai Pudong Airport—or connect to hotel Wi-Fi—your internet traffic stays inside mainland China’s network filters. That means Google Maps, Gmail, WhatsApp, Instagram, YouTube, iMessage search features and ChatGPT are blocked unless you maintain a separate VPN that happens to work that week.</p>
  <p>An international <strong>travel eSIM</strong> solves this cleanly because of how mobile roaming works. Even though your phone connects to local 4G/5G towers (such as China Mobile or China Unicom), your data is routed back through an offshore gateway—usually Hong Kong or Singapore. As a result, your normal Western apps work immediately when you taxi to the gate, <em>and</em> essential Chinese apps like Alipay, WeChat, Didi and Amap work at the exact same time.</p>

  <div class="callout positive">
    <strong>Quick insider rule:</strong> Install your eSIM on home Wi-Fi before you board. Keep your home SIM active only for receiving bank 2FA SMS codes (turn off data roaming on your home SIM), and set the China eSIM as your Mobile Data line once you land.
  </div>

  <h2 id="comparison">China connectivity options compared for 2027</h2>
  <p>Here is how the four main ways to get internet in China compare for a typical 7-to-14-day independent trip:</p>
  <div class="guide-table-wrap">
    <table class="guide-table">
      <thead>
        <tr>
          <th>Option</th>
          <th>Western apps work without VPN?</th>
          <th>Best for</th>
          <th>Main catch</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Airalo China eSIM</strong></td>
          <td>Yes (roaming data)</td>
          <td>Budget-conscious travelers, 5–20 GB trips, easy top-ups</td>
          <td>Data-only (no +86 voice number); track GB usage if uploading heavy video</td>
        </tr>
        <tr>
          <td><strong>Yesim Unlimited eSIM</strong></td>
          <td>Yes (roaming data)</td>
          <td>Heavy social/video users, remote workers, stress-free unlimited days</td>
          <td>Higher daily cost than small GB packs; fair-usage speed policy can apply on extreme usage</td>
        </tr>
        <tr>
          <td><strong>Airport Local SIM</strong></td>
          <td>No (requires working VPN)</td>
          <td>Long stays needing a +86 number for local deliveries or calls</td>
          <td>Queues at arrival hall, passport registration, blocked Western apps</td>
        </tr>
        <tr>
          <td><strong>Home Carrier Roaming</strong></td>
          <td>Yes</td>
          <td>Short 1–2 day layovers if already included in your plan</td>
          <td>Often $10–$12/day on US/Canadian carriers—quickly exceeds $100+</td>
        </tr>
      </tbody>
    </table>
  </div>

  <h2 id="which-plan">Airalo vs. Holafly: which China eSIM should you pick?</h2>
  <h3>1. Choose Airalo if you want the best value per gigabyte</h3>
  <p>For most travelers spending 7 to 14 days visiting Beijing, Xi’an, Chengdu and Shanghai, <strong>Airalo’s China eSIM (Chinacom)</strong> hits the sweet spot between price and reliability. Navigation, Alipay QR payments, WeChat messaging and translation apps consume surprisingly little data—typically under 1 GB a day if you avoid auto-playing HD video.</p>
  <p>Airalo also makes it effortless to top up inside the app if you run low mid-trip, and hotspot tethering is generally supported so you can share data with a tablet or travel partner.</p>

  <h3>2. Choose Yesim Unlimited if you never want to watch a data meter</h3>
  <p>If you plan to upload Reels/TikToks daily, attend video calls, or simply do not want to think about gigabyte caps on a 10-day 240-hour transit sprint, <strong>Yesim’s Unlimited China eSIM</strong> (similar to Holafly’s unlimited model) lets you pick your exact number of trip days and stay connected across major cities and high-speed rail corridors without a separate VPN.</p>

  <div class="inline-cta">
    <p class="eyebrow">RECOMMENDED PRE-FLIGHT SETUP</p>
    <h4>Compare current 2027 China eSIM plans before departure</h4>
    <p>Check device compatibility and install over home Wi-Fi so Alipay, maps and ride-hailing work the moment you clear immigration.</p>
    <div class="button-row">
      <a class="button primary" data-aff-link="esimAiralo" href="https://airalo.tp.st/vNSWjCXP">Check Airalo China eSIM ↗</a>
      <a class="button secondary" data-aff-link="esimHolafly" href="https://yesim.tp.st/8498ahMB">Check Yesim Unlimited eSIM ↗</a>
    </div>
  </div>

  <h2 id="setup-checklist">5-minute pre-flight eSIM setup checklist</h2>
  <ol>
    <li><strong>Confirm your phone is carrier-unlocked and eSIM-compatible:</strong> Most iPhones (XR/XS and newer bought outside mainland China), Google Pixels (4+) and flagship Samsung Galaxy models support eSIM. Check <em>Settings → General → About → Carrier Lock</em> on iPhone—it must say <em>No SIM restrictions</em>.</li>
    <li><strong>Download China’s must-have apps at home:</strong> Install <strong>Alipay</strong>, <strong>WeChat</strong>, <strong>Apple Maps</strong> or <strong>Amap (Gaode)</strong>, and <strong>Trip.com</strong> before boarding. Verify your passport in Alipay while you can still receive SMS on your home network.</li>
    <li><strong>Install the eSIM 24–48 hours before flying:</strong> Scan the QR code or use one-tap app installation on reliable Wi-Fi. Label the secondary line <em>China eSIM</em>.</li>
    <li><strong>Turn on Data Roaming for the China eSIM only:</strong> When your plane lands, switch <em>Cellular Data</em> to <em>China eSIM</em> and enable <em>Data Roaming</em> on that eSIM line (roaming must be ON for offshore routing to work). Keep Data Roaming OFF on your home SIM.</li>
    <li><strong>Save offline Chinese backup cards:</strong> Even with 5G, underground stations and rural sights can drop signal. Generate and download your hotel and allergy cards offline using our <a href="../../#cards">Chinese Taxi &amp; Allergy Card Generator</a>.</li>
  </ol>

  <h2 id="wifi-trap">The one mistake that breaks everyone’s apps: hotel Wi-Fi</h2>
  <div class="callout warn">
    <strong>Why did WhatsApp suddenly stop working in my hotel?</strong> The moment your phone auto-joins hotel or café Wi-Fi in mainland China, traffic leaves your roaming eSIM and goes through the local Chinese ISP—where Google, WhatsApp and Instagram are blocked. Simply toggle Wi-Fi OFF to jump right back onto your eSIM’s unrestricted connection.
  </div>
  <p>Once your phone has reliable data, your next two pre-trip priorities are confirming your visa or transit route with our <a href="../../#visa">Visa-Free &amp; 240-Hour Transit Checker</a> and setting up <a href="../alipay-wechat-pay-foreigners/">Alipay without paying unnecessary 3% card fees</a>. If you are booking bullet trains between Beijing, Xi’an and Shanghai, you can also compare schedules and book with a foreign card on <a data-aff-link="tripTrains" href="https://www.trip.com/trains/china/">Trip.com China Trains ↗</a>.</p>
</article>`
  },
  {
    slug: 'us-240-hour-transit-china',
    category: 'Visa & 240h Transit',
    readTime: '8 min read',
    esim: 'holafly',
    title: 'US Citizens China 240-Hour Visa-Free Transit Guide (2026–2027)',
    metaTitle: 'US Citizens China 240-Hour Visa-Free Transit Guide (2026–2027) | ChinaGoKit',
    description: 'How US passport holders can visit China for 10 days without a visa using the 240-hour transit rule (TWOV): legal A→China→B routes, Hong Kong/Tokyo tips, and airport checklist.',
    heroHeadline: 'US Citizens: China <em>240-Hour Transit Guide</em> (2026–2027).',
    heroSummary: 'US passports are not on China’s 30-day visa-free list—but you can still explore Beijing, Xi’an, Chengdu and Shanghai for 10 full days visa-free if you structure your flights right.',
    ctaPrimary: { label: 'Test your US itinerary now ↗', href: '../../?passport=US#visa' },
    ctaSecondary: { label: 'US passport rule summary', href: '../../visa-free/us-citizens/' },
    toc: [
      ['#us-status', 'Do US citizens get 30-day visa-free entry?'],
      ['#golden-rule', 'The #1 rule: A → China → B (no round trips)'],
      ['#clock-math', 'How the 240-hour clock actually works'],
      ['#ports-provinces', '65 ports & 24 provinces: multi-city travel'],
      ['#checkin-checklist', 'Airport check-in & TIMATIC survival checklist']
    ],
    sources: [
      ['NIA Official 240-Hour Transit Policy', policy.sources.transit],
      ['65 Designated Ports & 24 Provinces', policy.sources.ports],
      ['NIA 24-Hour English Hotline (+86-12367)', policy.sources.hotline],
      ['US Passport Entry Summary', '../../visa-free/us-citizens/']
    ],
    faqs: [
      ['Can a US citizen fly Los Angeles → Shanghai → Los Angeles under the 240-hour rule?', 'No. A round trip returning directly to the United States does not qualify for Transit Without Visa (TWOV), and the airline will deny boarding at check-in. You must fly onward to a third country or region (such as Hong Kong, Macao, Taiwan, Japan or South Korea) before heading home.'],
      ['Do Hong Kong, Macao and Taiwan count as third regions for US citizens?', 'Yes. For mainland China immigration purposes, Hong Kong SAR, Macao SAR and Taiwan count as separate regions from both the United States and mainland China. For example, San Francisco → Shanghai → Hong Kong → San Francisco satisfies the A → China → B rule.'],
      ['Can I visit multiple Chinese cities like Beijing, Xi’an and Shanghai during 240-hour transit?', 'Yes. Since the upgrade to 240 hours, eligible transit travelers can cross provincial borders among the 24 permitted provincial-level areas and exit from any of the 65 designated ports—for example, landing in Beijing, taking the high-speed train to Xi’an and Shanghai, and flying out of Shanghai Pudong to Tokyo.'],
      ['What if my check-in agent in the US has never heard of the 240-hour transit rule?', 'Stay calm and politely ask the agent to check TIMATIC (the airline industry database) under "China Transit Without Visa (TWOV) 240 hours." Carry printed copies of your confirmed onward flight ticket (showing seat/date) and hotel reservations.']
    ],
    articleHtml: `
<article class="article-prose">
  <h2 id="us-status">First, the clear truth about US passports in 2026–2027</h2>
  <p>On December 1, 2026, China extended its unilateral 30-day visa-free policy through <strong>December 31, 2028</strong> for 49 countries (including the UK, Canada, Australia, Japan, South Korea and most of Europe). However, <strong>United States ordinary passport holders are NOT on that 30-day unilateral list</strong>.</p>
  <p>Does that mean Americans must pay $185+ and mail their passport to a Chinese consulate for a short vacation? <strong>Not necessarily.</strong> US citizens ARE eligible for China’s upgraded <strong>240-hour (10-day) Visa-Free Transit (TWOV)</strong> policy—allowing up to 10 full days across 24 provinces and 65 designated entry/exit ports with zero embassy visit and zero visa fee.</p>

  <div class="callout warn">
    <strong>The #1 mistake that gets Americans denied boarding:</strong> Booking a round-trip ticket like <em>LAX → Shanghai → LAX</em> or <em>JFK → Beijing → JFK</em>. That is a round trip, NOT a transit. You must leave mainland China for a different country or region than the one you arrived from.
  </div>

  <h2 id="golden-rule">The Golden Rule: Country A → Mainland China → Country B</h2>
  <p>Chinese immigration only checks two points: the <strong>last country or region immediately before</strong> you enter mainland China, and the <strong>first country or region immediately after</strong> you leave mainland China. Those two places MUST be different. Crucially, <strong>Hong Kong, Macao and Taiwan count as separate regions</strong>.</p>

  <div class="guide-table-wrap">
    <table class="guide-table">
      <thead>
        <tr>
          <th>Sample US Traveler Route</th>
          <th>Qualifies for 240h?</th>
          <th>Why</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Los Angeles → Shanghai → <strong>Tokyo</strong> (→ LA)</td>
          <td><strong>YES ✓</strong></td>
          <td>Before China = USA; After China = Japan (A ≠ B)</td>
        </tr>
        <tr>
          <td>New York → Beijing → <strong>Hong Kong</strong> (→ NYC)</td>
          <td><strong>YES ✓</strong></td>
          <td>Before China = USA; After China = Hong Kong SAR (A ≠ B)</td>
        </tr>
        <tr>
          <td>San Francisco → <strong>Seoul</strong> → Beijing → Shanghai → <strong>Taipei</strong></td>
          <td><strong>YES ✓</strong></td>
          <td>Before China = South Korea; After China = Taiwan (A ≠ B)</td>
        </tr>
        <tr>
          <td>Seattle → Shanghai → Seattle (direct round trip)</td>
          <td><strong>NO ✗</strong></td>
          <td>Before China = USA; After China = USA (round trip!)</td>
        </tr>
        <tr>
          <td>NYC → <strong>Tokyo</strong> → Shanghai → <strong>Tokyo</strong> → NYC</td>
          <td><strong>NO ✗</strong></td>
          <td>Immediate before = Japan; Immediate after = Japan!</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="inline-cta">
    <p class="eyebrow">INSTANT ROUTE CHECK</p>
    <h4>Double-check your exact itinerary in 5 seconds</h4>
    <p>Run your trip length and routing through our interactive checker—pre-selected for United States passports.</p>
    <div class="button-row">
      <a class="button primary" href="../../?passport=US#visa">Open US Visa &amp; Transit Checker ↗</a>
      <a class="button secondary" href="../../visa-free/us-citizens/">Read US Passport Summary</a>
    </div>
  </div>

  <h2 id="clock-math">How the 240-hour clock actually gives you up to 10.5+ days</h2>
  <p>One of the best perks of China’s transit rule is when the timer starts. Your 240 hours do <strong>not</strong> begin the minute your plane touches down. Instead, the clock starts at <strong>00:00 (midnight) on the calendar day AFTER you enter</strong>.</p>
  <p><strong>Example:</strong> If you land in Beijing at 2:00 PM on <strong>March 1</strong>, your 240-hour countdown begins at 00:00 on <strong>March 2</strong>. You can legally stay all the way until <strong>23:59 on March 11</strong>—giving you almost 11 full days on the ground without a visa!</p>

  <h2 id="ports-provinces">Cross-province travel: 65 designated ports &amp; 24 provinces</h2>
  <p>Older blog posts still warn travelers that you must stay inside a single city like Beijing or Shanghai. That restriction is outdated. Under the current 240-hour policy (expanded to 57 nationalities and 65 ports), you can arrive at one designated port, travel across permitted areas in <strong>24 provincial-level regions</strong> by high-speed rail or domestic flight, and depart from a completely different designated port.</p>
  <p>A classic 9-day US transit itinerary looks like this:</p>
  <ul>
    <li><strong>Days 1–3 (Beijing):</strong> Land at Beijing Capital (PEK) or Daxing (PKX). Visit the Forbidden City and Mutianyu Great Wall.</li>
    <li><strong>Days 4–5 (Xi’an):</strong> Ride the 4.5-hour high-speed train to Xi’an for the Terracotta Warriors and Muslim Quarter.</li>
    <li><strong>Days 6–9 (Shanghai):</strong> Fly or take the bullet train to Shanghai, explore the Bund and French Concession, then fly out of Shanghai Pudong (PVG) to Hong Kong, Tokyo or Seoul.</li>
  </ul>
  <p>Note that certain remote regions (such as Tibet and Xinjiang) are outside the 24 permitted transit areas—always confirm your exact stops against the <a href="${policy.sources.ports}">official NIA port and area list</a>. To lock in intercity bullet trains and foreign-friendly hotels ahead of time (which also gives you clean printed proof for immigration), check <a data-aff-link="tripTrains" href="https://www.trip.com/trains/china/">Trip.com China Trains ↗</a> and <a data-aff-link="tripHotels" href="https://www.trip.com/hotels/">Trip.com Hotels ↗</a>.</p>

  <h2 id="checkin-checklist">Airport check-in &amp; immigration survival checklist</h2>
  <ol>
    <li><strong>Passport validity:</strong> At least 3 months remaining validity (6 months recommended by airlines) and blank pages for the temporary entry sticker.</li>
    <li><strong>Confirmed onward ticket with date &amp; seat:</strong> Print your flight (or qualifying ferry/train) confirmation leaving mainland China to Country/Region B within 240 hours. Standby or open-dated tickets are rejected.</li>
    <li><strong>Print your hotel bookings:</strong> Immigration officers often ask for your first hotel address in Chinese—you can also put it on an offline <a href="../../#cards">Chinese Hotel &amp; Taxi Card</a>.</li>
    <li><strong>Arrive early for check-in:</strong> Give yourself an extra 30 minutes at your US departure airport in case the gate agent needs a supervisor to verify the 240-hour TWOV entry in <strong>TIMATIC</strong>.</li>
    <li><strong>Save the 24/7 NIA English hotline:</strong> If you have any doubt about a specific port or layover, call China’s National Immigration Administration 24-hour multilingual hotline at <a href="tel:+8612367">+86-12367</a>.</li>
  </ol>

  <div class="callout positive">
    <strong>Next steps before you fly:</strong> Make sure you have an unrestricted <a href="../best-china-esim/">No-VPN China eSIM</a> ready before landing, set up <a href="../alipay-wechat-pay-foreigners/">Alipay &amp; WeChat Pay without 3% fees</a>, and book must-see tickets like the Great Wall or Terracotta Warriors early on <a data-aff-link="klookTours" href="https://www.klook.com/destination/co1020-mainland-china/1-things-to-do/">Klook China Attractions ↗</a>.
  </div>
</article>`
  },
  {
    slug: 'alipay-wechat-pay-foreigners',
    category: 'Payments & Money',
    readTime: '7 min read',
    esim: 'airalo',
    title: 'Alipay & WeChat Pay for Foreigners 2027: Avoid the 3% Fee',
    metaTitle: 'Alipay & WeChat Pay for Foreigners 2027: Avoid the 3% Fee | ChinaGoKit',
    description: 'How foreigners set up Alipay and WeChat Pay with Visa/Mastercard in 2027, understand the ¥200 fee cliff, and legally avoid the 3% international card surcharge.',
    heroHeadline: 'Alipay &amp; WeChat Pay in 2027: <em>Avoid the 3% Fee.</em>',
    heroSummary: 'China runs on QR codes—even for $1 dumplings and subway rides. Here is how to link your foreign Visa or Mastercard before departure and avoid losing 3% to 6% on big purchases.',
    ctaPrimary: { label: 'Simulate your 3% fee now ↗', href: '../../#budget' },
    ctaSecondary: { label: 'Book trains without 3% QR fee ↗', href: 'https://www.trip.com/trains/china/', affKey: 'tripTrains' },
    toc: [
      ['#cashless', 'Do foreigners still need cash in China?'],
      ['#setup-home', 'How to set up Alipay & WeChat Pay before flying'],
      ['#fee-cliff', 'The ¥200 RMB Fee Cliff explained'],
      ['#avoid-3-percent', '4 legal ways to avoid the 3% surcharge'],
      ['#troubleshooting', 'Why payments fail & how to prevent declines']
    ],
    sources: [
      ['Shanghai Gov Official Payment Guide', policy.sources.payment],
      ['ChinaGoKit Budget & 3% Fee Calculator', '../../#budget'],
      ['Best No-VPN China eSIM Guide', '../best-china-esim/']
    ],
    faqs: [
      ['When do Alipay and WeChat Pay charge the 3% foreign card fee?', 'For a single QR transaction of ¥200 RMB or less (around US$28), both Alipay and WeChat Pay waive the standard 3% international card service fee. If a single transaction is ¥200.01 or higher, the 3% fee applies to the ENTIRE purchase amount—not just the portion above ¥200.'],
      ['Can I ask a Chinese restaurant or shop to split my bill under ¥200?', 'Yes! Splitting a ¥360 dinner into two ¥180 QR scans is completely normal and staff in tourist cities are very used to it. Show them the polite Chinese phrase "你好，请问可以分两笔扫吗？" (Hello, may we scan this in two payments?).'],
      ['Which is better for foreigners: Alipay or WeChat Pay?', 'Set up BOTH before you board, but use Alipay as your daily primary app. Alipay has a cleaner English interface, built-in Didi ride-hailing, and a Transport QR tab for city subways and buses. Keep WeChat Pay ready because some small street vendors and restaurant table-ordering menus only run inside WeChat.'],
      ['Does linking a Wise, Revolut or no-FX credit card remove the 3% Alipay fee?', 'Using a zero-FX card (like Wise, Revolut, Capital One or Chase Sapphire) eliminates your HOME BANK’s 2%–3% foreign transaction fee, which saves a lot of money. However, the Alipay/WeChat 3% platform surcharge on single scans over ¥200 still applies—unless you keep scans ≤ ¥200 or pay directly via platforms like Trip.com.']
    ],
    articleHtml: `
<article class="article-prose">
  <h2 id="cashless">China in 2027: 99% QR codes, 1% backup cash</h2>
  <p>From Michelin-starred Peking duck restaurants to a grandmother selling ¥8 scallion pancakes on a street corner, almost every payment in mainland China happens by scanning an <strong>Alipay</strong> or <strong>WeChat Pay</strong> QR code. Physical Visa and Mastercard terminals are rare outside international 5-star hotels.</p>
  <p>The good news: you no longer need a Chinese bank account or a Chinese phone number. Both Alipay and WeChat Pay officially accept foreign Visa, Mastercard, JCB, Discover and Diners Club cards. The catch? If you do not understand the <strong>¥200 RMB fee cliff</strong>, you can quietly pay an extra 3%—or even 6% when stacked with bank FX fees—on hotels, bullet trains and group dinners.</p>

  <h2 id="setup-home">Set up both apps BEFORE you leave home</h2>
  <p>Do not wait until you land in China to verify your account, because bank 3D-Secure SMS codes often fail to arrive if your home SIM is off.</p>
  <ol>
    <li><strong>Install Alipay (primary) and WeChat (backup):</strong> Register with your regular home mobile number.</li>
    <li><strong>Complete passport identity verification:</strong> In Alipay, go to <em>Account → Settings → Account and Security → Identity Information</em> and scan your passport photo page plus a quick selfie. This lifts your spending limits and prevents sudden freezes.</li>
    <li><strong>Link TWO zero-FX cards:</strong> Add a primary Visa or Mastercard with <strong>0% foreign transaction fees</strong> (such as Wise, Revolut, Monzo, Capital One or Chase Sapphire) plus a backup card from a different bank in case one issuer flags an overseas charge.</li>
    <li><strong>Enable the Transport QR inside Alipay:</strong> Tap <em>Transport</em> on the Alipay home screen and activate metro/bus cards for the cities you are visiting (Beijing, Shanghai, Chengdu, Xi’an, Guangzhou).</li>
  </ol>

  <h2 id="fee-cliff">The ¥200 RMB “Fee Cliff” explained</h2>
  <p>Both Alipay and WeChat Pay waive their 3% international card processing fee on any single transaction of <strong>¥200 RMB or less</strong> (roughly US$28). That covers 90% of daily spending—coffee, subway fares, convenience stores, museums, and casual noodle lunches are completely fee-free.</p>
  <div class="callout warn">
    <strong>Watch the cliff at ¥200.01:</strong> The 3% fee is calculated per transaction, NOT per day—and once a single payment crosses ¥200, the 3% surcharge hits the <strong>entire bill</strong>, not just the extra ¥1.
  </div>

  <div class="guide-table-wrap">
    <table class="guide-table">
      <thead>
        <tr>
          <th>Single Purchase (CNY)</th>
          <th>Alipay / WeChat 3% Fee</th>
          <th>Total Charged</th>
          <th>Smart Move</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>¥180 (casual dinner for two)</td>
          <td><strong>¥0 (0%)</strong></td>
          <td>¥180.00</td>
          <td>Scan normally—completely free!</td>
        </tr>
        <tr>
          <td>¥200 (exact threshold)</td>
          <td><strong>¥0 (0%)</strong></td>
          <td>¥200.00</td>
          <td>Still ¥0 fee!</td>
        </tr>
        <tr>
          <td>¥220 (just ¥20 over)</td>
          <td><strong>¥6.60 (3%)</strong></td>
          <td>¥226.60</td>
          <td>Split into ¥110 + ¥110 → save ¥6.60</td>
        </tr>
        <tr>
          <td>¥1,600 (2 nights hotel or 2 HSR tickets)</td>
          <td><strong>¥48.00 (3%)</strong></td>
          <td>¥1,648.00</td>
          <td>Pre-book on Trip.com with foreign card → ¥0 QR fee</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="inline-cta">
    <p class="eyebrow">TRY THE LIVE SIMULATOR</p>
    <h4>Calculate your exact China trip budget &amp; 3% fee</h4>
    <p>Test any RMB purchase amount and see your full multi-day China cost breakdown in both CNY and USD.</p>
    <div class="button-row">
      <a class="button primary" href="../../#budget">Open Budget &amp; 3% Fee Calculator ↗</a>
      <a class="button secondary" data-aff-link="tripTrains" href="https://www.trip.com/trains/china/">Compare China Trains on Trip.com ↗</a>
    </div>
  </div>

  <h2 id="avoid-3-percent">4 practical ways to avoid the 3% fee legally</h2>
  <h3>1. Politely split bills above ¥200 into two scans</h3>
  <p>At restaurants, tea shops or souvenir markets, if your bill comes to ¥320 or ¥380, simply ask the cashier if you can scan twice (for example, ¥190 + ¥190). Almost all merchants in China are happy to let you scan their static QR code twice. Show them this sentence on your phone:</p>
  <div class="callout">
    <p><strong>Ask to split a payment in Chinese:</strong></p>
    <span class="zh-phrase" lang="zh-Hans">你好，请问可以分两笔扫吗？每笔不超过200元。</span>
    <p class="fineprint">Nǐ hǎo, qǐngwèn kěyǐ fēn liǎng bǐ sǎo ma? Měi bǐ bù chāoguò 200 yuán. (“Hello, could I split this into two scans under ¥200 each?”)</p>
  </div>

  <h3>2. Book high-speed trains, hotels &amp; major attraction tickets online with your foreign card</h3>
  <p>Your biggest expenses in China—hotels (¥400–¥1,500/night), intercity bullet trains (¥300–¥600/seat) and guided tours—always blow past ¥200. Instead of scanning a QR code at the hotel desk or ticket window, pre-book them directly with your international Visa/Mastercard on platforms built for foreign visitors:</p>
  <ul>
    <li><strong>High-speed rail &amp; hotels:</strong> Use <a data-aff-link="tripTrains" href="https://www.trip.com/trains/china/">Trip.com China Trains ↗</a> and <a data-aff-link="tripHotels" href="https://www.trip.com/hotels/">Trip.com China Hotels ↗</a>—no 3% Alipay QR surcharge, instant passport-linked e-tickets, and English customer support.</li>
    <li><strong>Forbidden City, Great Wall &amp; Terracotta Warriors:</strong> Pre-book tickets and day trips on <a data-aff-link="klookTours" href="https://www.klook.com/destination/co1020-mainland-china/1-things-to-do/">Klook China Attractions ↗</a> in your home currency so you skip both the 3% QR surcharge and sold-out ticket windows.</li>
  </ul>

  <h3>3. Hail rides via Didi inside Alipay</h3>
  <p>Open the built-in <strong>Didi</strong> mini-program inside Alipay. Most city rides cost ¥15 to ¥65—far below the ¥200 threshold—so you get transparent metered pricing, automatic English destination translation, and zero 3% fee. Keep an offline <a href="../../#cards">Chinese Taxi &amp; Hotel Card</a> saved as backup if you ever hail a street cab at the airport.</p>

  <h3>4. Carry ¥300–¥500 in small paper cash as emergency backup</h3>
  <p>You may go an entire week without touching cash, but having a few ¥20 and ¥50 notes protects you if your phone battery dies, a foreign bank triggers a fraud alert, or an older vendor’s QR code declines an international card.</p>

  <h2 id="troubleshooting">Why foreign cards sometimes decline (and quick fixes)</h2>
  <ul>
    <li><strong>Personal vs. Merchant QR codes:</strong> Foreign Visa/Mastercards linked to Alipay/WeChat can pay <em>merchant</em> QR codes, not personal peer-to-peer transfers (like sending money to a friend’s personal wallet). If a tiny street stall only has a personal QR code, pay cash.</li>
    <li><strong>Bank fraud lock:</strong> Notify your card issuer before flying, and keep a second bank’s card linked in Alipay so you can switch payment methods in two taps.</li>
    <li><strong>Always keep mobile data live:</strong> QR payments require an internet connection to authorize. Make sure you have a reliable <a href="../best-china-esim/">China eSIM installed before landing</a> so you are never stuck offline at a checkout counter.</li>
  </ul>
</article>`
  },
  {
    slug: 'china-high-speed-train-foreigners',
    category: 'High-Speed Rail',
    readTime: '8 min read',
    esim: 'airalo',
    title: 'China High-Speed Train Guide for Foreigners (2027)',
    metaTitle: 'China High-Speed Train Guide for Foreigners (2027) | ChinaGoKit',
    description: 'How foreigners book China bullet trains in 2027 without a Chinese ID: 15-day booking window, passport-only e-tickets, 12306 vs Trip.com, luggage and station timing.',
    heroHeadline: 'China High-Speed Trains for <em>Foreigners (2027).</em>',
    heroSummary: 'How to book 350 km/h bullet trains with a foreign passport, skip paper tickets completely, choose the right seat class, and breeze through mega-stations like Beijing South and Shanghai Hongqiao.',
    ctaPrimary: { label: 'Check China train routes & fares ↗', href: 'https://www.trip.com/trains/china/', affKey: 'tripTrains' },
    ctaSecondary: { label: 'Estimate full China rail budget', href: '../../#budget' },
    toc: [
      ['#booking-window', 'The 15-day ticket release rule'],
      ['#where-to-book', 'Railway 12306 vs. Trip.com for foreigners'],
      ['#seat-classes', 'Second, First & Business Class compared'],
      ['#passport-boarding', 'How passport-only e-ticket boarding works'],
      ['#station-tips', 'Station security, luggage & timing checklist']
    ],
    sources: [
      ['Alipay & WeChat Pay 3% Fee Guide', '../alipay-wechat-pay-foreigners/'],
      ['10-Day 240h Transit China Itinerary', '../10-day-china-itinerary-240-hour-transit/'],
      ['ChinaGoKit Offline Taxi & Station Cards', '../../#cards']
    ],
    faqs: [
      ['Do foreigners need to print a paper train ticket in China?', 'No! China’s high-speed rail network is completely paperless. Your ticket is electronically linked to your passport number. Simply scan your physical passport at the automated passport gate (or the staffed manual lane on the far side of the gate row) to enter the station, board the platform and exit at your destination.'],
      ['How far in advance can I book China high-speed train tickets?', 'Official Railway 12306 tickets go on sale exactly 15 days before departure. On platforms like Trip.com, you can place a pre-booking reservation weeks earlier and the system automatically grabs your seat the moment the 15-day window opens.'],
      ['How early should foreigners arrive at a Chinese high-speed train station?', 'Arrive 45 to 60 minutes before departure at major hubs like Beijing South, Xi’an North or Shanghai Hongqiao. You must pass airport-style bag X-rays, passport checks and walk across huge waiting halls; boarding gates strictly close 3 to 5 minutes before departure.'],
      ['What is the difference between G, D and C trains in China?', 'G-trains (Gaotie) are the fastest flagship bullet trains running at 300–350 km/h (for example, Beijing to Shanghai in ~4.5 hours). D-trains run at 200–250 km/h and C-trains are short intercity links (such as Beijing to Tianjin). Always check the exact station name—cities like Beijing and Shanghai have 3 to 5 separate railway stations.']
    ],
    articleHtml: `
<article class="article-prose">
  <h2 id="booking-window">First rule: China rail tickets open 15 days ahead</h2>
  <p>China’s high-speed rail network connects Beijing, Xi’an, Chengdu, Chongqing, Guilin, Hangzhou and Shanghai at up to <strong>350 km/h (217 mph)</strong>—often faster door-to-door than flying, with zero weather delays and city-center stations. Unlike European rail, however, official tickets are only released <strong>15 calendar days before departure</strong>.</p>
  <p>On normal weekdays you can often buy seats a few days ahead, but on Friday evenings, Sundays and Chinese public holidays (Spring Festival, May 1 Labor Day, October 1 Golden Week), popular corridors like Beijing–Xi’an and Beijing–Shanghai sell out within hours of release.</p>

  <h2 id="where-to-book">Railway 12306 vs. Trip.com: which should foreigners use?</h2>
  <p>Foreigners have two main ways to buy tickets online:</p>
  <div class="guide-table-wrap">
    <table class="guide-table">
      <thead>
        <tr>
          <th>Feature</th>
          <th>Official Railway 12306 App</th>
          <th>Trip.com China Trains</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Booking fee</strong></td>
          <td>¥0 official face value</td>
          <td>Small service fee (~$3–$5 per ticket)</td>
        </tr>
        <tr>
          <td><strong>Foreign card payment</strong></td>
          <td>Alipay/WeChat (triggers 3% fee above ¥200!) or select international cards</td>
          <td>Direct Visa/Mastercard/Apple Pay in your home currency (no 3% Alipay QR fee)</td>
        </tr>
        <tr>
          <td><strong>Passport verification</strong></td>
          <td>Requires passport scan + identity verification inside app before first booking</td>
          <td>Fast English entry—just type your exact passport name and number</td>
        </tr>
        <tr>
          <td><strong>Pre-booking before 15 days</strong></td>
          <td>Not available—must log in manually at release time</td>
          <td>Yes—auto-books the second tickets open</td>
        </tr>
        <tr>
          <td><strong>English support &amp; refunds</strong></td>
          <td>Basic English UI; Chinese-first support</td>
          <td>24/7 English chat support &amp; one-tap refunds/changes</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="callout positive">
    <strong>Money-saving math:</strong> Because a Beijing–Shanghai ticket costs around ¥550–¥660 (well over Alipay’s ¥200 threshold), paying via Alipay with a linked foreign card adds a 3% surcharge (~¥18–¥20) anyway. Paying directly by foreign card on <a data-aff-link="tripTrains" href="https://www.trip.com/trains/china/">Trip.com ↗</a> avoids that 3% QR fee and gives you effortless English seat selection and change options.
  </div>

  <h2 id="seat-classes">Second Class vs. First Class vs. Business Class</h2>
  <ul>
    <li><strong>Second Class (二等座, 3+2 seating):</strong> Clean, quiet, generous legroom (better than economy flights), power outlets under seats and luggage racks at carriage ends. Best value for 90% of travelers.</li>
    <li><strong>First Class (一等座, 2+2 seating):</strong> Noticeably wider reclining seats, extra legroom and quieter cabins—usually ~50%–65% more than Second Class. Great upgrade for 4+ hour rides like Beijing → Xi’an.</li>
    <li><strong>Business Class (商务座, 1+1 or 2+1 lie-flat pods):</strong> Full lie-flat airline-style suites with VIP station lounge access and complimentary meals—typically 3× Second Class price.</li>
  </ul>

  <div class="inline-cta">
    <p class="eyebrow">PLAN YOUR BULLET TRAIN ROUTE</p>
    <h4>Check live 2027 China rail times &amp; build your trip budget</h4>
    <p>Compare G-train durations between Beijing, Xi’an, Chengdu and Shanghai, and calculate your total CNY/USD travel budget.</p>
    <div class="button-row">
      <a class="button primary" data-aff-link="tripTrains" href="https://www.trip.com/trains/china/">Search China Trains on Trip.com ↗</a>
      <a class="button secondary" href="../../#budget">Open China Budget Calculator</a>
    </div>
  </div>

  <h2 id="passport-boarding">Step-by-step: boarding with your passport (no paper ticket!)</h2>
  <ol>
    <li><strong>Check the EXACT station name in Chinese:</strong> Beijing has Beijing South (北京南站), Beijing West (北京西站) and Beijing Chaoyang; Shanghai has Shanghai Hongqiao (上海虹桥站) and Shanghai Station. Save your station’s Chinese name on an offline <a href="../../#cards">ChinaGoKit Taxi Card</a> before leaving your hotel.</li>
    <li><strong>Security &amp; station entry:</strong> Place all bags through the X-ray scanner. Note that pocket knives, aerosol sprays over 150 ml and oversized power banks (&gt;100 Wh / ~27,000 mAh) are confiscated.</li>
    <li><strong>Scan your passport at the entrance &amp; ticket gate:</strong> Look for ticket barriers marked with a passport icon (or head to the far-right/far-left <strong>Manual Channel / 人工通道</strong> with a uniformed staff member). Place your passport photo page flat on the glass scanner—the gate opens automatically.</li>
    <li><strong>Find your waiting gate (检票口):</strong> Check the big departure board using your train number (e.g., <em>G17</em>). Gates open 15 minutes before departure and <strong>close strictly 3–5 minutes prior</strong>.</li>
    <li><strong>Board by carriage &amp; seat letter:</strong> On the platform floor, painted color strips mark where each carriage stops (Carriage 01–16). Seat letters follow airline logic: <strong>A &amp; F = Window</strong>, <strong>C &amp; D = Aisle</strong>, <strong>B = Middle</strong>.</li>
  </ol>

  <h2 id="station-tips">Must-know station &amp; connectivity tips</h2>
  <ul>
    <li><strong>Stay connected at 350 km/h:</strong> Chinese bullet trains have strong 4G/5G coverage along most trunk routes—install an unrestricted <a href="../best-china-esim/">No-VPN China eSIM</a> (<a data-aff-link="esimAiralo" href="https://airalo.tp.st/vNSWjCXP">Airalo ↗</a> or <a data-aff-link="esimHolafly" href="https://yesim.tp.st/8498ahMB">Yesim Unlimited ↗</a>) before you fly so you can check platform changes and order coffee inside stations.</li>
    <li><strong>Food on board:</strong> Every carriage has free boiling water dispensers (bring instant noodles or a tea tumbler), and you can even order KFC or local meals delivered directly to your train seat at upcoming stops via Alipay!</li>
    <li><strong>Pairing trains with attraction tickets:</strong> Major sights like the Forbidden City and Terracotta Warriors require passport-linked timed entry tickets—lock yours in early on <a data-aff-link="klookTours" href="https://klook.tp.st/ozrgeXGw">Klook China Attractions ↗</a> once your train dates are fixed.</li>
  </ul>
</article>`
  },
  {
    slug: '10-day-china-itinerary-240-hour-transit',
    category: 'Itineraries',
    readTime: '9 min read',
    esim: 'holafly',
    title: '10-Day China Itinerary for 240-Hour Visa-Free Transit',
    metaTitle: '10-Day China Itinerary for 240-Hour Visa-Free Transit (2027) | ChinaGoKit',
    description: 'A realistic 10-day Beijing, Xi’an and Shanghai itinerary built specifically for China’s 240-hour visa-free transit rule: high-speed rail links, must-book tickets and timing math.',
    heroHeadline: '10-Day China Itinerary: <em>Beijing, Xi’an &amp; Shanghai</em> (240h Transit).',
    heroSummary: 'The ultimate first-timer golden triangle—engineered to fit comfortably inside China’s 240-hour visa-free transit clock across three iconic cities with zero embassy visit.',
    ctaPrimary: { label: 'Check if your route qualifies ↗', href: '../../#visa' },
    ctaSecondary: { label: 'Book top China attractions ↗', href: 'https://klook.tp.st/ozrgeXGw', affKey: 'klookTours' },
    toc: [
      ['#route-logic', 'How this route nails the 240-hour transit rule'],
      ['#days-1-4', 'Days 1–4: Beijing (Great Wall & Forbidden City)'],
      ['#days-5-6', 'Days 5–6: Xi’an (Terracotta Warriors & City Wall)'],
      ['#days-7-10', 'Days 7–10: Shanghai (The Bund & Water Towns)'],
      ['#booking-timeline', 'Exact pre-trip booking timeline (don’t miss sellouts!)']
    ],
    sources: [
      ['US 240-Hour Transit Visa Guide', '../us-240-hour-transit-china/'],
      ['China High-Speed Train Guide', '../china-high-speed-train-foreigners/'],
      ['ChinaGoKit Interactive Visa Checker', '../../#visa']
    ],
    faqs: [
      ['Can I legally visit Beijing, Xi’an and Shanghai on one 240-hour visa-free transit?', 'Yes! Under China’s upgraded 240-hour transit policy across 24 provincial-level areas and 65 designated ports, eligible travelers (including US, UK, Canadian, Australian and EU passport holders) can land in Beijing, travel by high-speed train to Xi’an (Shaanxi) and Shanghai, and fly out of Shanghai Pudong (PVG) to a different third country or region such as Tokyo, Seoul or Hong Kong.'],
      ['How do I make sure I do not accidentally overstay the 240 hours?', 'Your 240-hour timer starts at 00:00 on the calendar day AFTER you arrive. If you land in Beijing on Day 1, your 10 full days run from Day 2 through 23:59 on Day 11—so flying out of Shanghai on Day 10 gives you a safe 24-hour buffer against flight delays.'],
      ['Which attractions sell out first on this 10-day China route?', 'The Forbidden City (Palace Museum) in Beijing sells out fastest—tickets release 7 days in advance at 20:00 Beijing time and regularly sell out within minutes in peak season. Book the Forbidden City, Mutianyu Great Wall transfers and Terracotta Warriors tickets ahead of time.'],
      ['How much does this 10-day Beijing–Xi’an–Shanghai trip cost per person?', 'For a comfortable mid-range trip (4-star foreign-friendly hotels, Second Class bullet trains, great local dining, attraction tickets and an eSIM), expect roughly ¥7,500–¥10,000 (~$1,050–$1,400 USD) per person excluding international flights. Run your exact group size in our Budget Calculator.']
    ],
    articleHtml: `
<article class="article-prose">
  <h2 id="route-logic">Why this 10-day route is built for the 240-hour transit rule</h2>
  <p>Whether you hold a 30-day visa-free passport (extended through December 31, 2028 for 49 countries) or a US passport using the <strong>240-hour (10-day) Visa-Free Transit (TWOV)</strong> policy, the classic <strong>Beijing → Xi’an → Shanghai</strong> triangle delivers China’s ancient imperial history, 2,200-year-old Terracotta Army, and futuristic skyline in one smooth rail-connected loop.</p>
  <div class="callout positive">
    <strong>Compliant 240h flight structure (for US &amp; transit travelers):</strong> Fly <em>Home (e.g., LAX/JFK/LHR) → Beijing (PEK or PKX)</em>, take high-speed trains to Xi’an and Shanghai, and fly out <em>Shanghai (PVG) → Tokyo, Seoul, Hong Kong, Macao or Taipei</em> (then home). Because your exit region differs from your entry country, you qualify for 10 full days visa-free. Double-check your exact flights with our <a href="../../#visa">Visa-Free &amp; 240-Hour Transit Checker</a>.
  </div>

  <h2 id="days-1-4">Days 1–4: Beijing — Imperial palaces &amp; the Great Wall</h2>
  <ul>
    <li><strong>Day 1 (Arrive Beijing):</strong> Clear immigration (present your printed onward Shanghai → third-region ticket + hotel bookings). Switch on your pre-installed <a href="../best-china-esim/">No-VPN China eSIM</a>, take the Airport Express or Didi to your hotel near Wangfujing/Dongcheng, and enjoy an evening stroll around Qianmen Street or Houhai Lakes.</li>
    <li><strong>Day 2 (Forbidden City, Jingshan Park &amp; Peking Duck):</strong> Spend the morning inside the <strong>Forbidden City</strong> (book 7 days ahead!), exit the North Gate and walk straight up <strong>Jingshan Park</strong> for the iconic sunset panorama over the golden palace roofs. Finish with roast Peking duck at Siji Minfu or Quanjude.</li>
    <li><strong>Day 3 (Mutianyu Great Wall):</strong> Skip crowded Badaling and head to <strong>Mutianyu Great Wall</strong>—lush mountain views, restored watchtowers, cable car up, and a thrilling toboggan slide back down. Pre-book a direct round-trip shuttle or private driver on <a data-aff-link="klookTours" href="https://klook.tp.st/ozrgeXGw">Klook Beijing Tours ↗</a> to save 2+ hours of transit hassle.</li>
    <li><strong>Day 4 (Temple of Heaven &amp; Hutongs → Evening or Morning Bullet Train):</strong> Morning visit to the Temple of Heaven (watch locals practice tai chi and shuttlecock) and explore historic Nanluoguxiang / Wudaoying Hutongs.</li>
  </ul>

  <h2 id="days-5-6">Days 5–6: Xi’an — The Silk Road &amp; Terracotta Warriors</h2>
  <ul>
    <li><strong>Day 5 (Beijing West → Xi’an North by G-Train, ~4.5 hours):</strong> Board a morning 350 km/h bullet train from Beijing West (<a href="../china-high-speed-train-foreigners/">read our passport boarding guide</a>). Drop bags near the Bell Tower, cycle the 14 km <strong>Ancient Ming City Wall</strong> at golden hour, and feast on lamb skewers, biangbiang noodles and roujiamo in the lively <strong>Muslim Quarter</strong>.</li>
    <li><strong>Day 6 (Terracotta Warriors &amp; Tang Paradise):</strong> Head out early to <strong>Emperor Qinshihuang’s Mausoleum (Terracotta Warriors)</strong> before tour buses peak—hiring an English guide or pre-booked express entry on <a data-aff-link="klookTours" href="https://klook.tp.st/ozrgeXGw">Klook Xi’an Attractions ↗</a> brings the 8,000 clay soldiers to life. Spend the evening admiring the illuminated Giant Wild Goose Pagoda and Grand Tang Dynasty Ever-Bright City.</li>
  </ul>

  <h2 id="days-7-10">Days 7–10: Shanghai — Neon skyline, Art Deco &amp; water towns</h2>
  <ul>
    <li><strong>Day 7 (Xi’an → Shanghai by morning flight or ~6h bullet train):</strong> Arrive in Shanghai, check into the Jing’an, Former French Concession or Bund area, and take an evening walk along <strong>The Bund</strong> as Pudong’s skyscrapers light up across the Huangpu River.</li>
    <li><strong>Day 8 (Yu Garden, French Concession &amp; Shanghai Tower):</strong> Morning at classic Ming-era <strong>Yu Garden</strong> and Old Town (grab xiaolongbao soup dumplings!), afternoon coffee-hopping under plane trees along Wukang Road and Anfu Road, and sunset views from the 118th floor of <strong>Shanghai Tower</strong> or a <a data-aff-link="klookTours" href="https://klook.tp.st/ozrgeXGw">Huangpu River Night Cruise ↗</a>.</li>
    <li><strong>Day 9 (Half-Day Water Town Escape — Zhujiajiao or Suzhou):</strong> Take a 30-minute bullet train to <strong>Suzhou</strong> (UNESCO classical gardens and Pingjiang Road canals) or the metro directly to <strong>Zhujiajiao Water Town</strong> for stone bridges and wooden boat rides.</li>
    <li><strong>Day 10 (Last-Minute Souvenirs → Depart Shanghai Pudong to Third Region):</strong> Ride the 430 km/h <strong>Shanghai Maglev</strong> train to PVG Airport and fly onward to Hong Kong, Tokyo, Seoul or Taipei—finishing with a clean 24-hour safety margin inside your 240-hour transit window!</li>
  </ul>

  <div class="inline-cta">
    <p class="eyebrow">LOCK IN YOUR 10-DAY ESSENTIALS</p>
    <h4>Book sell-out tickets, rail &amp; no-VPN data in one place</h4>
    <p>Avoid sold-out gates at the Forbidden City &amp; Terracotta Warriors and stay online seamlessly across all three cities.</p>
    <div class="button-row">
      <a class="button primary" data-aff-link="klookTours" href="https://klook.tp.st/ozrgeXGw">Book China Tickets on Klook ↗</a>
      <a class="button secondary" data-aff-link="esimHolafly" href="https://yesim.tp.st/8498ahMB">Get 10-Day Unlimited eSIM ↗</a>
    </div>
  </div>

  <h2 id="booking-timeline">Exact pre-trip booking timeline (save this checklist!)</h2>
  <div class="guide-table-wrap">
    <table class="guide-table">
      <thead>
        <tr>
          <th>When</th>
          <th>What to do</th>
          <th>Why it matters</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>4–8 weeks before</strong></td>
          <td>Book A → Beijing and Shanghai → B flights + foreign-friendly hotels (<a data-aff-link="tripHotels" href="https://www.trip.com/hotels/">Trip.com ↗</a>)</td>
          <td>Required proof for 240-hour transit check-in &amp; immigration</td>
        </tr>
        <tr>
          <td><strong>15 days before</strong></td>
          <td>Lock in Beijing → Xi’an and Xi’an → Shanghai bullet trains (<a data-aff-link="tripTrains" href="https://www.trip.com/trains/china/">Trip.com ↗</a>)</td>
          <td>Official rail inventory opens exactly 15 days out</td>
        </tr>
        <tr>
          <td><strong>7–14 days before</strong></td>
          <td>Reserve Forbidden City, Mutianyu Great Wall &amp; Terracotta Warriors (<a data-aff-link="klookTours" href="https://klook.tp.st/ozrgeXGw">Klook ↗</a>)</td>
          <td>Forbidden City sells out fast; pre-booking avoids 3% Alipay QR fees</td>
        </tr>
        <tr>
          <td><strong>2–3 days before</strong></td>
          <td>Verify Alipay/WeChat, install <a data-aff-link="esimAiralo" href="https://airalo.tp.st/vNSWjCXP">Airalo ↗</a> or <a data-aff-link="esimHolafly" href="https://yesim.tp.st/8498ahMB">Yesim eSIM ↗</a>, save offline <a href="../../#cards">Chinese Taxi/Allergy Cards</a></td>
          <td>Ensures instant data, payments and smooth rides the minute you land</td>
        </tr>
      </tbody>
    </table>
  </div>
</article>`
  },
  {
    slug: 'best-apps-for-china-travel',
    category: 'Apps & Survival',
    readTime: '7 min read',
    esim: 'airalo',
    title: 'Essential Apps for China Travel in 2027: Maps, Didi & Payments',
    metaTitle: 'Essential Apps for China Travel in 2027: Maps, Didi & Payments | ChinaGoKit',
    description: 'The 8 essential apps foreigners must install before flying to China in 2027: Alipay, WeChat, Amap vs Apple Maps, Didi ride-hailing, Trip.com, Klook and no-VPN eSIMs.',
    heroHeadline: 'Essential Apps for <em>China Travel</em> in 2027.',
    heroSummary: 'Google Maps is misaligned and Uber does not exist in China. Install and verify these 8 must-have apps on home Wi-Fi before boarding so your phone works like a local’s on Day 1.',
    ctaPrimary: { label: 'Get a No-VPN China eSIM first ↗', href: 'https://airalo.tp.st/vNSWjCXP', affKey: 'esimAiralo' },
    ctaSecondary: { label: 'Make offline Chinese backup cards', href: '../../#cards' },
    toc: [
      ['#must-have-table', 'The 8 essential China apps at a glance'],
      ['#payments-rides', 'Payments & taxis: Alipay, WeChat & Didi'],
      ['#maps-truth', 'Why Google Maps fails in China (use Apple Maps or Amap)'],
      ['#bookings-tickets', 'Trains, hotels & attractions: Trip.com & Klook'],
      ['#translation-offline', 'Translation & offline survival backups']
    ],
    sources: [
      ['Best No-VPN China eSIM Guide (2027)', '../best-china-esim/'],
      ['Alipay & WeChat Pay 3% Fee Guide', '../alipay-wechat-pay-foreigners/'],
      ['ChinaGoKit Offline Chinese Card Generator', '../../#cards']
    ],
    faqs: [
      ['Does Google Maps work in China in 2027?', 'Even if you have a roaming eSIM or VPN so Google Maps loads, its mainland China street maps are years out of date, missing new subway lines and suffering from a GPS coordinate offset (GCJ-02). Use Apple Maps (on iPhone) or Amap / Gaode Maps (English mode on iOS and Android) instead for accurate walking, subway and restaurant navigation.'],
      ['Does Uber work in China?', 'No—Uber sold its China operations to Didi years ago. You do not even need to download a separate Didi app: simply open the built-in English "Didi" mini-program right inside Alipay, enter your destination in English, and pay automatically with your linked foreign card.'],
      ['Do I need to download these China apps before landing?', 'Yes! Download and verify Alipay, WeChat, your travel eSIM, Amap and Trip.com while still at home on fast Wi-Fi. Android users in particular cannot easily access the Google Play Store on Chinese Wi-Fi, and bank 3D-Secure SMS codes are far easier to receive before you fly.'],
      ['What if my phone dies or loses signal in a taxi or restaurant?', 'Always download offline Chinese taxi/hotel and food allergy PNG cards into your phone’s Photos app beforehand (plus carry ¥300–¥500 in small paper cash and a slim 10,000 mAh power bank).']
    ],
    articleHtml: `
<article class="article-prose">
  <h2 id="must-have-table">The 8 essential China apps to install before you fly</h2>
  <p>China’s digital ecosystem is astonishingly convenient—once you have the right apps on your phone. Try arriving with only Uber, Google Maps and a physical Visa card, however, and simple tasks like hailing a cab or ordering dumplings turn stressful fast. Install these 8 essentials on home Wi-Fi <strong>at least 2 days before departure</strong>:</p>

  <div class="guide-table-wrap">
    <table class="guide-table">
      <thead>
        <tr>
          <th>Category</th>
          <th>Must-Have App</th>
          <th>What It Replaces</th>
          <th>Setup Before Flying?</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>1. Mobile Data</strong></td>
          <td><a data-aff-link="esimAiralo" href="https://airalo.tp.st/vNSWjCXP">Airalo ↗</a> or <a data-aff-link="esimHolafly" href="https://yesim.tp.st/8498ahMB">Yesim eSIM ↗</a></td>
          <td>Local SIM + unreliable VPNs</td>
          <td><strong>Yes!</strong> Install on home Wi-Fi</td>
        </tr>
        <tr>
          <td><strong>2. Daily Payments</strong></td>
          <td><strong>Alipay</strong> (Primary)</td>
          <td>Cash, tap-to-pay, metro cards, Uber</td>
          <td><strong>Yes!</strong> Verify passport + link 2 cards</td>
        </tr>
        <tr>
          <td><strong>3. Backup Pay &amp; Menus</strong></td>
          <td><strong>WeChat</strong> (Backup)</td>
          <td>WhatsApp + restaurant table ordering</td>
          <td><strong>Yes!</strong> Link card &amp; verify ID</td>
        </tr>
        <tr>
          <td><strong>4. Ride-Hailing</strong></td>
          <td><strong>Didi</strong> (inside Alipay!)</td>
          <td>Uber / Lyft / Bolt</td>
          <td>No separate app needed—built into Alipay</td>
        </tr>
        <tr>
          <td><strong>5. Maps &amp; Metro</strong></td>
          <td><strong>Apple Maps</strong> (iOS) or <strong>Amap</strong> (English)</td>
          <td>Google Maps</td>
          <td>Download Amap before flying (Android/iOS)</td>
        </tr>
        <tr>
          <td><strong>6. Trains &amp; Hotels</strong></td>
          <td><a data-aff-link="tripTrains" href="https://www.trip.com/trains/china/">Trip.com ↗</a></td>
          <td>12306 &amp; Booking.com</td>
          <td><strong>Yes!</strong> Best for foreign-card rail &amp; stays</td>
        </tr>
        <tr>
          <td><strong>7. Sightseeing Tickets</strong></td>
          <td><a data-aff-link="klookTours" href="https://klook.tp.st/ozrgeXGw">Klook ↗</a></td>
          <td>WeChat-only museum mini-programs</td>
          <td><strong>Yes!</strong> Pre-book Great Wall &amp; Forbidden City</td>
        </tr>
        <tr>
          <td><strong>8. Live Translation</strong></td>
          <td><strong>Apple Translate / Google Translate</strong> (offline pack) + <strong>Pleco</strong></td>
          <td>Phrasebooks</td>
          <td>Download offline Chinese language pack</td>
        </tr>
      </tbody>
    </table>
  </div>

  <h2 id="payments-rides">Payments &amp; taxis: Alipay + WeChat + Built-in Didi</h2>
  <p><strong>Alipay</strong> is the single most useful app on your China trip. Beyond paying for everything by QR code, tap <em>Transport</em> to activate instant subway/bus QR passes in Beijing, Shanghai, Xi’an and Chengdu, and tap <em>Didi Travel</em> inside Alipay to hail metered cars with automatic English address translation.</p>
  <p>Just watch the <strong>¥200 RMB fee cliff</strong>: any single QR scan of ¥200 or less has 0% platform fee, while ¥201+ triggers a 3% fee on the full bill. Read our <a href="../alipay-wechat-pay-foreigners/">Alipay &amp; WeChat Pay 3% Fee Guide</a> or test any purchase in our <a href="../../#budget">3% Fee Calculator</a>.</p>

  <h2 id="maps-truth">Why Google Maps fails in China—and what works instead</h2>
  <div class="callout warn">
    <strong>Do not rely on Google Maps inside mainland China:</strong> Even with an unrestricted roaming eSIM, Google Maps lacks live Chinese subway schedules, misses thousands of new cafes and stations, and suffers from mainland China’s GCJ-02 GPS coordinate shift (placing pins hundreds of meters off the real road).
  </div>
  <ul>
    <li><strong>On iPhone:</strong> Built-in <strong>Apple Maps</strong> automatically switches to high-accuracy local Chinese mapping data the moment you enter mainland China—with clean English station names, subway exits and real-time transit routing!</li>
    <li><strong>On Android (and power users on iOS):</strong> Install <strong>Amap (Gaode Maps / 高德地图)</strong> and switch it to English mode in Settings. It offers razor-sharp walking directions, exact metro carriage exit numbers and live traffic.</li>
  </ul>

  <h2 id="bookings-tickets">Bookings: why Trip.com and Klook save hours of friction</h2>
  <p>Many top Chinese attractions (like the Forbidden City, Terracotta Warriors or Chengdu Panda Base) run reservation systems strictly inside Chinese-language WeChat mini-programs that require passport uploads and sell out days ahead. Booking major attraction passes on <a data-aff-link="klookTours" href="https://klook.tp.st/ozrgeXGw">Klook China Attractions ↗</a> and booking bullet trains &amp; foreign-guest-approved hotels on <a data-aff-link="tripTrains" href="https://www.trip.com/trains/china/">Trip.com ↗</a> lets you pay in your home currency with zero 3% QR surcharge and real English customer support.</p>

  <div class="inline-cta">
    <p class="eyebrow">READY BEFORE YOU BOARD</p>
    <h4>Keep both Western apps &amp; Chinese apps running side by side</h4>
    <p>Install a roaming China eSIM over home Wi-Fi so Google, WhatsApp, Instagram, Alipay and Amap all work smoothly the moment your plane touches down.</p>
    <div class="button-row">
      <a class="button primary" data-aff-link="esimAiralo" href="https://airalo.tp.st/vNSWjCXP">Compare Airalo China eSIM ↗</a>
      <a class="button secondary" data-aff-link="esimHolafly" href="https://yesim.tp.st/8498ahMB">Check Yesim Unlimited eSIM ↗</a>
    </div>
  </div>

  <h2 id="translation-offline">Translation &amp; offline backup essentials</h2>
  <ul>
    <li><strong>Download offline Simplified Chinese packs:</strong> Inside Apple Translate or Google Translate, download the offline Chinese pack so camera menu scanning works even in basement noodle shops with weak reception.</li>
    <li><strong>Save offline PNG cards in your Photos app:</strong> For severe food allergies (peanuts, shellfish, gluten) or showing your exact hotel address to an airport street taxi driver, generate big-font Chinese + Pinyin cards with our <a href="../../#cards">Offline Chinese Taxi &amp; Allergy Card Generator</a> and save them straight to your camera roll.</li>
    <li><strong>Pack a 10,000 mAh power bank:</strong> Because your phone handles your payments, metro ticket, maps and translation all day, battery life is everything—remember airline and high-speed rail rules require power banks in carry-on luggage with clearly printed capacity under 100 Wh (and CCC marking for domestic Chinese flights).</li>
  </ul>
</article>`
  }
];

module.exports = { seoArticles };
