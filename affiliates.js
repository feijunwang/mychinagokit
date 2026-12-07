'use strict';

// =========================================================================
// ChinaGoKit 全站统一联盟推广链接配置（所有 62 个页面共用此文件）
// 后期开通 Travelpayouts 拿到专属推广链接后：
// 1. 把下面对应的 url / hotelUrl 替换成你的正式联盟深链
// 2. 把对应的 sponsored / hotelSponsored 从 false 改成 true（自动显示联盟披露）
// 3. 推送到 GitHub 后，Cloudflare Pages 约 30 秒自动全站同步生效！
// =========================================================================
const affiliates = {
  // 1. Airalo 中国免翻墙 eSIM（✅ Travelpayouts 已开通正式返佣链接！）
  esimAiralo: {
    name: 'Airalo China eSIM',
    url: 'https://airalo.tp.st/vNSWjCXP',
    sponsored: true
  },
  // 2. Yesim 中国免翻墙不限流量 eSIM（✅ Travelpayouts 已开通 18% 高佣金正式返佣链接！）
  esimHolafly: {
    name: 'Yesim China Unlimited eSIM',
    url: 'https://yesim.tp.st/8498ahMB',
    sponsored: true
  },
  // 3. Trip.com 中国高铁订票 + 中国酒店预订（Travelpayouts 项目初审中，通过后替换深链）
  tripTrains: {
    name: 'Trip.com China Trains & Hotels',
    url: 'https://www.trip.com/trains/china/',
    sponsored: false,
    hotelUrl: 'https://www.trip.com/hotels/',
    hotelSponsored: false
  },
  // 4. Klook 中国热门景点门票（✅ Travelpayouts 已开通正式返佣链接！）
  klookTours: {
    name: 'Klook China Attractions',
    url: 'https://klook.tp.st/ozrgeXGw',
    sponsored: true
  },
  // 5. Saily 中国免翻墙 eSIM（NordVPN 旗下，15% 佣金 ✅ 已开通！）
  esimSaily: {
    name: 'Saily China eSIM (by NordVPN)',
    url: 'https://saily.tp.st/HGumFPmD',
    sponsored: true
  },
  // 6. Welcome Pickups 英文举牌接机（8%–9% 佣金，45天 Cookie ✅ 已开通！）
  welcomePickups: {
    name: 'Welcome Pickups Airport Transfers',
    url: 'https://tp.st/chh4q7k3',
    sponsored: true
  },
  // 7. Aviasales 国际中转机票比价（40% 收益分成 ✅ 已开通！）
  aviasalesFlights: {
    name: 'Aviasales Multi-City Flights',
    url: 'https://aviasales.tp.st/voKho7o0',
    sponsored: true
  },
  // 8. KKday 亚洲/中国景点门票与一日游（1%–3% 佣金，Klook 优质备份 ✅ 已开通！）
  kkdayTours: {
    name: 'KKday China Tours & Tickets',
    url: 'https://kkday.tp.st/wYp9JmQX',
    sponsored: true
  },
  // 9. Radical Storage 全球/亚洲行李寄存（8%–10% 佣金，适合中转与退房寄存 ✅ 已开通！）
  radicalStorage: {
    name: 'Radical Storage Luggage Drop',
    url: 'https://radicalstorage.tp.st/fPXYSbGI',
    sponsored: true
  }
};

// 自动渲染全站底部「Before You Land 3 Essentials」按页面主题匹配的高转化变现卡片
const themeCards = {
  esim: () => [
    ['esimAiralo', 'Fixed-GB Value', 'Popular 1 GB–20 GB China roaming eSIMs. Works with Google, WhatsApp & Alipay without a VPN.', 'Compare Airalo plans'],
    ['esimHolafly', 'Unlimited Data', 'Unlimited daily & multi-day China eSIMs for heavy maps, video calls and photo uploads.', 'Explore Yesim Unlimited'],
    ['esimSaily', 'By NordVPN', 'Simple fixed-GB China eSIM backed by Nord Security with built-in web protection.', 'Check Saily plans']
  ],
  visa: (airalo) => [
    ['aviasalesFlights', 'Multi-City Flights', 'Compare A → Mainland China → B onward flights required for 240-hour visa-free transit.', 'Compare flights'],
    [airalo ? 'esimAiralo' : 'esimHolafly', 'No-VPN eSIM', 'Install before departure so maps, translation and Alipay work the moment you land.', 'Explore China eSIMs'],
    ['welcomePickups', 'Airport Transfers', 'Pre-booked English-speaking meet & greet driver at Beijing, Shanghai and major hubs.', 'Book airport pickup']
  ],
  airport: (airalo) => [
    [airalo ? 'esimAiralo' : 'esimHolafly', 'No-VPN eSIM', 'Stay connected right at baggage claim for Didi, Amap and Alipay QR codes.', 'Explore China eSIMs'],
    ['welcomePickups', 'Airport Transfers', 'Skip late-night taxi queues with a fixed-price English meet & greet transfer.', 'Book airport pickup'],
    ['radicalStorage', 'Luggage Storage', 'Drop suitcases near transit hubs or downtown hotels on long layovers and late flights.', 'Find luggage storage']
  ],
  tours: (airalo) => [
    ['klookTours', 'Attractions & Tours', 'Skip-the-line tickets for Great Wall, Forbidden City, Terracotta Warriors & Harbin.', 'Explore experiences'],
    [airalo ? 'esimAiralo' : 'esimHolafly', 'No-VPN eSIM', 'Keep Google, WhatsApp, Instagram and Alipay working seamlessly across China.', 'Explore China eSIMs'],
    ['welcomePickups', 'Airport Transfers', 'Reliable English airport pickup when arriving with luggage or family.', 'Book airport pickup']
  ]
};

for (const section of document.querySelectorAll('[data-affiliates]')) {
  const airalo = section.dataset.esim !== 'holafly';
  const theme = section.dataset.theme && themeCards[section.dataset.theme] ? section.dataset.theme : 'tours';
  const entries = themeCards[theme](airalo);
  for (const [key, category, description, action] of entries) {
    const entry = affiliates[key];
    const card = document.createElement('article');
    card.className = 'partner-card';
    const label = document.createElement('p');
    label.className = 'eyebrow';
    label.textContent = category;
    const title = document.createElement('h3');
    title.textContent = entry.name;
    const detail = document.createElement('p');
    detail.textContent = description;
    const link = document.createElement('a');
    link.href = entry.url;
    link.target = '_blank';
    link.rel = entry.sponsored ? 'sponsored noopener' : 'noopener';
    link.textContent = action + ' ↗';
    card.append(label, title, detail, link);
    if (key === 'tripTrains') {
      const hotels = document.createElement('a');
      hotels.href = entry.hotelUrl;
      hotels.target = '_blank';
      hotels.rel = entry.hotelSponsored ? 'sponsored noopener' : 'noopener';
      hotels.textContent = 'Browse hotels ↗';
      hotels.className = 'hotel-link';
      card.append(hotels);
    }
    section.append(card);
  }
  const useAffiliateLinks = entries.some(([key]) => affiliates[key].sponsored) || affiliates.tripTrains.hotelSponsored;
  if (section.nextElementSibling) {
    section.nextElementSibling.textContent = useAffiliateLinks
      ? 'Some links are affiliate links. We may earn a commission if you book through them.'
      : 'Check current prices, coverage and booking terms with each provider.';
  }
}

// 自动接管长文攻略内嵌的推广链接（<a data-aff-link="esimAiralo"> / "tripHotels" 等）
for (const anchor of document.querySelectorAll('a[data-aff-link]')) {
  const key = anchor.dataset.affLink;
  if (key === 'tripHotels') {
    anchor.href = affiliates.tripTrains.hotelUrl;
    anchor.target = '_blank';
    anchor.rel = affiliates.tripTrains.hotelSponsored ? 'sponsored noopener' : 'noopener';
    continue;
  }
  const entry = affiliates[key];
  if (!entry) continue;
  anchor.href = entry.url;
  anchor.target = '_blank';
  anchor.rel = entry.sponsored ? 'sponsored noopener' : 'noopener';
}
