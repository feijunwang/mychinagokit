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
  }
};

// 自动渲染全站底部「Before You Land 3 Essentials」变现卡片
for (const section of document.querySelectorAll('[data-affiliates]')) {
  const airalo = section.dataset.esim !== 'holafly';
  const entries = [
    [airalo ? 'esimAiralo' : 'esimHolafly', 'Connectivity', 'Set up mobile data for maps, messages and translations.', 'Explore eSIMs'],
    ['tripTrains', 'Rail & stays', 'Compare intercity rail routes and book accommodation ahead.', 'Explore trains'],
    ['klookTours', 'Attractions', 'Find tickets, guided visits and day trips around China.', 'Explore experiences']
  ];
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
