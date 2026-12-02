'use strict';

const ChinaGoData = (() => {
  const policy = {
    reviewed: '2026-12-02',
    expiry: 'December 31, 2028',
    unilateral: 'AD AR AU AT BH BE BR BN BG CA CL HR CY DK EE FI FR DE GR HU IS IE IT JP KW LV LI LU MT MC ME NL NZ MK NO OM PE PL PT RO RU SA SK SI KR ES SE CH GB UY'.split(' '),
    mutual: 'AL AG AM AZ BS BB BY BA DM EC FJ GE GD KZ MY MV MU QA WS SM RS SC SG SB SR TH TO AE UZ'.split(' '),
    transit: 'AL AT BY BE BA BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LT LU MT MC ME NL MK NO PL PT RO RU RS SK SI ES SE CH UA GB CA US AR BR CL MX AU NZ BN ID JP KG QA SG KR AE VN'.split(' '),
    hainan: 'AL AR AU AT BY BE BA BR BN BG CA CL HR CY CZ DK EE FI FR DE GR HU IS ID IE IT JP KZ KG LV LT LU MY MT MX MC ME NL NZ MK NO PH PL PT QA KR RO RU RS SG SK SI ES SE CH TH UA AE GB US VN'.split(' '),
    sources: {
      unilateral: 'https://cs.mfa.gov.cn/lh/lhqz_149493/cjwd/',
      extension: 'https://www.mfa.gov.cn/mfa_eng/xw/fyrbt/202612/t20261201_12070867.html',
      mutual: 'https://en.hainan.gov.cn/englishsite/TTravel/202605/8f158096bb6d4d0eb74bf1e6ee34014a.shtml',
      agreements: 'https://cs.mfa.gov.cn/lh/lhqz_149493/list/202607/t20260713_11981384.html',
      transit: 'https://en.nia.gov.cn/n147418/n147463/c183412/content.html',
      ports: 'https://en.nia.gov.cn/n147418/n147468/c187308/content.html',
      hainan: 'https://en.nia.gov.cn/n147418/n147463/c180637/content.html',
      hotline: 'https://en.nia.gov.cn/n147418/n147468/c194788/content.html',
      payment: 'https://english.shanghai.gov.cn/en-Individuals-BankingandPayments-Payments/20260921/c2c94d06a0454c8fa05386b80d0ae865.html'
    }
  };

  const passportCodes = 'AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI CV KH CM CA CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG MK NO OM PK PW PS PA PG PY PE PH PL PT QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VA VE VN YE ZM ZW XK'.split(' ');
  const popular = 'US GB CA AU DE FR JP KR SG MY TH VN ID IN PH MX BR'.split(' ');
  const regions = new Intl.DisplayNames(['en'], { type: 'region' });
  const passportName = code => ({
    US: 'United States', GB: 'United Kingdom', KR: 'South Korea', CZ: 'Czech Republic',
    HK: 'Hong Kong SAR', MO: 'Macao SAR', TW: 'Taiwan', VA: 'Vatican City'
  }[code] || regions.of(code));

  // Each entry pairs an ordinary passport with an illustrative gateway, not a flight schedule.
  const guides = [
    ['US', 'us', 'Los Angeles', 'Shanghai', 'Tokyo'],
    ['GB', 'uk', 'London', 'Beijing', 'Seoul'],
    ['CA', 'canadian', 'Vancouver', 'Shanghai', 'Tokyo'],
    ['AU', 'australian', 'Sydney', 'Shanghai', 'Seoul'],
    ['DE', 'german', 'Frankfurt', 'Beijing', 'Seoul'],
    ['FR', 'french', 'Paris', 'Shanghai', 'Tokyo'],
    ['JP', 'japanese', 'Tokyo', 'Shanghai', 'Seoul'],
    ['KR', 'south-korean', 'Seoul', 'Beijing', 'Tokyo'],
    ['SG', 'singapore', 'Singapore', 'Guangzhou', 'Hong Kong'],
    ['MY', 'malaysian', 'Kuala Lumpur', 'Guangzhou', 'Hong Kong'],
    ['TH', 'thai', 'Bangkok', 'Chengdu', 'Hong Kong'],
    ['VN', 'vietnamese', 'Hanoi', 'Guangzhou', 'Hong Kong'],
    ['ID', 'indonesian', 'Jakarta', 'Shanghai', 'Seoul'],
    ['IN', 'indian', 'New Delhi', 'Shanghai', 'Tokyo'],
    ['PH', 'philippines', 'Manila', 'Sanya', 'Hong Kong'],
    ['MX', 'mexican', 'Mexico City', 'Beijing', 'Hong Kong'],
    ['BR', 'brazilian', 'São Paulo', 'Beijing', 'Seoul'],
    ['IT', 'italian', 'Rome', 'Shanghai', 'Tokyo'],
    ['ES', 'spanish', 'Madrid', 'Beijing', 'Seoul'],
    ['NL', 'dutch', 'Amsterdam', 'Shanghai', 'Hong Kong'],
    ['CH', 'swiss', 'Zurich', 'Shanghai', 'Tokyo'],
    ['IE', 'irish', 'Dublin', 'Beijing', 'Seoul'],
    ['AT', 'austrian', 'Vienna', 'Beijing', 'Tokyo'],
    ['BE', 'belgian', 'Brussels', 'Beijing', 'Seoul'],
    ['NZ', 'new-zealand', 'Auckland', 'Shanghai', 'Hong Kong'],
    ['PT', 'portuguese', 'Lisbon', 'Beijing', 'Seoul'],
    ['PL', 'polish', 'Warsaw', 'Beijing', 'Tokyo'],
    ['GR', 'greek', 'Athens', 'Shanghai', 'Seoul'],
    ['HU', 'hungarian', 'Budapest', 'Shanghai', 'Tokyo'],
    ['DK', 'danish', 'Copenhagen', 'Beijing', 'Seoul'],
    ['SE', 'swedish', 'Stockholm', 'Beijing', 'Tokyo'],
    ['FI', 'finnish', 'Helsinki', 'Shanghai', 'Seoul'],
    ['NO', 'norwegian', 'Oslo', 'Beijing', 'Tokyo'],
    ['CZ', 'czech', 'Prague', 'Beijing', 'Seoul'],
    ['UA', 'ukrainian', 'Istanbul', 'Beijing', 'Tokyo'],
    ['RU', 'russian', 'Moscow', 'Beijing', 'Seoul'],
    ['TR', 'turkish', 'Istanbul', 'Shanghai', 'Tokyo'],
    ['AE', 'emirati', 'Dubai', 'Shanghai', 'Seoul'],
    ['QA', 'qatari', 'Doha', 'Guangzhou', 'Bangkok'],
    ['SA', 'saudi', 'Riyadh', 'Beijing', 'Seoul'],
    ['BH', 'bahraini', 'Manama', 'Beijing', 'Tokyo'],
    ['KW', 'kuwaiti', 'Kuwait City', 'Guangzhou', 'Hong Kong'],
    ['OM', 'omani', 'Muscat', 'Guangzhou', 'Hong Kong'],
    ['PK', 'pakistani', 'Islamabad', 'Beijing', 'Tokyo'],
    ['BD', 'bangladeshi', 'Dhaka', 'Guangzhou', 'Hong Kong'],
    ['NP', 'nepali', 'Kathmandu', 'Chengdu', 'Tokyo'],
    ['ZA', 'south-african', 'Johannesburg', 'Beijing', 'Hong Kong'],
    ['IL', 'israeli', 'Tel Aviv', 'Shanghai', 'Seoul'],
    ['AR', 'argentinian', 'Buenos Aires', 'Shanghai', 'Tokyo'],
    ['CL', 'chilean', 'Santiago', 'Shanghai', 'Seoul'],
    ['PE', 'peruvian', 'Lima', 'Shanghai', 'Tokyo'],
    ['UY', 'uruguayan', 'Montevideo', 'Beijing', 'Seoul'],
    ['KZ', 'kazakh', 'Almaty', 'Beijing', 'Seoul'],
    ['KG', 'kyrgyz', 'Bishkek', 'Beijing', 'Seoul'],
    ['BN', 'bruneian', 'Bandar Seri Begawan', 'Shanghai', 'Hong Kong'],
    ['AL', 'albanian', 'Tirana', 'Beijing', 'Seoul']
  ].map(([code, slug, origin, gateway, onward]) => ({
    code, slug: slug + '-citizens', origin, gateway, onward
  }));

  function assessVisa(code, days, route, purpose) {
    if (!code) return 'empty';
    if (['CN', 'HK', 'MO', 'TW'].includes(code)) return 'documents';
    if (purpose === 'restricted') return 'restricted';
    if (days <= 30 && policy.unilateral.includes(code)) return 'unilateral';
    if (days <= 30 && policy.mutual.includes(code)) return 'mutual';
    if (route === 'hainan' && days <= 30 && policy.hainan.includes(code)) return 'hainan';
    if (route === 'transit' && days <= 10 && policy.transit.includes(code)) return 'transit';
    if (route === 'return' && policy.transit.includes(code) &&
        !policy.unilateral.includes(code) && !policy.mutual.includes(code)) return 'roundTrip';
    if (route === 'transit' && days === 1) return 'shortTransit';
    return 'visa';
  }

  const budgetRates = {
    backpacker: { room: 220, food: 80, train: 260, local: 25, tickets: 35, esim: 55 },
    mid: { room: 520, food: 160, train: 380, local: 55, tickets: 80, esim: 85 },
    luxury: { room: 1450, food: 380, train: 680, local: 180, tickets: 160, esim: 150 }
  };
  const planningCnyPerUsd = 7.1;

  function estimateBudget(days, people, tier, trainRides) {
    const rate = budgetRates[tier];
    const personDays = days * people;
    const items = [
      ['Accommodation', days * Math.ceil(people / 2) * rate.room],
      ['Food & drink', personDays * rate.food],
      ['Intercity trains', trainRides * people * rate.train],
      ['Local transport', personDays * rate.local],
      ['Attractions', personDays * rate.tickets],
      ['eSIM', people * rate.esim]
    ];
    return { items, total: items.reduce((sum, [, amount]) => sum + amount, 0) };
  }

  function paymentFee(amount) {
    const cents = Math.round(amount * 100);
    return cents > 20000 ? Math.round(cents * 0.03) / 100 : 0;
  }

  const foodChoices = [
    ['No spicy food', '请不要放辣椒，也不要加辣椒油。', 'Qǐng bú yào fàng làjiāo, yě bú yào jiā làjiāoyóu.'],
    ['Mild spice', '请只放一点点辣。', 'Qǐng zhǐ fàng yì diǎndiǎn là.'],
    ['Severe peanut / tree nut allergy', '我对花生和坚果严重过敏。请不要使用花生、坚果、花生油或含有它们的酱料。请用干净的锅具和餐具，避免交叉接触。', 'Wǒ duì huāshēng hé jiānguǒ yánzhòng guòmǐn. Qǐng bú yào shǐyòng huāshēng, jiānguǒ, huāshēngyóu huò hányǒu tāmen de jiàngliào. Qǐng yòng gānjìng de guōjù hé cānjù, bìmiǎn jiāochā jiēchù.'],
    ['Seafood allergy', '我对海鲜过敏。请不要放鱼、虾、蟹、贝类、鱼露或蚝油，请避免交叉接触。', 'Wǒ duì hǎixiān guòmǐn. Qǐng bú yào fàng yú, xiā, xiè, bèilèi, yúlù huò háoyóu, qǐng bìmiǎn jiāochā jiēchù.'],
    ['Vegan', '我是纯素食者，不吃任何动物制品，包括肉、鱼、蛋、奶、蜂蜜和动物油。', 'Wǒ shì chúnsùshízhě, bù chī rènhé dòngwù zhìpǐn, bāokuò ròu, yú, dàn, nǎi, fēngmì hé dòngwùyóu.'],
    ['No pork', '我不吃猪肉，也不吃猪油或用猪肉做的汤。', 'Wǒ bù chī zhūròu, yě bù chī zhūyóu huò yòng zhūròu zuò de tāng.'],
    ['Halal only', '我只吃符合清真要求的食物。请不要使用猪肉、猪油或酒，也请避免交叉接触。', 'Wǒ zhǐ chī fúhé qīngzhēn yāoqiú de shíwù. Qǐng bú yào shǐyòng zhūròu, zhūyóu huò jiǔ, yě qǐng bìmiǎn jiāochā jiēchù.'],
    ['Gluten allergy / must avoid gluten', '我不能吃含麸质的食物。请不要用小麦、大麦、黑麦、面粉或含小麦的酱油，也请避免交叉接触。', 'Wǒ bù néng chī hán fūzhì de shíwù. Qǐng bú yào yòng xiǎomài, dàmài, hēimài, miànfěn huò hán xiǎomài de jiàngyóu, yě qǐng bìmiǎn jiāochā jiēchù.'],
    ['No cilantro', '请不要放香菜。', 'Qǐng bú yào fàng xiāngcài.'],
    ['Lactose intolerant', '我乳糖不耐受，请不要加牛奶或含乳糖的奶制品。', 'Wǒ rǔtáng bú nàishòu, qǐng bú yào jiā niúnǎi huò hán rǔtáng de nǎizhìpǐn.'],
    ['Room-temperature water', '请给我常温水，不加冰。', 'Qǐng gěi wǒ chángwēn shuǐ, bù jiā bīng.'],
    ['Ice water', '请给我一杯冰水。', 'Qǐng gěi wǒ yì bēi bīngshuǐ.']
  ];

  const landmarks = [
    ['Beijing Capital Airport', '北京首都国际机场', 'Běijīng Shǒudū Guójì Jīchǎng'],
    ['Beijing Daxing Airport', '北京大兴国际机场', 'Běijīng Dàxīng Guójì Jīchǎng'],
    ['Forbidden City, Beijing', '北京故宫博物院', 'Běijīng Gùgōng Bówùyuàn'],
    ['Shanghai Pudong Airport', '上海浦东国际机场', 'Shànghǎi Pǔdōng Guójì Jīchǎng'],
    ['Shanghai Hongqiao Railway Station', '上海虹桥火车站', 'Shànghǎi Hóngqiáo Huǒchēzhàn'],
    ['The Bund, Shanghai', '上海外滩', 'Shànghǎi Wàitān'],
    ['Chengdu Panda Base', '成都大熊猫繁育研究基地', 'Chéngdū Dàxióngmāo Fányù Yánjiū Jīdì'],
    ['Terracotta Warriors, Xi’an', '西安秦始皇帝陵博物院（兵马俑）', 'Xī’ān Qín Shǐhuáng Dìlíng Bówùyuàn (Bīngmǎyǒng)'],
    ['Hongyadong, Chongqing', '重庆洪崖洞', 'Chóngqìng Hóngyádòng']
  ];

  return {
    policy, passportCodes, popular, passportName, guides, assessVisa,
    budgetRates, planningCnyPerUsd, estimateBudget, paymentFee, foodChoices, landmarks
  };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = ChinaGoData;
