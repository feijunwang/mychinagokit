'use strict';

// 后续仅替换对应 url 为你的正式联盟深链，并把 sponsored 从 false 改为 true。
// 目前使用各品牌的公开入口，没有放入跟踪码。所有页面通过同一配置生成三张卡片。
const affiliates = {
  esimAiralo: { name: 'Airalo China eSIM', url: 'https://www.airalo.com/china-esim', sponsored: false },
  esimHolafly: { name: 'Holafly Unlimited', url: 'https://esim.holafly.com/esim-china/', sponsored: false },
  tripTrains: {
    name: 'Trip.com China Trains & Hotels',
    url: 'https://www.trip.com/trains/china/', sponsored: false,
    hotelUrl: 'https://www.trip.com/hotels/', hotelSponsored: false
  },
  klookTours: { name: 'Klook China Attractions', url: 'https://www.klook.com/destination/co1020-mainland-china/1-things-to-do/', sponsored: false }
};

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
  section.nextElementSibling.textContent = useAffiliateLinks
    ? 'Some links are affiliate links. We may earn a commission if you book through them.'
    : 'Check current prices, coverage and booking terms with each provider.';
}
