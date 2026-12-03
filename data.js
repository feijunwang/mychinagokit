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

  const transitHubs = [
    ['HK', 'Hong Kong SAR (counts as separate third region)'],
    ['MO', 'Macao SAR (counts as separate third region)'],
    ['TW', 'Taiwan (counts as separate third region)'],
    ['US', 'United States'],
    ['GB', 'United Kingdom'],
    ['CA', 'Canada'],
    ['AU', 'Australia'],
    ['JP', 'Japan'],
    ['KR', 'South Korea'],
    ['SG', 'Singapore'],
    ['TH', 'Thailand'],
    ['MY', 'Malaysia'],
    ['VN', 'Vietnam'],
    ['DE', 'Germany'],
    ['FR', 'France'],
    ['NL', 'Netherlands'],
    ['AE', 'United Arab Emirates'],
    ['QA', 'Qatar'],
    ['TR', 'Türkiye'],
    ['NZ', 'New Zealand']
  ];

  const transitPorts = [
    ['PEK', 'Beijing Capital Airport (PEK)', 'Beijing', true],
    ['PKX', 'Beijing Daxing Airport (PKX)', 'Beijing', true],
    ['PVG', 'Shanghai Pudong Airport (PVG)', 'Shanghai', true],
    ['SHA', 'Shanghai Hongqiao Airport (SHA)', 'Shanghai', true],
    ['CAN', 'Guangzhou Baiyun Airport (CAN)', 'Guangdong', true],
    ['SZX', 'Shenzhen Bao’an Airport (SZX)', 'Guangdong', true],
    ['TFU', 'Chengdu Tianfu Airport (TFU)', 'Sichuan', true],
    ['CTU', 'Chengdu Shuangliu Airport (CTU)', 'Sichuan', true],
    ['CKG', 'Chongqing Jiangbei Airport (CKG)', 'Chongqing', true],
    ['XIY', 'Xi’an Xianyang Airport (XIY)', 'Shaanxi', true],
    ['HGH', 'Hangzhou Xiaoshan Airport (HGH)', 'Zhejiang', true],
    ['NKG', 'Nanjing Lukou Airport (NKG)', 'Jiangsu', true],
    ['XMN', 'Xiamen Gaoqi Airport (XMN)', 'Fujian', true],
    ['KWL', 'Guilin Liangjiang Airport (KWL)', 'Guangxi', true],
    ['KMG', 'Kunming Changshui Airport (KMG)', 'Yunnan', true],
    ['CSX', 'Changsha Huanghua Airport (CSX)', 'Hunan', true],
    ['DYG', 'Zhangjiajie Hehua Airport (DYG)', 'Hunan', true],
    ['WUH', 'Wuhan Tianhe Airport (WUH)', 'Hubei', true],
    ['TAO', 'Qingdao Jiaodong Airport (TAO)', 'Shandong', true],
    ['TSN', 'Tianjin Binhai Airport (TSN)', 'Tianjin', true],
    ['HAK', 'Haikou Meilan Airport (HAK)', 'Hainan', true],
    ['SYX', 'Sanya Phoenix Airport (SYX)', 'Hainan', true],
    ['HRB', 'Harbin Taiping Airport (HRB)', 'Heilongjiang', true],
    ['SHE', 'Shenyang Taoxian Airport (SHE)', 'Liaoning', true],
    ['DLC', 'Dalian Zhoushuizi Airport (DLC)', 'Liaoning', true],
    ['TYN', 'Taiyuan Wusu Airport (TYN)', 'Shanxi', true],
    ['CGO', 'Zhengzhou Xinzheng Airport (CGO)', 'Henan', true],
    ['KWE', 'Guiyang Longdongbao Airport (KWE)', 'Guizhou', true],
    ['HFE', 'Hefei Xinqiao Airport (HFE)', 'Anhui', true],
    ['KHN', 'Nanchang Changbei Airport (KHN)', 'Jiangxi', true],
    ['WKL', 'West Kowloon High-Speed Rail / Ferry / Other NIA 65 port', 'Guangdong / Coastal', true],
    ['OTHER_NON_PORT', 'Non-designated port (e.g. Lhasa, Urumqi, land border not on NIA list)', 'Non-designated', false]
  ];

  const transitAreas = [
    ['beijing', 'Beijing', true, 'Full municipality'],
    ['shanghai', 'Shanghai', true, 'Full municipality'],
    ['shaanxi', 'Xi’an & Shaanxi', true, 'Full province'],
    ['sichuan', 'Chengdu & Sichuan (11 cities)', true, 'Chengdu, Leshan, Deyang, Meishan, Zigong, etc.'],
    ['chongqing', 'Chongqing', true, 'Full municipality'],
    ['guangdong', 'Guangzhou, Shenzhen & Guangdong', true, 'Full province'],
    ['zhejiang', 'Hangzhou & Zhejiang', true, 'Full province'],
    ['jiangsu', 'Suzhou, Nanjing & Jiangsu', true, 'Full province'],
    ['guangxi', 'Guilin, Yangshuo & Guangxi (12 cities)', true, 'Guilin, Nanning, Liuzhou, Beihai, etc.'],
    ['hunan', 'Zhangjiajie, Changsha & Hunan', true, 'Full province'],
    ['yunnan', 'Kunming, Lijiang, Dali & Yunnan (9 areas)', true, 'Kunming, Lijiang, Dali, Xishuangbanna, etc.'],
    ['fujian', 'Xiamen & Fujian', true, 'Full province'],
    ['hainan', 'Hainan (Sanya / Haikou)', true, 'Full province'],
    ['shanxi', 'Datong & Taiyuan (Shanxi)', true, 'Taiyuan & Datong only'],
    ['heilongjiang', 'Harbin (Heilongjiang)', true, 'Harbin administrative area only'],
    ['tibet', 'Tibet (Lhasa)', false, 'Not allowed under 240h transit (requires regular China visa + Tibet Travel Permit)'],
    ['xinjiang', 'Xinjiang (Urumqi / Kashgar)', false, 'Not allowed under 240h transit (requires regular visa or 30-day national waiver)'],
    ['gansu_qinghai', 'Gansu / Qinghai / Inner Mongolia / Jilin / Ningxia', false, 'Outside the 24 permitted 240h transit provincial areas']
  ];

  function parseIsoDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ''))) return null;
    const [y, m, d] = value.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
    return dt;
  }

  function formatUtcDate(date) {
    return new Intl.DateTimeFormat('en-US', {
      weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
    }).format(date);
  }

  function compute240Window(arrivalStr, departureStr) {
    const arr = parseIsoDate(arrivalStr);
    const dep = parseIsoDate(departureStr);
    if (!arr || !dep) return { valid: false, reason: 'missing_dates' };
    const msDay = 86400000;
    const diffDays = Math.round((dep.getTime() - arr.getTime()) / msDay);
    const clockStart = new Date(arr.getTime() + msDay);
    const deadline = new Date(arr.getTime() + 10 * msDay);
    if (diffDays < 0) {
      return { valid: false, reason: 'reversed', diffDays, clockStartLabel: formatUtcDate(clockStart), deadlineLabel: formatUtcDate(deadline) };
    }
    return {
      valid: diffDays <= 10,
      reason: diffDays <= 10 ? 'ok' : 'over_limit',
      diffDays,
      overBy: Math.max(0, diffDays - 10),
      clockStartLabel: formatUtcDate(clockStart),
      deadlineLabel: formatUtcDate(deadline)
    };
  }

  function assessTransit240({
    passport, origin, onward, entryPort, exitPort,
    arrivalDate, departureDate, areas = [],
    passportValid3m = true, confirmedTicket = true
  }) {
    const checks = [];
    const fixes = [];
    const isMainlandOrSar = ['CN', 'HK', 'MO', 'TW'].includes(passport);
    const hasUnilateral = policy.unilateral.includes(passport);
    const hasMutual = policy.mutual.includes(passport);
    const has30Day = hasUnilateral || hasMutual;
    const has240Passport = policy.transit.includes(passport);

    // 1. Passport check
    if (!passport) {
      return { status: 'empty', headline: 'Select your passport and flight legs', summary: 'Choose your passport nationality, last stop before China, and first stop after China to run a full 6-point compliance audit.', checks: [], fixes: [], window: null };
    }
    if (isMainlandOrSar) {
      return { status: 'warn', headline: 'Confirm special entry document rules', summary: 'Mainland China, Hong Kong SAR, Macao SAR and Taiwan passport/document holders do not use foreign transit waivers. Confirm the Home Return Permit or Mainland Travel Permit rules that apply to you.', checks: [], fixes: [], window: null };
    }
    checks.push({
      id: 'passport',
      label: 'Passport eligibility (57-country list)',
      pass: has240Passport,
      detail: has240Passport
        ? passportName(passport) + ' is on China’s official 57-country 240-hour visa-free transit list.' + (has30Day ? ' Bonus: your passport ALSO qualifies for 30-day nationwide visa-free entry!' : '')
        : passportName(passport) + ' is NOT on the 57-country 240-hour transit list.' + (has30Day ? ' However, your passport qualifies for 30-day nationwide visa-free entry!' : ' Check 24-hour airside transit or apply for a Chinese tourist (L) visa.')
    });
    if (!has240Passport && !has30Day) {
      fixes.push('Your passport cannot use the 240-hour transit waiver. Apply for a standard Chinese visa before flying, or check whether a 24-hour direct airside transit applies.');
    }

    // 2. Third-country / region rule (A -> Mainland China -> B, A != B)
    const originValid = Boolean(origin) && origin !== 'CN';
    const onwardValid = Boolean(onward) && onward !== 'CN';
    const thirdCountryPass = originValid && onwardValid && origin !== onward;
    let routeDetail = '';
    if (!origin || !onward) {
      routeDetail = 'Select both the country/region immediately before China and immediately after China.';
    } else if (origin === 'CN' || onward === 'CN') {
      routeDetail = 'Both Leg A (before China) and Leg B (after China) must be outside Mainland China. Hong Kong, Macao and Taiwan count as valid separate regions.';
      fixes.push('Pick your international point immediately outside Mainland China for both Leg A and Leg B (Hong Kong, Macao, and Taiwan count).');
    } else if (origin === onward) {
      routeDetail = passportName(origin) + ' → Mainland China → ' + passportName(onward) + ' is a same-country round trip. It FAILS the 240-hour transit rule and airlines will deny boarding without a visa.';
      fixes.push('Change either your inbound layover or your outbound flight so Leg A and Leg B differ — for example, fly out via Hong Kong, Tokyo, Seoul, Taipei, or Singapore before heading home.');
    } else {
      const sarNote = (['HK', 'MO', 'TW'].includes(origin) || ['HK', 'MO', 'TW'].includes(onward))
        ? ' Hong Kong SAR, Macao SAR and Taiwan count as valid separate third regions.'
        : '';
      routeDetail = passportName(origin) + ' → Mainland China → ' + passportName(onward) + ' satisfies the A ≠ B third-country/region rule.' + sarNote;
    }
    checks.push({ id: 'route', label: 'A → China → B third-country rule', pass: thirdCountryPass, detail: routeDetail });

    // 3. 240-hour midnight clock calculation
    const win = compute240Window(arrivalDate, departureDate);
    let timeDetail = '';
    if (win.reason === 'missing_dates') {
      timeDetail = 'Enter both your mainland arrival date and departure date to verify the 240-hour clock.';
    } else if (win.reason === 'reversed') {
      timeDetail = 'Your departure date is earlier than your arrival date. Fix your travel dates.';
      fixes.push('Set your departure date on or after your arrival date.');
    } else if (win.valid) {
      timeDetail = 'Within limit (' + win.diffDays + (win.diffDays === 1 ? ' day' : ' days') + '). Clock starts 00:00 on ' + win.clockStartLabel + '; you must clear exit immigration by 23:59 on ' + win.deadlineLabel + '.';
    } else {
      timeDetail = 'Exceeds 240 hours by ' + win.overBy + (win.overBy === 1 ? ' day' : ' days') + ' (' + win.diffDays + ' days total). Latest legal exit for this arrival date is 23:59 on ' + win.deadlineLabel + '.';
      fixes.push('Move your outbound flight to ' + win.deadlineLabel + ' (23:59) or earlier to fit inside 240 hours.');
    }
    checks.push({ id: 'duration', label: '240-hour stay limit (midnight clock)', pass: win.valid, detail: timeDetail });

    // 4. Entry & Exit ports
    const entryObj = transitPorts.find(p => p[0] === entryPort) || transitPorts[0];
    const exitObj = transitPorts.find(p => p[0] === exitPort) || transitPorts[0];
    const portsPass = Boolean(entryObj[3] && exitObj[3]);
    const crossPort = entryObj[0] !== exitObj[0];
    checks.push({
      id: 'ports',
      label: 'Designated entry & exit ports (65 NIA ports)',
      pass: portsPass,
      detail: portsPass
        ? (crossPort
            ? 'Both ' + entryObj[1] + ' (entry) and ' + exitObj[1] + ' (exit) are designated 240h ports. Cross-province open-jaw travel between permitted areas is allowed.'
            : entryObj[1] + ' is an official designated 240-hour transit port.')
        : 'At least one selected port is outside China’s 65 designated 240h ports. You must enter AND exit through approved ports.'
    });
    if (!portsPass) {
      fixes.push('Fly into and out of one of the 65 official NIA ports (such as PEK, PKX, PVG, SHA, CAN, SZX, TFU, CKG, XIY, HGH, KWL, or KMG).');
    }

    // 5. Permitted travel areas
    const selectedAreaObjs = areas.map(id => transitAreas.find(a => a[0] === id)).filter(Boolean);
    const blockedAreas = selectedAreaObjs.filter(a => !a[2]);
    const restrictedCityNotes = selectedAreaObjs.filter(a => a[2] && ['sichuan', 'guangxi', 'yunnan', 'shanxi', 'heilongjiang'].includes(a[0]));
    const areasPass = blockedAreas.length === 0;
    let areaDetail = '';
    if (!selectedAreaObjs.length) {
      areaDetail = 'No provinces selected yet — stay inside China’s 24 permitted provincial-level areas (cross-province travel is allowed).';
    } else if (areasPass) {
      areaDetail = 'All selected destinations (' + selectedAreaObjs.map(a => a[1]).join(', ') + ') are within the 24 permitted 240h areas.' +
        (restrictedCityNotes.length ? ' Note: stay within the approved cities in ' + restrictedCityNotes.map(a => a[1]).join(', ') + '.' : '');
    } else {
      areaDetail = 'Restricted region detected: ' + blockedAreas.map(a => a[1]).join(', ') + '. ' + blockedAreas[0][3] + '.';
      fixes.push('Remove ' + blockedAreas.map(a => a[1]).join(' / ') + ' from a 240-hour transit trip, or obtain a regular Chinese visa (plus Tibet Travel Permit for Tibet) in advance.');
    }
    checks.push({ id: 'areas', label: 'Permitted travel areas (24 provinces)', pass: areasPass, detail: areaDetail });

    // 6. Check-in documents
    const docsPass = Boolean(passportValid3m && confirmedTicket);
    const docIssues = [];
    if (!passportValid3m) docIssues.push('passport needs at least 3 months validity remaining');
    if (!confirmedTicket) docIssues.push('confirmed onward ticket with seat & date is mandatory (standby/open tickets are rejected)');
    checks.push({
      id: 'documents',
      label: 'Airline check-in requirements',
      pass: docsPass,
      detail: docsPass
        ? 'Passport validity (≥ 3 months) and confirmed onward ticket with date & seat both checked.'
        : 'Missing requirement: ' + docIssues.join('; ') + '.'
    });
    if (!docsPass) {
      fixes.push('Before boarding, make sure your passport has ≥ 3 months remaining validity and carry a printed/PDF confirmed onward ticket showing seat and departure date.');
    }

    // Final verdict
    const coreFail = !has240Passport || !thirdCountryPass || !win.valid || !portsPass || !areasPass;
    let status = 'pass';
    let headline = 'Compliant for 240-hour visa-free transit';
    let summary = 'All 6 compliance checks passed! Remember to fill out the temporary entry card on arrival and keep your onward ticket confirmation handy at check-in.';

    if (has30Day && win.valid && win.diffDays <= 30) {
      if (!coreFail && docsPass) {
        status = 'pass';
        headline = 'Compliant — and you even qualify for 30-day visa-free!';
        summary = passportName(passport) + ' passports enjoy China’s 30-day nationwide visa-free policy (no strict third-country rule required). Your itinerary also passes every 240-hour transit check.';
      } else if (!blockedAreas.some(a => a[0] === 'tibet')) {
        status = 'bonus30';
        headline = 'Good news: use 30-day visa-free instead of 240h transit!';
        summary = 'This itinerary fails a 240-hour transit rule, BUT your ' + passportName(passport) + ' passport qualifies for China’s 30-day nationwide visa-free policy (valid through ' + policy.expiry + '). You can fly round-trip, enter any open port, and visit mainland provinces (note: Tibet still requires a Tibet Travel Permit).';
      } else {
        status = 'fail';
        headline = 'Action required: Tibet needs a special permit';
        summary = 'While ' + passportName(passport) + ' qualifies for 30-day visa-free entry to Mainland China, foreign travelers visiting Tibet (Lhasa) still must arrange a Tibet Travel Permit through a licensed agency in advance.';
      }
    } else if (coreFail) {
      status = 'fail';
      headline = 'Not compliant — high risk of boarding denial';
      summary = 'One or more mandatory 240-hour transit rules failed below. Airlines check Timatic at departure and will refuse boarding unless you fix the route or get a Chinese visa.';
    } else if (!docsPass) {
      status = 'warn';
      headline = 'Route passes, but check-in documents need attention';
      summary = 'Your passport, A→China→B route, ports, areas and dates all qualify — resolve the document item(s) below before heading to the airport.';
    }

    return { status, headline, summary, checks, fixes, window: win, has30Day };
  }

  return {
    policy, passportCodes, popular, passportName, guides, assessVisa,
    transitHubs, transitPorts, transitAreas, compute240Window, assessTransit240,
    budgetRates, planningCnyPerUsd, estimateBudget, paymentFee, foodChoices, landmarks
  };
})();
if (typeof module !== 'undefined' && module.exports) module.exports = ChinaGoData;
