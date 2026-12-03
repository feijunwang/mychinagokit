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
  }
];

module.exports = { seoArticles };
