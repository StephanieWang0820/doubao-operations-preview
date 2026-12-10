const $ = (selector) => document.querySelector(selector);
const asset = (name) => name.startsWith('../') ? name : 'figma-assets/' + name;
const image = (name, className = '') => `<img src="${asset(name)}" alt="" class="${className}">`;
const metrics = [
  ['成交金额', 3224.88, '¥', '万', false],
  ['成交订单数', 3224, '', '', false],
  ['结算金额', 3224.88, '¥', '万', true],
  ['成交人数', 3224, '', '', true],
  ['退款率(支付时间)', 3224.88, '¥', '万', false],
  ['成交退款金额', 3224.88, '¥', '万', false],
  ['商品曝光次数', 52.4, '', '万', false],
  ['商品点击次数', 4.32, '', '万', false],
  ['客单价', 97.87, '¥', '', true],
  ['首购客户数', 2635, '', '', false],
  ['复购客户数', 589, '', '', true],
  ['首购客户成交金额', 2674.3, '¥', '万', false],
  ['复购客户成交金额', 550.58, '¥', '万', true],
  ['复购率', 18.27, '', '%', false],
  ['商品曝光点击率（次数）', 8.24, '', '%', false],
  ['商品点击-成交率（次数）', 7.46, '', '%', true],
  ['商品曝光-成交率（次数）', 16.08, '', '%', false],
  ['千次曝光用户支付金额', 15739.30, '¥', '', false]
];
const metricDescriptions = [
  '统计周期内，支付成功订单带来的商家收入总额（未剔除退款）。成交金额=用户支付金额+智能优惠券+平台补贴+达人补贴+预售定金',
  '统计周期内支付成功的订单数。',
  '统计周期内已完成结算的订单金额。',
  '统计周期内成功支付的去重用户数。',
  '统计周期内支付的订单中，发生退款的订单占比。',
  '统计周期内成交订单产生的退款金额。',
  '统计周期内商品被展示的总次数。',
  '统计周期内商品被点击的总次数。',
  '统计周期内成交金额除以成交人数。',
  '统计周期内首次在本店成功支付的客户数。',
  '统计周期内再次在本店成功支付的客户数。',
  '统计周期内首购客户贡献的成交金额。',
  '统计周期内复购客户贡献的成交金额。',
  '统计周期内复购客户数占成交客户数的比例。',
  '统计周期内商品点击次数占商品曝光次数的比例。',
  '统计周期内从商品点击到成交的转化比例。',
  '统计周期内从商品曝光到成交的转化比例。',
  '统计周期内每千次商品曝光对应的用户支付金额。'
];
const metricsPerPage = 6;
// 前四项来自 PC 成交商品榜，第五项取自 PC 混资券成交明细。
const rankedCards = [
  {"photo": "../assets/ranking-haier-washer.png", "name": "海尔初色大容量超薄变频 洗衣机家用无霜变频旗舰官", "value": "¥3,202.33", "badge": 0, "metric": "近7日成交金额"},
  {"photo": "../assets/ranking-haier-tv.png", "name": "海尔小红花品质款电视85H5D 85吋高刷高色域大内存4K游戏护眼电视级能效家用无霜变频旗舰官", "value": "¥2,806.50", "badge": 1, "metric": "近7日成交金额"},
  {"photo": "../assets/ranking-haier-washer-auto.png", "name": "海尔全自动减震除螨洗脱一体租房宿舍", "value": "¥2,368.00", "badge": 2, "metric": "近7日成交金额"},
  {"photo": "../assets/ranking-haier-waterheater.png", "name": "海尔BK5PLUS速热80L储水式电热水器正品【家用一级能效】", "value": "¥1,986.20", "badge": 2, "metric": "近7日成交金额"},
  {"photo": "../assets/ranking-haier-tv.png", "name": "【自营】海尔小红花电视50H5D 50吋大内存高清游戏家用护眼客厅电视", "value": "¥5,900.25", "badge": 2, "metric": "券引导支付金额"}
];
const rankingVariant = () => $('[data-preview-module="ranking"]').dataset.variant ?? 'one';
const rankingListSales = [63452300, 6452300, 1345.23];
const badges = [
  ['imgRectangle2131357363.svg', 'imgUnion.svg', 'imgUnion1.svg'],
  ['imgRectangle2131357364.svg', 'imgUnion2.svg', 'imgUnion3.svg'],
  ['imgRectangle2131357365.svg', 'imgUnion4.svg', 'imgUnion5.svg']
];
const searches = [
  { name: '白色十字对开门冰箱', photo: 'imgImage1.png', category: '冰箱', volume: '5万–7.5万', sales: '¥5万–¥7.5万', change: '7.1%' },
  { name: '自清洁壁挂式空调', photo: 'imgImage2.png', category: '空调', volume: '5万–7.5万', sales: '¥5万–¥7.5万', change: '7.1%' },
  { name: '新一级能效变频空调', photo: '../assets/search-ac.png', category: '空调', volume: '4万–6万', sales: '¥3万–¥5万', change: '6.2%' },
  { name: '滚筒洗烘一体洗衣机', photo: '../assets/search-washer.png', category: '洗衣机', volume: '2.5万–4万', sales: '¥2万–¥4万', change: '2.3%' },
  { name: '家用零冷水热水器', photo: '../assets/search-waterheater.png', category: '热水器', volume: '1万–2.5万', sales: '¥1万–¥2万', change: '4.1%' },
  { name: '新风静音家用空调', photo: '../assets/search-ac.png', category: '空调', volume: '2万–4万', sales: '¥1.5万–¥3万', change: '2.8%' }
];
const searchesPerPage = 2;
const multipliers = { all: 1, self: .68, other: .32 };
const cycles = {
  1: { weight: .17, axis: ['11/29'], samples: [1] },
  7: { weight: 1, axis: ['11/23','11/24','11/25','11/26','11/27','11/28','11/29'], samples: [.12,.14,.10,.17,.13,.15,.19] },
  30: { weight: 4.2, axis: ['10/31','11/05','11/10','11/15','11/20','11/25','11/29'], samples: [.10,.13,.12,.15,.14,.17,.19] },
  'year-end': { weight: 3.6, axis: ['12/01','12/02','12/03','12/04','12/05','12/06','12/07'], samples: [.11,.12,.13,.14,.16,.16,.18] },
  'double-11': { weight: 4.8, axis: ['11/05','11/06','11/07','11/08','11/09','11/10','11/11'], samples: [.10,.11,.12,.13,.14,.17,.23] },
  'mid-autumn': { weight: 2.1, axis: ['09/21','09/22','09/23','09/24','09/25','09/26','09/27'], samples: [.10,.11,.12,.16,.21,.17,.13] }
};
let rankingPeriod = '7';
let rankingStore = 'all';
let metricPage = 0;
let searchPage = 0;
let selectedPoint = null;
let activeMetric = null;
const sheet = $('#sheet');
const scrollContent = $('main');
const previewButtons = document.querySelectorAll('[data-preview-plan]');
const previewModules = [...document.querySelectorAll('[data-preview-module]')];
const trend = $('.trend');
const canvas = $('#chart');
const context = canvas.getContext('2d');
const cycle = () => cycles[$('#period').value];
const firstMetricOnPage = page => page * metricsPerPage;
const pageForMetric = index => Math.floor(index / metricsPerPage);

function metricText(index, factor = 1) {
  const [, value, prefix, unit] = metrics[index];
  const scaled = value * (unit === '%' ? 1 : cycle().weight * multipliers[$('#store').value]) * factor;
  return prefix + scaled.toLocaleString('zh-CN', {
    minimumFractionDigits: prefix && !unit ? 2 : 0,
    maximumFractionDigits: prefix || unit ? 2 : 0
  }) + unit;
}

function pager(total, current, type) {
  return Array.from({ length: total }, (_, i) =>
    `<button aria-label="第 ${i + 1} 页" aria-pressed="${i === current}" data-page="${i}" data-group="${type}"></button>`
  ).join('');
}

function renderMetrics(page = metricPage, target = $('#metrics')) {
  const start = firstMetricOnPage(page);
  const end = firstMetricOnPage(page + 1);
  target.innerHTML = metrics.slice(start, end).map(([name, , , , declines], i) => {
    const index = start + i;
    return `<div class="metric-card">
      <button type="button" class="metric-name" data-metric-info="${index}" aria-label="解读${name}" aria-haspopup="dialog" aria-controls="sheet">${name}</button>
      <button type="button" class="metric" data-metric="${index}" aria-label="查看${name}趋势，${metricText(index)}" aria-pressed="${index === activeMetric}">
        <strong>${metricText(index)}</strong><small class="${declines ? 'down' : ''}">${image(declines ? 'imgProperty1.svg' : 'imgProperty2.svg')}9.99%</small>
      </button>
    </div>`;
  }).join('');
  if (target.id !== 'metrics') return;
  $('#metric-pages').innerHTML = pager(pageForMetric(metrics.length - 1) + 1, page, 'metric');
}

function rankingItems() {
  const variant = rankingVariant();
  if (variant === 'three') return rankedCards.slice(0, 3).map((item, index) => ({
    ...item, photo: `rank-list-${index + 1}.png`, name: rankedCards[0].name, metric: '成交金额'
  }));
  if (variant === 'two') return rankedCards.map(item => (
    item.metric === '近7日成交金额' ? { ...item, metric: '7日成交金额' } : item
  ));
  return rankedCards;
}

function renderRanking() {
  const variant = rankingVariant();
  const weight = cycles[rankingPeriod].weight * multipliers[rankingStore];
  $('#products').innerHTML = rankingItems().map(({ photo, name, value, badge, metric }, i) => {
    const [standardBadge, left, right] = badges[badge];
    const background = variant === 'two' ? `rank-compact-${badge + 1}.svg` : standardBadge;
    const leaves = i >= 3 ? '' : image(left,'rank-left') + image(right,'rank-right');
    const rank = `<span class="rank-badge">${image(background)}${leaves}<span>TOP</span><b>${i + 1}</b></span>`;
    if (variant === 'three') {
      const sales = rankingListSales[i] * weight;
      const inTenThousands = sales >= 10000;
      const amount = (inTenThousands ? sales / 10000 : sales).toLocaleString('zh-CN', {
        minimumFractionDigits: 2, maximumFractionDigits: 2
      });
      return `<button class="product" data-product="${i}">${rank}<span class="product-photo">${image(photo)}</span><span class="ranking-row-name">${name}</span><span class="ranking-row-sales">${metric}<span class="ranking-row-amount"><strong>¥${amount}</strong>${inTenThousands ? '万' : ''}</span></span></button>`;
    }
    const amount = weight === 1 ? value : (Number(value.replace(/[^\d.]/g, '')) * weight)
      .toLocaleString('zh-CN', { style: 'currency', currency: 'CNY' }).replace('￥', '¥');
    const picture = `<span class="product-photo">${image(photo)}${variant === 'two' ? '' : rank}</span>`;
    const cardMetric = variant === 'two' ? (rankingPeriod === '7' ? '7日成交金额' : '成交金额') : metric;
    const copy = `<span class="ranking-card-copy"><span>${cardMetric}</span><strong>${amount}</strong></span>`;
    return `<button class="product" data-product="${i}">${picture}${copy}${variant === 'two' ? rank : ''}</button>`;
  }).join('');
}

const searchVariant = () => $('[data-preview-module="search"]').dataset.variant ?? 'one';
const searchPublishLabel = () => searchVariant() === 'one' ? '发布商品' : '去发品';

function renderOpportunityThumbnail(photo, leftImage) {
  const picture = image(photo);
  const acLayers = photo === 'opportunity-inline-ac.png';
  const face = leftImage ? `<span class="potential-thumb-face">${acLayers ? image('opportunity-inline-ac-base.png') : ''}${picture}</span>` : picture;
  return `<div class="potential-thumbs${leftImage ? ' potential-thumbs-inline' : ''}" aria-hidden="true">${face}</div>`;
}

function renderSearchListCard({ name, photo, volume, sales, change, index }, publishLabel, detail = false) {
  const title = detail
    ? `<h3 class="hot-title"><span>${name}</span></h3>`
    : `<button type="button" class="hot-title" data-search="${index}"><span>${name}</span></button>`;
  const publishAttribute = detail ? 'data-opportunity-publish' : 'data-publish';
  return `<article class="search-list-card">
    <div class="search-list-main">
      <div class="search-list-photo">${image(photo)}<span>热卖商品</span></div>
      <div class="search-list-copy">${title}<p>${volume}次搜索</p></div>
      <div class="potential-action"><button type="button" ${publishAttribute}="${index}" aria-label="${publishLabel}：${name}">${publishLabel}</button></div>
    </div>
    <dl class="search-list-stats">
      <div><dt>成交金额</dt><dd class="search-list-amount">${sales}</dd></div>
      ${image('search-list-divider.svg')}
      <div><dt>成交增速</dt><dd class="search-list-growth">${image('imgProperty2.svg')}${change}</dd></div>
    </dl>
  </article>`;
}

function renderSearch(page = searchPage, target = $('#hot-search')) {
  const matching = searches.map((item, index) => ({ ...item, index }));
  const start = page * searchesPerPage;
  const variant = searchVariant();
  const listed = variant === 'four';
  const featured = variant === 'two';
  const leftImage = variant === 'left-image';
  const titleIcon = leftImage ? 'opportunity-inline-topic.svg' : featured ? 'search-potential-topic.svg?v=2647' : 'search-topic-icon.svg';
  const riseIcon = leftImage ? 'opportunity-inline-rise.svg' : featured ? 'search-potential-rise.svg' : 'potential-rise.svg';
  const publishLabel = searchPublishLabel();
  if (target.id === 'hot-search') {
    $('#search-title').textContent = listed || featured || leftImage ? '卖什么？发现豆包新商机' : variant === 'three' ? '发豆包热搜商品' : '发布豆包潜力品';
    $('#search-more-chevron').src = 'figma-assets/' + (listed ? 'search-list-chevron.svg' : leftImage ? 'opportunity-inline-chevron.svg' : featured ? 'search-potential-chevron.svg' : 'imgFrame2147239409.svg');
  }
  target.innerHTML = matching.slice(start, start + searchesPerPage).map(({ name, photo, volume, sales, change, index: i }) => {
    if (listed) return renderSearchListCard({
      name, photo: ['search-list-fridge.png', 'search-list-ac.png'][i] ?? photo,
      volume, sales, change: ['30.12%', '30.34%'][i] ?? change, index: i
    }, publishLabel);
    const changeBadge = `<span class="potential-change">${image(riseIcon)}${change}</span>`;
    const searchLabel = variant === 'three' && i < 2 ? '5万+次搜索' : volume + '次搜索';
    const thumbnails = leftImage ? ['opportunity-inline-fridge.png', 'opportunity-inline-ac.png'] : featured ? ['search-potential-fridge.png', 'search-potential-ac.png'] : [];
    const thumbnail = renderOpportunityThumbnail(thumbnails[i] ?? photo, leftImage);
    if (variant !== 'three') return `<article class="potential-card">
      ${leftImage ? thumbnail : ''}
      <div class="potential-copy">
        <button class="hot-title" data-search="${i}">${image(titleIcon)}<span>${name}</span></button>
        <dl>
          <div><dt>搜索次数</dt><dd>${volume}</dd></div>
          <div><dt>成交金额</dt><dd>${sales} ${changeBadge}</dd></div>
        </dl>
      </div>
      <div class="potential-action">
        ${leftImage ? '' : thumbnail}
        <button data-publish="${i}" aria-label="${publishLabel}：${name}">${publishLabel}</button>
      </div>
    </article>`;
    return `<article class="hot-card"><button class="hot-title" data-search="${i}">${image('search-topic-icon.svg')}<span>${name}</span></button><div class="hot-main"><span class="hot-thumb">${image('imgImage.png')}${image(photo)}</span><div class="hot-copy"><span>商品成交金额</span><b>${sales}</b>${i >= searchesPerPage ? changeBadge : ''}</div></div><div class="hot-bottom"><span>${searchLabel}</span><button data-publish="${i}" aria-label="${name}去发品">去发品</button></div></article>`;
  }).join('');
  if (target.id !== 'hot-search') return;
  $('#search-pages').innerHTML = pager(Math.ceil(matching.length / searchesPerPage), page, 'search');
}

function selectMetric(index) {
  activeMetric = index;
  selectedPoint = null;
  document.querySelectorAll('#metrics [data-metric]').forEach(card => {
    card.setAttribute('aria-pressed', Number(card.dataset.metric) === index);
  });
  drawTrend();
}

function drawTrend() {
  $('.trend summary span').textContent = trend.open ? '收起' : '展开趋势图';
  if (!trend.open || activeMetric === null || !context) return;
  const reference = activeMetric === 0 && $('#period').value === '7' && $('#store').value === 'all';
  $('.trend-reference').hidden = !reference;
  const { axis, samples } = cycle();
  const labels = reference ? ['00:00','00:02','00:04','00:06','00:08','00:10','00:12'] : axis;
  const raw = samples.map((sample, i) => sample * (reference ? 1 : .82 + ((i * 3 + activeMetric * (i + 1)) % 7) * .07));
  const { width, height } = canvas.getBoundingClientRect();
  if (!width || !height) return;
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  context.scale(scale, scale);
  const x = i => raw.length < 2 ? width / 2 : 4 + (width - 8) * i / (raw.length - 1);
  const y = i => height - 9 - raw[i] / Math.max(...raw) * (height - 20);

  if (!reference) {
    context.beginPath();
    raw.forEach((_, i) => i ? context.lineTo(x(i), y(i)) : context.moveTo(x(i), y(i)));
    context.strokeStyle = '#3377ff';
    context.lineWidth = 2.5;
    context.lineJoin = 'round';
    context.stroke();
  }
  if (selectedPoint !== null || raw.length === 1) {
    const at = selectedPoint ?? 0;
    context.beginPath();
    if (reference) {
      context.moveTo(x(at), 8);
      context.lineTo(x(at), height - 8);
      context.strokeStyle = '#3377ff80';
      context.lineWidth = 1;
      context.stroke();
    } else {
      context.arc(x(at), y(at), 4, 0, Math.PI * 2);
      context.fillStyle = '#3377ff';
      context.fill();
    }
  }
  canvas.setAttribute('aria-label', metrics[activeMetric][0] + '趋势图，按左右方向键查看时间点');
  const maximum = Math.max(...raw);
  const referenceTicks = ['255','205','15%','10%','5%','0'];
  const ticks = reference ? referenceTicks : [1,.8,.6,.4,.2,0].map(factor => parseFloat(metricText(activeMetric, maximum * factor).replace(/[¥,]/g, '')).toLocaleString('zh-CN', { maximumFractionDigits: 0, notation: 'compact' }));
  $('#chart-y').innerHTML = ticks.map(label => `<span>${label}</span>`).join('');
  $('#chart-axis').innerHTML = labels.map(label => `<span>${label}</span>`).join('');
  $('#chart-point').textContent = selectedPoint === null ? '' : labels[selectedPoint] + ' · ' + metricText(activeMetric, samples[selectedPoint]);
}

// 同步自 PC Demo 冰箱购前关注卡片。
const insightFactors = {
  "开门方式": {
    "type": "决策信息",
    "quotes": [
      "想买台高度 175 厘米以内的冰箱，开门方式要左开门",
      "我想买台侧开门的保鲜冰箱，有哪些合适的款式",
      "我想买台 600升左右的零嵌式冰箱，开门方式选十字对开门的，有没有合适的推荐",
      "家用冰箱选双开门还是抽屉式开门更合适",
      "家里厨房门比较窄，买侧开门冰箱搬运和开门方便吗？",
      "冰箱靠墙摆放，选什么开门方式拿取食材更顺手？"
    ]
  },
  "品牌": {
    "type": "决策信息",
    "quotes": [
      "想买台冰箱，哪个牌子的压缩机耐用、噪音小？",
      "预算五千以内，海尔、美的和容声的冰箱怎么选？",
      "家里用，想要保鲜好又省电的冰箱，哪个品牌口碑好？",
      "有没有售后靠谱、维修方便的冰箱品牌推荐？",
      "同样是十字对开门，海尔和美的哪款性价比更高？",
      "租房用想买台耐用实惠的冰箱，有推荐的牌子吗？",
      "想买国产冰箱，哪个品牌的保鲜和做工比较稳定？",
      "家里有小孩，哪个冰箱品牌的售后和质量更让人放心？"
    ]
  },
  "尺寸": {
    "type": "决策信息",
    "quotes": [
      "冰箱位宽 90 厘米，预留空间后选多宽的冰箱合适？",
      "想买一台 600 升左右的冰箱，机身尺寸大概多大？",
      "家里厨房门比较窄，冰箱能不能顺利搬进去？",
      "橱柜深度 60 厘米，选哪种尺寸的冰箱不容易凸出来？",
      "冰箱两侧和顶部要留多少散热空间？",
      "小户型想买大容量冰箱，有没有占地小一点的尺寸？",
      "冰箱位高度只有 180 厘米，选多高的机型合适？",
      "量冰箱尺寸时要不要把门、把手也算进去？"
    ]
  },
  "容量": {
    "type": "参考信息",
    "quotes": [
      "三口之家买多大容量的冰箱比较够用？",
      "家里经常囤菜，500 升和 600 升的冰箱差别大吗？",
      "两个人住，买 300 升左右的冰箱够不够？",
      "家里五口人，冰箱选多大容量不容易放满？",
      "想要冷冻空间大一些，选多大容量、什么分区合适？",
      "冰箱标的总容量和实际能装的东西一样多吗？",
      "平时一周采购一次，三口之家选 400 升够用吗？",
      "冷藏和冷冻空间比例怎么选，囤肉比较多选多大合适？"
    ]
  },
  "能效等级": {
    "type": "参考信息",
    "quotes": [
      "冰箱一级能效比二级能效一年能省多少电？",
      "每天都开着的冰箱，买一级能效有必要吗？",
      "同容量冰箱里，能效等级不同电费差多少？",
      "预算有限，能效等级和保鲜功能哪个更值得优先选？",
      "一级能效冰箱价格贵一些，长期用划算吗？",
      "怎么从参数上看冰箱耗电量高不高？",
      "能效标识上的综合耗电量，按每天用电量怎么看？",
      "家里夏天开门频繁，一级能效还能省下多少电？"
    ]
  },
  "是否变频": {
    "type": "参考信息",
    "quotes": [
      "冰箱买变频还是定频，日常使用差别明显吗？",
      "变频冰箱是不是更安静？晚上放客厅会不会吵？",
      "预算差几百元，变频款值得买吗？",
      "变频冰箱的温度控制和保鲜效果会更好吗？",
      "家里开关门比较频繁，选变频冰箱合适吗？",
      "变频冰箱后期维修是不是更贵？",
      "变频冰箱刚启动时声音大吗，夜里会不会影响睡觉？",
      "变频和定频冰箱的温度波动差距明显吗？"
    ]
  },
  "安装方式": {
    "type": "加分信息",
    "quotes": [
      "冰箱送货上门后会帮忙安装和调平吗？",
      "嵌入式冰箱安装前要预留哪些尺寸？",
      "冰箱安装需要单独收费吗，拆旧机能一起处理吗？",
      "家里楼道比较窄，大冰箱能送上楼吗？",
      "冰箱靠墙摆放，安装时要留多少距离？",
      "冰箱可以预约送货安装时间吗？",
      "嵌入式冰箱装好后门板需要另外购买和安装吗？",
      "安装冰箱前要不要先确认插座和地面排水位置？"
    ]
  },
  "制冷循环系统": {
    "type": "加分信息",
    "quotes": [
      "冰箱单循环和多循环有什么区别，串味会少一些吗？",
      "想让冷藏和冷冻互不串味，选哪种循环系统？",
      "多循环冰箱制冷会更均匀吗？",
      "风冷冰箱的循环系统要怎么看？",
      "不同制冷循环系统会影响耗电和噪音吗？",
      "预算四千左右，有必要选独立多循环的冰箱吗？",
      "独立循环能减少冷藏室和冷冻室之间的串味吗？",
      "双循环和三循环日常使用起来差异大不大？"
    ]
  },
  "产地": {
    "type": "加分信息",
    "quotes": [
      "冰箱国产和进口的主要差别在哪里？",
      "同一个品牌不同产地的冰箱，质量和配置一样吗？",
      "买冰箱怎么看生产地和整机产地？",
      "进口冰箱售后维修会不会不方便？",
      "国产冰箱有哪些做工和用料比较好的型号？",
      "进口冰箱价格高一些，实际使用体验差别大吗？",
      "国内生产的进口品牌冰箱，和原产地版本配置一样吗？",
      "买冰箱时产地会影响质保和配件供应吗？"
    ]
  }
};
const insightTopics = Object.keys(insightFactors);
// 补齐方案3末页，原声来自 PC Demo 的冰箱问题示例。
const extraAccordionFactors = {
  "售后服务": {
    "type": "加分信息",
    "quotes": [
      "冰箱整机和压缩机分别保修几年？",
      "冰箱上门维修一般多久能响应？",
      "买冰箱后发现制冷有问题，退换和保修怎么处理？",
      "偏远地区买冰箱也能上门安装和维修吗？",
      "冰箱过了保修期，常见维修大概要多少钱？",
      "哪个冰箱品牌售后网点多，维修比较方便？",
      "冰箱压缩机保修期内坏了，上门检修要收费吗？",
      "搬家后冰箱需要重新安装，品牌售后能提供服务吗？"
    ]
  },
  "保鲜效果": {
    "type": "加分信息",
    "quotes": [
      "零度保鲜和普通冷藏有什么区别？",
      "果蔬保鲜能维持多久？",
      "肉类长期保存应该看什么功能？"
    ]
  },
  "噪音": {
    "type": "加分信息",
    "quotes": [
      "多少分贝算安静？",
      "放在客厅附近会不会吵？",
      "运行时偶尔有声音正常吗？"
    ]
  }
};
const insightAccordionPages = [
  ['开门方式', '品牌', '能效等级', '是否变频'],
  ['尺寸', '容量', '安装方式', '制冷循环系统'],
  ['产地', '售后服务', '保鲜效果', '噪音']
];
const insightFilterTopics = ['开门方式', '品牌', '能效等级', '尺寸', '容量', '是否变频', '安装方式', '制冷循环系统', '产地'];
let insightPage = 0;
let openInsightTopic = insightAccordionPages[0][0];

function renderInsightAccordion(page = insightPage, target = $('#insight-accordion')) {
  const topics = insightAccordionPages[page];
  target.innerHTML = topics.map((topic, i) => {
    const { type, quotes } = insightFactors[topic] ?? extraAccordionFactors[topic];
    return `
    <details name="purchase-insights-factors" class="insight-accordion-card"${topic === openInsightTopic ? ' open' : ''}>
      <summary>
        <span class="insight-accordion-label"><b>${topic}</b><small>${type}</small></span>
        <span class="insight-accordion-toggle"><span class="action-chevron" aria-hidden="true">${image('imgFrame2147239408.svg')}</span></span>
      </summary>
      <div class="insight-divider" aria-hidden="true">${image('intent-quote.svg')}${image('intent-accordion-divider.svg')}</div>
      <div class="insight-voices">
        ${quotes.slice(0, 2).map(quote => `<p>“${quote}”</p>`).join('')}
        <span class="insight-card-closequote" aria-hidden="true">${image('insight-v3-close.svg')}</span>
        <button class="more" data-insight-accordion-topic="${i}" aria-label="查看${topic}的更多原声">更多原声<span class="action-chevron" aria-hidden="true">${image('imgFrame2147239409.svg')}</span></button>
      </div>
    </details>`;
  }).join('');
  if (target.id !== 'insight-accordion') return;
  $('#insight-pages').innerHTML = pager(insightAccordionPages.length, page, 'insight');
}

function centerInsightTopic(animate = false) {
  const track = $('.insight-topic-track');
  const selected = track.querySelector('[aria-pressed="true"]');
  if (!selected || !track.clientWidth) return;

  const trackBox = track.getBoundingClientRect();
  const selectedBox = selected.getBoundingClientRect();
  const centered = track.scrollLeft + selectedBox.left - trackBox.left +
    (selectedBox.width - track.clientWidth) / 2;
  const left = Math.max(0, Math.min(centered, track.scrollWidth - track.clientWidth));
  track.scrollTo({
    left,
    behavior: animate && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant'
  });
}

function renderInsightTopic(index) {
  $('.insight-topic-track').querySelectorAll('[data-insight-filter]').forEach(button => {
    button.setAttribute('aria-pressed', Number(button.dataset.insightFilter) === index);
  });
  $('.insight-topic-voices').innerHTML = insightFactors[insightFilterTopics[index]].quotes.slice(0, 3).map((quote, row) =>
    `<p>${image(row === 0 ? 'insight-comment-first.svg' : 'insight-comment.svg')}<span>“${quote}”</span></p>`
  ).join('');
  centerInsightTopic(true);
}

const insightOpeningQuotes = ['法式冰箱和十字开门冰箱哪个更值得推荐', '三门冰箱和两门冰箱选哪种更好'];
function insightVoiceQuotes(topic) {
  const { quotes } = insightFactors[topic];
  return topic === '开门方式' || topic === '品牌' ? [...insightOpeningQuotes, ...quotes] : quotes;
}

const extraDoorVoices = [
  '冰箱右边紧贴墙，门打开 90 度能把抽屉拉出来吗？',
  '厨房过道只有 80 厘米，法式四门打开会挡路吗？',
  '家里经常囤大盒冻货，对开门和十字四门哪个更方便？',
  '想买嵌入式冰箱，左右各要留多少空间才能开门？',
  '冰箱门能换方向吗？我家橱柜装好后只能往左开。',
  '父母平时拿冷冻食品多，下拉抽屉和对开门哪个省力？',
  '法式冰箱的冷冻室要弯腰拿东西吗？最上层能放什么？'
];

function showInsightVoices(topic) {
  const { type, quotes } = insightFactors[topic];
  const opening = topic === '开门方式' ? insightOpeningQuotes : [];
  const additional = topic === '开门方式' ? extraDoorVoices : [];
  const importance = type === '决策信息' ? '核心决策' : '参考';
  show('用户原声', `
    <div class="insight-voice-sheet">
      <p><strong>${topic}</strong> 是影响用户购买冰箱的 <strong>${importance}</strong> 信息</p>
      <ul>${[...opening, ...quotes, ...additional].map((quote, index) => `
        <li>${image(index === 0 ? 'voices-first.svg' : 'voices-comment.svg')}<span>“${quote}”</span></li>`).join('')}</ul>
    </div>`, 'voices');
}

function renderPurchaseInsights() {
  $('.insight-topic-track').innerHTML = insightFilterTopics.map((topic, index) =>
    `<button type="button" data-insight-filter="${index}" aria-pressed="false"><span>${topic}</span><small>${insightFactors[topic].type}</small></button>`
  ).join('');
}

function renderInsightCards() {
  const listed = $('#purchase-insights').dataset.variant === 'four';
  const assetPrefix = listed ? 'insight-list' : 'insight-plan-one';
  $('#insight-track').innerHTML = insightTopics.map(topic => {
    const { type } = insightFactors[topic];
    const quotes = insightVoiceQuotes(topic).slice(0, 3);
    if (listed && topic === '开门方式') quotes[2] = '想买台高度 175 厘米以内的冰箱，最好是左开门的';
    return `
    <article class="insight-card">
      <header class="insight-card-heading">
        <h3>${topic}</h3><span>${type}</span>
        <button type="button" class="more" data-insight-topic="${topic}" aria-label="查看${topic}的更多原声"><span class="action-chevron" aria-hidden="true">${image(`${assetPrefix}-chevron.svg`)}</span></button>
      </header>
      <div class="insight-divider" aria-hidden="true">${image(`${assetPrefix}-quote.svg`)}${image(`${assetPrefix}-divider.svg`)}</div>
      <div class="insight-voices">
        ${quotes.map(quote => `<p>“${quote}”</p>`).join('')}
        ${!listed || topic === '品牌' ? `<span class="insight-card-closequote" aria-hidden="true">${image(`${assetPrefix}-close.svg`)}</span>` : ''}
      </div>
    </article>`;
  }).join('');
}

const insightTrack = $('#insight-track');
let insightWheelDistance = 0;
let insightWheelTime = -Infinity;
let insightWheelSettled = false;
insightTrack.addEventListener('wheel', event => {
  if (insightDrag || event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY) * 1.25) return;
  event.preventDefault();
  if (event.timeStamp - insightWheelTime > 140) {
    insightWheelDistance = 0;
    insightWheelSettled = false;
  }
  insightWheelTime = event.timeStamp;
  if (insightWheelSettled) return;

  const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? insightTrack.clientWidth : 1;
  insightWheelDistance += event.deltaX * scale;
  if (Math.abs(insightWheelDistance) < 24) return;
  insightWheelSettled = true;

  settleInsightCard(Math.sign(insightWheelDistance));
}, { passive: false });

let insightSettleFrame;
let insightSnapTarget;
function insightSnapPoints(anchor) {
  const start = insightTrack.scrollLeft;
  const trackStart = insightTrack.getBoundingClientRect().left
    + (parseFloat(getComputedStyle(insightTrack).scrollPaddingLeft) || 0);
  const end = insightTrack.scrollWidth - insightTrack.clientWidth;
  const offsets = [...new Set([...insightTrack.children].map(card =>
    Math.max(0, Math.min(end, Math.round(start + card.getBoundingClientRect().left - trackStart)))
  ))];

  const current = offsets.reduce((closest, offset, index) =>
    Math.abs(offset - anchor) < Math.abs(offsets[closest] - anchor) ? index : closest, 0);
  return { offsets, current };
}

function settleInsightCard(direction) {
  const { offsets, current } = insightSnapPoints(insightSnapTarget ?? insightTrack.scrollLeft);
  const next = offsets[current + direction];
  if (next !== undefined) scrollInsightTo(next);
}

function scrollInsightTo(next) {
  const start = insightTrack.scrollLeft;

  cancelAnimationFrame(insightSettleFrame);
  if (start === next || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    insightSnapTarget = undefined;
    insightTrack.classList.remove('is-settling');
    insightTrack.scrollLeft = next;
    return;
  }

  insightSnapTarget = next;
  insightTrack.classList.add('is-settling');
  const started = performance.now();
  function settle(now) {
    const progress = Math.min(1, (now - started) / 320);
    insightTrack.scrollLeft = start + (next - start) * (1 - (1 - progress) ** 3);
    if (progress < 1) {
      insightSettleFrame = requestAnimationFrame(settle);
    } else {
      insightSnapTarget = undefined;
      insightTrack.classList.remove('is-settling');
    }
  }
  insightSettleFrame = requestAnimationFrame(settle);
}

let insightDrag;
enableTrackDrag(insightTrack, {
  start() {
    cancelAnimationFrame(insightSettleFrame);
    const start = insightTrack.scrollLeft;
    insightDrag = insightSnapPoints(insightSnapTarget ?? start);
    insightSnapTarget = undefined;
    insightTrack.classList.add('is-settling');
  },
  move(position) {
    const { offsets, current } = insightDrag;
    const previous = offsets[current - 1] ?? offsets[current];
    const next = offsets[current + 1] ?? offsets[current];
    insightTrack.scrollLeft = Math.max(previous, Math.min(next, position));
  },
  end(distance) {
    const { offsets, current } = insightDrag;
    insightDrag = undefined;
    const adjacent = offsets[current + Math.sign(distance)];
    const threshold = Math.min(56, Math.abs(adjacent - offsets[current]) / 3);
    scrollInsightTo(adjacent !== undefined && Math.abs(distance) >= threshold ? adjacent : offsets[current]);
  }
});

function show(title, content, filter = '') {
  sheet.dataset.metricFilter = filter;
  $('#sheet-title').textContent = title;
  $('#sheet-body').innerHTML = content;
  if (!sheet.open) sheet.showModal();
  sheet.scrollTop = 0;
  sheet.querySelector('button[aria-label="关闭"]').focus();
}

function isMetricFilterBackdrop(event) {
  if (!sheet.open || !sheet.dataset.metricFilter || event.target !== sheet) return false;
  const { left, right, top, bottom } = sheet.getBoundingClientRect();
  return event.clientX < left || event.clientX >= right || event.clientY < top || event.clientY >= bottom;
}

let pressedFilterBackdrop = false;
sheet.addEventListener('pointerdown', event => {
  pressedFilterBackdrop = isMetricFilterBackdrop(event);
});
sheet.addEventListener('click', event => {
  if (pressedFilterBackdrop && isMetricFilterBackdrop(event)) sheet.close();
  pressedFilterBackdrop = false;
});

const carouselTransitions = new WeakMap();

function carouselPageStride(track) {
  const gap = parseFloat(getComputedStyle(track).getPropertyValue('--carousel-page-gap'));
  return track.clientWidth + gap;
}

function animatePageChange(track, direction, render, dragOffset = 0) {
  carouselTransitions.get(track)?.();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !track.animate) {
    render();
    return;
  }

  const viewport = track.parentElement;
  const stride = carouselPageStride(track);
  const startHeight = track.offsetHeight;
  const outgoing = track.cloneNode(true);
  outgoing.removeAttribute('id');
  outgoing.querySelectorAll('details[name]').forEach(card => card.removeAttribute('name'));
  outgoing.classList.add('carousel-outgoing');
  outgoing.inert = true;
  outgoing.setAttribute('aria-hidden', 'true');
  viewport.append(outgoing);
  render();

  const timing = { duration: 300, easing: 'cubic-bezier(.22,.61,.36,1)', fill: 'both' };
  const translate = offset => ({ transform: `translateX(${offset}px)` });
  const incoming = track.animate([translate(direction * stride + dragOffset), translate(0)], timing);
  const leaving = outgoing.animate([translate(dragOffset), translate(-direction * stride)], timing);
  const resize = viewport.animate([{ height: `${startHeight}px` }, { height: `${track.offsetHeight}px` }], timing);
  const clean = () => {
    incoming.cancel();
    leaving.cancel();
    resize.cancel();
    outgoing.remove();
    carouselTransitions.delete(track);
  };
  carouselTransitions.set(track, clean);
  incoming.onfinish = clean;
}

function changeCarouselPage(group, next, dragOffset) {
  const current = group === 'metric' ? metricPage : group === 'insight' ? insightPage : searchPage;
  if (next === current) return false;
  const track = group === 'metric' ? $('#metrics') : group === 'insight' ? $('#insight-accordion') : $('#hot-search');
  if (group === 'insight') {
    const topics = insightAccordionPages[current];
    const openIndex = [...track.children].findIndex(card => card.open);
    if (openIndex !== -1 || topics.includes(openInsightTopic)) {
      openInsightTopic = topics[openIndex] ?? null;
    }
  }
  animatePageChange(track, Math.sign(next - current), () => {
    if (group === 'metric') {
      metricPage = next;
      renderMetrics();
      if (trend.open) selectMetric(firstMetricOnPage(metricPage));
    } else if (group === 'insight') {
      insightPage = next;
      renderInsightAccordion();
    } else {
      searchPage = next;
      renderSearch();
    }
  }, dragOffset);
  return true;
}

for (const [group, track] of [['metric', '#metrics'], ['search', '#hot-search'], ['insight', '#insight-accordion']]) {
  const content = $(track);
  const viewport = content.parentElement;
  const renderPreview = { metric: renderMetrics, search: renderSearch, insight: renderInsightAccordion }[group];
  const pages = $('#' + group + '-pages');
  function adjacentPage(forward) {
    const active = pages.querySelector('[aria-pressed="true"]');
    const next = forward ? active?.nextElementSibling : active?.previousElementSibling;
    return next ? Number(next.dataset.page) : null;
  }
  function turnPage(forward) {
    const next = adjacentPage(forward);
    if (next !== null) changeCarouselPage(group, next);
  }

  let wheelDistance = 0;
  let wheelDirection = 0;
  let previousWheelSpeed = 0;
  let lastWheelTime = -Infinity;
  let wheelTurned = false;
  function handleCarouselWheel(event) {
    const dx = event.deltaX;
    if (event.ctrlKey || Math.abs(dx) <= Math.abs(event.deltaY) * 1.25) return;
    event.preventDefault();

    const scale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientWidth : 1;
    const speed = Math.abs(dx * scale);
    const direction = Math.sign(dx);
    const afterPause = event.timeStamp - lastWheelTime > 120;
    // A new swipe can begin while the previous swipe's momentum is still fading.
    const afterMomentum = previousWheelSpeed <= 8 && speed >= Math.max(12, previousWheelSpeed * 3);
    if (afterPause || direction !== wheelDirection || afterMomentum) {
      wheelDistance = 0;
      wheelTurned = false;
    }
    lastWheelTime = event.timeStamp;
    wheelDirection = direction;
    previousWheelSpeed = speed;
    if (wheelTurned) return;

    wheelDistance += speed;
    if (wheelDistance < 40) return;
    wheelTurned = true;
    turnPage(direction > 0);
  }
  viewport.addEventListener('wheel', handleCarouselWheel, { passive: false });
  pages.addEventListener('wheel', handleCarouselWheel, { passive: false });

  let start;
  let preview;
  let suppressClick = false;
  viewport.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    start = { x: event.clientX, y: event.clientY, id: event.pointerId, offset: 0 };
    suppressClick = false;
  });
  window.addEventListener('pointermove', event => {
    if (start?.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!start.active) {
      if (Math.abs(dx) < Math.max(6, Math.abs(dy) * 1.25)) return;
      carouselTransitions.get(content)?.();
      content.getAnimations().forEach(animation => animation.cancel());
      start.active = true;
      start.width = Math.max(1, content.clientWidth);
      start.stride = carouselPageStride(content);
      suppressClick = true;
    }

    const direction = Math.sign(dx);
    const next = adjacentPage(dx < 0);
    if (start.next !== next) {
      preview?.remove();
      preview = null;
      start.next = next;
      if (next !== null) {
        preview = content.cloneNode(false);
        preview.removeAttribute('id');
        preview.inert = true;
        preview.setAttribute('aria-hidden', 'true');
        preview.classList.add('carousel-outgoing');
        renderPreview(next, preview);
        preview.querySelectorAll('details[name]').forEach(card => card.removeAttribute('name'));
        viewport.append(preview);
      }
    }
    const distance = Math.min(start.stride, Math.abs(dx));
    start.offset = direction * (preview ? distance : Math.min(24, distance * 0.25));
    content.style.transform = `translateX(${start.offset}px)`;
    if (preview) preview.style.transform = `translateX(${start.offset - direction * start.stride}px)`;
  });

  function finishDrag(event) {
    if (start?.id !== event.pointerId) return;
    const drag = start;
    start = null;
    if (!drag.active) return;
    preview?.remove();
    preview = null;
    content.style.transform = '';
    if (event.type === 'pointerup' && drag.next !== null && Math.abs(drag.offset) >= Math.min(56, drag.width / 4)) {
      changeCarouselPage(group, drag.next, drag.offset);
    } else if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      content.animate([{ transform: `translateX(${drag.offset}px)` }, { transform: 'none' }], {
        duration: 220, easing: 'ease-out'
      });
    }
  }
  window.addEventListener('pointerup', finishDrag);
  window.addEventListener('pointercancel', finishDrag);
  viewport.addEventListener('click', event => {
    if (!suppressClick || event.detail === 0) return;
    suppressClick = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);
  viewport.addEventListener('dragstart', event => event.preventDefault());
}

const opportunityPage = $('#opportunity-page');
const opportunityBack = $('#opportunity-back');
let opportunityCategory = '';
let opportunityPeriod = '7';
const opportunityItems = [
  { name: searches[0].name, category: '冰箱', photo: 'fridge' },
  { name: searches[1].name, category: '空调', photo: 'ac' },
  { name: '变频静音洗烘一体洗衣机', category: '洗衣机', photo: 'washer' },
  { name: '恒温零冷水燃气热水器', category: '热水器', photo: 'heater' }
];
const publishPage = $('#publish-page');
const opportunityBackground = [...$('#app-preview').children].filter(node => node !== opportunityPage && node !== publishPage);
let opportunityTrigger;
let opportunityTransition;

function renderOpportunityResults() {
  const category = opportunityCategory;
  const { weight } = cycles[opportunityPeriod];
  const amount = value => (value * weight).toLocaleString('zh-CN', { maximumFractionDigits: 2 });
  const volume = `${amount(5)}万-${amount(7.5)}万`;
  const sales = `¥${amount(5)}万-¥${amount(7.5)}万`;
  const rows = [0, 1, 2, 3, 1, 2, 3].filter(index =>
    !category || category === '全部类目' || opportunityItems[index].category === category
  );
  const results = $('#opportunity-results');
  const variant = searchVariant();
  const leftImage = variant === 'left-image';
  const listed = variant === 'four';
  results.dataset.variant = leftImage || listed ? variant : '';
  results.innerHTML = rows.map(index => {
    const { name, photo } = opportunityItems[index];
    if (listed) return renderSearchListCard({
      name, photo: ['search-list-fridge.png', 'search-list-ac.png'][index] ?? `opportunity-${photo}.png`,
      volume, sales, change: ['30.12%', '30.34%'][index] ?? '7.1%', index
    }, '去发品', true);
    const thumbnail = leftImage && index === 0 ? 'opportunity-detail-inline-fridge.png'
      : leftImage && index === 1 ? 'opportunity-inline-ac.png' : `opportunity-${photo}.png`;
    const thumbnails = renderOpportunityThumbnail(thumbnail, leftImage);
    const assetPrefix = leftImage ? 'opportunity-detail-inline' : 'opportunity';
    return `<article class="potential-card">
      ${leftImage ? thumbnails : ''}
      <div class="potential-copy">
        <h3 class="hot-title">${image(assetPrefix + '-topic.svg')}<span>${name}</span></h3>
        <dl>
          <div><dt>搜索次数</dt><dd>${volume}</dd></div>
          <div><dt>成交金额</dt><dd>${sales} <span class="potential-change">${image(assetPrefix + '-rise.svg')}7.1%</span></dd></div>
        </dl>
      </div>
      <div class="potential-action">
        ${leftImage ? '' : thumbnails}
        <button type="button" data-opportunity-publish="${index}" aria-label="去发品：${name}">去发品</button>
      </div>
    </article>`;
  }).join('') || '<p class="opportunity-empty">该类目暂无商机</p>';
}

function animatePageSlide(page, open) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  const frames = [{ transform: 'translateX(100%)' }, { transform: 'translateX(0)' }];
  return page.animate(open ? frames : frames.reverse(), {
    duration: 280, easing: 'cubic-bezier(.22,.61,.36,1)', fill: 'both'
  });
}

async function moveOpportunityPage(open, trigger) {
  if (open === !opportunityPage.hidden || opportunityTransition) return;
  if (open) {
    opportunityTrigger = trigger;
    renderOpportunityResults();
    opportunityPage.hidden = false;
    opportunityPage.scrollTop = 0;
    opportunityBackground.forEach(node => { node.inert = true; });
    opportunityBack.focus({ preventScroll: true });
  }
  opportunityTransition = animatePageSlide(opportunityPage, open);
  if (opportunityTransition) {
    await opportunityTransition.finished;
    opportunityTransition.cancel();
    opportunityTransition = null;
  }
  if (!open) {
    opportunityPage.hidden = true;
    opportunityBackground.forEach(node => { node.inert = false; });
    opportunityTrigger?.focus({ preventScroll: true });
  }
}

let publishTrigger;
let publishBackground = [];
let publishTransition;

// Product names and thumbnails from the desktop Demo.
const managementProducts = {
  空调: ['search-ac.png', '自清洁壁挂式空调', '新一级能效变频空调'],
  洗衣机: ['search-washer.png', '变频静音洗烘一体洗衣机', '滚筒洗烘一体洗衣机'],
  热水器: ['search-waterheater.png', '恒温零冷水燃气热水器', '一级能效燃气热水器'],
  电热水器: ['pending-product-waterheater.png', '海尔BK5PLUS速热80L储水式电热水器正品【家用一级能效】'],
  电视: ['ranking-haier-tv.png', '海尔小红花品质款电视55H5D', '海尔小红花品质款电视85H5D']
};

function renderManagementPreview() {
  $('#management-search').textContent = insightCategory;
  const [photo, ...names] = managementProducts[insightCategory] ?? [];
  const items = insightCategory === '冰箱'
    ? rankingItems().slice(0, 2)
    : names.map(name => ({ name, photo: '../assets/' + photo }));
  $('#management-count').textContent = '售卖中 ' + items.length;
  const prices = insightCategory === '冰箱' ? ['¥2,999', '¥4,599'] : [];
  const products = $('#management-products');
  products.className = 'management-products count-' + items.length;
  products.innerHTML = items.map(({ name, photo }, index) => `
    <div class="management-product">
      <img src="${photo}" alt="">
      <span class="management-product-name">${name}</span>
      ${prices[index] ? `<span class="management-product-price">${prices[index]}</span>` : ''}
    </div>`).join('') || '<p>暂无该类目的示例商品</p>';
}

async function movePublishPage(open, trigger) {
  if (open === !publishPage.hidden || publishTransition) return;
  if (open) {
    publishTrigger = trigger;
    const previews = [...publishPage.children];
    const preview = {
      'insight-edit': $('.management-preview'),
      metrics: $('.compass-metrics-preview'),
      ranking: $('.compass-products-preview'),
      product: $('.ranked-product-preview')
    }[trigger.hasAttribute('data-product') ? 'product' : trigger.dataset.details] ?? previews[0];
    previews.forEach(item => { item.hidden = item !== preview; });
    publishPage.setAttribute('aria-label', preview.getAttribute('aria-label'));
    if (trigger.hasAttribute('data-product')) {
      const { photo, name } = rankingItems()[Number(trigger.dataset.product)];
      $('#ranked-detail-photo').src = photo;
      $('#ranked-detail-name').textContent = name;
    }
    if (trigger.dataset.details === 'insight-edit') renderManagementPreview();
    if (trigger.dataset.details === 'metrics') {
      const channels = [['抖音', 8], ['抖音极速版', 2], ['抖音商城APP', 3], ['豆包', 1]];
      const total = channels.reduce((sum, [, factor]) => sum + factor, 0);
      $('#compass-sales-values').innerHTML = [['整体', total], ...channels].map(([name, factor]) =>
        `<span aria-label="${name}成交金额 ${metricText(0, factor)}">${metricText(0, factor)}</span>`).join('');
    }
    if (trigger.dataset.details === 'ranking') {
      $('#compass-ranked-products').innerHTML = rankedCards.map(({ photo, name, value, metric }) => `
        <li>
          <img src="${photo}" alt="">
          <span class="compass-product-name">${name}</span>
          <strong>${metric === '券引导支付金额' ? '—' : value}</strong>
          <strong>—</strong>
        </li>`).join('');
    }
    if (sheet.open) sheet.close();
    publishBackground = [...publishPage.parentElement.children]
      .filter(node => node !== publishPage && !node.hidden && !node.inert);
    publishBackground.forEach(node => { node.inert = true; });
    publishPage.hidden = false;
    publishPage.scrollTop = 0;
    publishPage.querySelector('.publish-preview:not([hidden]) .publish-back').focus({ preventScroll: true });
  }
  publishTransition = animatePageSlide(publishPage, open);
  if (publishTransition) {
    await publishTransition.finished;
    publishTransition.cancel();
    publishTransition = null;
  }
  if (!open) {
    publishPage.hidden = true;
    publishBackground.forEach(node => { node.inert = false; });
    publishTrigger?.focus({ preventScroll: true });
  }
}

publishPage.querySelectorAll('button').forEach(button => {
  button.addEventListener('click', () => movePublishPage(false));
});

opportunityBack.addEventListener('click', () => moveOpportunityPage(false));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || sheet.open) return;
  if (!publishPage.hidden) movePublishPage(false);
  else if (!opportunityPage.hidden) moveOpportunityPage(false);
});

const insightCategories = ['热水器', '洗衣机', '冰箱', '空调', '燃气灶', '洗碗机', '油烟机', '电视', '电热水器', '三级类目J', '三级类目K'];
let insightCategory = '冰箱';
let recentInsightCategories = ['冰箱', '空调', '洗衣机'];
let categoryPickerTrigger;
let metricFilterTrigger;

const isOpportunityCategoryPicker = () => categoryPickerTrigger?.dataset.details === 'opportunity-category';
const pickerCategory = () => isOpportunityCategoryPicker() ? opportunityCategory || '冰箱' : insightCategory;

function renderInsightCategoryChoices(query = '') {
  const options = isOpportunityCategoryPicker() ? ['全部类目', ...insightCategories] : insightCategories;
  const selected = pickerCategory();
  const matches = options.filter(name => name.toLowerCase().includes(query.trim().toLowerCase()));
  $('#insight-category-options').innerHTML = matches.map(name => `
    <button type="button" data-insight-category-value="${name}" aria-pressed="${name === selected}">
      <span>${name}</span>${name === selected ? image('store-filter-check.svg') : ''}
    </button>`).join('') || '<p>未找到匹配的类目</p>';
}

function openInsightCategoryPicker(trigger) {
  categoryPickerTrigger = trigger;
  const recent = recentInsightCategories.length ? `
    <div class="category-recent">
      <div><strong>最近使用</strong><button data-details="clear-insight-recents" aria-label="清除最近使用">${image('insight-category-trash.svg?v=trash-can')}</button></div>
      <div class="category-recent-items">${recentInsightCategories.map(name => `<button type="button" data-insight-category-value="${name}">家电&gt;大家电&gt;${name}</button>`).join('')}</div>
    </div>` : '';
  show('选择类目', `
    <label class="category-search">${image('insight-category-search.svg')}<input type="search" id="insight-category-search" aria-label="搜索类目名称或关键词" placeholder="搜索类目名称/关键词"></label>
    ${recent}
    <div class="category-path"><span>家电</span>${image('insight-category-arrow.svg')}<span>大家电</span>${image('insight-category-arrow.svg')}<span>${pickerCategory()}</span></div>
    <div id="insight-category-options" class="category-options"></div>`, 'category');
  renderInsightCategoryChoices();
  $('#insight-category-search').addEventListener('input', event => renderInsightCategoryChoices(event.target.value));
}

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const { page, group, product, search, publish, metric, details, preview, trend: trendIndex } = button.dataset;
  if (page !== undefined && changeCarouselPage(group, Number(page))) {
    $('#' + group + '-pages').querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
  }
  if (details === 'store-filter' || details === 'period-filter' || details === 'opportunity-period' || details === 'ranking-period' || details === 'ranking-store') {
    metricFilterTrigger = button;
    const filter = details === 'ranking-store' || details === 'store-filter' ? 'store' : 'period';
    const select = document.getElementById(filter);
    const opportunity = details === 'opportunity-period';
    const ranking = details === 'ranking-period' || details === 'ranking-store';
    const current = ranking ? (filter === 'store' ? rankingStore : rankingPeriod) : opportunity ? opportunityPeriod : select.value;
    const options = [...select.options].filter(option => !opportunity || !option.dataset.shortLabel);
    show(filter === 'store' ? '售卖类型筛选' : '时间筛选', options.map(option => `
      <button type="button" class="sheet-row" data-filter-value="${option.value}" aria-pressed="${option.value === current}">
        <span>${option.textContent}</span>${option.value === current ? image('store-filter-check.svg') : ''}
      </button>`).join(''), ranking || opportunity ? details : filter);
  }
  if (button.hasAttribute('data-filter-value')) {
    const filter = sheet.dataset.metricFilter;
    const opportunity = filter === 'opportunity-period';
    const ranking = filter === 'ranking-period' || filter === 'ranking-store';
    const select = document.getElementById(ranking || opportunity ? filter.split('-')[1] : filter);
    const value = button.dataset.filterValue;
    const selected = [...select.options].find(option => option.value === value);
    if (ranking) {
      if (filter === 'ranking-store') rankingStore = value;
      else rankingPeriod = value;
      $(`#${filter}-trigger .filter-value`).textContent = selected.dataset.shortLabel ?? selected.textContent;
      renderRanking();
    } else if (opportunity) {
      opportunityPeriod = value;
      $('#opportunity-period-value').textContent = selected.dataset.shortLabel ?? selected.textContent;
      renderOpportunityResults();
    } else {
      select.value = value;
      select.dispatchEvent(new Event('change'));
    }
    sheet.close();
    metricFilterTrigger.focus({ preventScroll: true });
  }
  if (details === 'metrics' || details === 'ranking') movePublishPage(true, button);
  if (details === 'operation-tip') {
    const tip = button.closest('.operation-tip');
    show(tip.querySelector('h3').textContent, tip.querySelector('.operation-tip-cover').outerHTML);
  }
  if (details === 'opportunities') moveOpportunityPage(true, button);
  if (button.hasAttribute('data-opportunity-publish')) movePublishPage(true, button);
  if (button.hasAttribute('data-insight-filter')) renderInsightTopic(Number(button.dataset.insightFilter));
  if (details === 'insight-category' || details === 'opportunity-category') openInsightCategoryPicker(button);
  if (details === 'clear-insight-recents') {
    recentInsightCategories = [];
    button.closest('.category-recent').remove();
    $('#insight-category-search').focus({ preventScroll: true });
  }
  if (button.hasAttribute('data-insight-category-value')) {
    const nextCategory = button.dataset.insightCategoryValue;
    if (nextCategory !== '全部类目') {
      recentInsightCategories = [nextCategory, ...recentInsightCategories.filter(name => name !== nextCategory)].slice(0, 3);
    }
    if (isOpportunityCategoryPicker()) {
      opportunityCategory = nextCategory;
      $('#opportunity-category-value').textContent = nextCategory === '全部类目' ? nextCategory : `电器 / 大家电 / ${nextCategory}`;
      renderOpportunityResults();
    } else {
      insightCategory = nextCategory;
      $('#insight-category-value').textContent = insightCategory;
      $('#insight-category-plan-four').textContent = insightCategory;
    }
    sheet.close();
    categoryPickerTrigger.focus({ preventScroll: true });
  }
  if (details === 'insight-edit') movePublishPage(true, button);
  const insightTopic = button.dataset.insightTopic ??
    insightAccordionPages[insightPage][Number(button.dataset.insightAccordionTopic)];
  if (button.hasAttribute('data-insight-topic')) showInsightVoices(insightTopic);
  else if (insightTopic) show(insightTopic + ' · 用户原声', (insightFactors[insightTopic] ?? extraAccordionFactors[insightTopic]).quotes.map(quote => `<p class="sheet-row">“${quote}”</p>`).join(''));
  if (details === 'campaign-rules') show('豆包混资活动规则', '<p>商家出资 1%–5%，平台出资 1%–10%。活动具体规则以电脑端抖店活动页面为准。</p><button class="sheet-primary" data-details="campaign-enroll">查看电脑端报名指引</button>');
  if (details === 'campaign-enroll-options') show('去电脑端报名', `
    <div class="campaign-enroll-options">
      <div class="campaign-enroll-copy">
        <p>APP 报名功能建设中，可前往电脑报名。</p>
        <p>电脑登录抖店后，点击下方按钮即可收到消息，一键打开处理。</p>
      </div>
      <div class="campaign-enroll-buttons">
        <button type="button" data-details="campaign-enroll-send">发送报名入口至电脑</button>
        <button type="button" data-details="campaign-enroll-cancel">取消</button>
      </div>
      <p class="campaign-enroll-feedback" role="status" hidden></p>
    </div>`, 'campaign-enroll');
  if (details === 'campaign-enroll-cancel') sheet.close();
  if (details === 'campaign-enroll-send') {
    const feedback = $('.campaign-enroll-feedback');
    feedback.textContent = '预览版无法发送消息。请在电脑端抖店打开「豆包运营专区」报名。';
    feedback.hidden = false;
    feedback.scrollIntoView({ block: 'nearest' });
  }
  if (details === 'campaign-enroll') show('电脑端报名指引', '<ol><li>在电脑端打开抖店商家工作台。</li><li>进入「豆包运营专区」，找到豆包混资活动。</li><li>查看活动规则，选择符合要求的商品并报名。</li></ol>');
  if (product !== undefined) movePublishPage(true, button);
  if (search !== undefined) {
    const { name, volume, sales } = searches[search];
    show(name, `<p>${volume}次搜索 · 商品成交金额 ${sales}</p><button class="sheet-primary" data-publish="${search}">${searchPublishLabel()}</button>`);
  }
  if (publish !== undefined) movePublishPage(true, button);
  if (button.hasAttribute('data-metric-info')) {
    const index = Number(button.dataset.metricInfo);
    show('指标解读', `<div class="metric-description"><p>${metrics[index][0]}：</p><p>${metricDescriptions[index]}</p></div>`, 'metric-description');
  }
  if (metric !== undefined && button.closest('#metrics')) {
    trend.open = true;
    selectMetric(Number(metric));
  }
  else if (metric !== undefined) show(metrics[metric][0], `<p><strong>${metricText(Number(metric))}</strong></p><button class="sheet-primary" data-trend="${metric}">查看趋势</button>`);
  if (trendIndex !== undefined) {
    sheet.close();
    const index = Number(trendIndex);
    metricPage = pageForMetric(index);
    renderMetrics();
    trend.open = true;
    selectMetric(index);
    trend.scrollIntoView({ block: 'center' });
  }
  if (preview) show(preview, '<p>此入口用于展示抖店频道导航。</p>');
  if (button.hasAttribute('data-current')) scrollContent.scrollTo({ top: 0, behavior: 'smooth' });
});

function applyPreviewPlan(group, button) {
  const module = previewModules.find(item => item.dataset.previewModule === group.dataset.previewScope);
  module.dataset.variant = button.dataset.previewPlan;
  group.querySelectorAll('[data-preview-plan]').forEach(option => {
    option.setAttribute('aria-pressed', option === button);
  });
  return module;
}

const previewPlanKey = scope => 'doubao.app-demo.preview-plan.' + (scope === 'operation-tips' ? 'operation-tips.v2' : scope);
for (const group of document.querySelectorAll('[data-preview-scope]')) {
  try {
    const saved = localStorage.getItem(previewPlanKey(group.dataset.previewScope));
    const selected = [...group.querySelectorAll('[data-preview-plan]')].find(button => button.dataset.previewPlan === saved);
    if (selected) applyPreviewPlan(group, selected);
  } catch {
    // The preview can still switch plans if browser storage is unavailable.
  }
}

previewButtons.forEach(button => button.addEventListener('click', () => {
  const group = button.closest('[data-preview-scope]');
  const module = applyPreviewPlan(group, button);
  try {
    localStorage.setItem(previewPlanKey(group.dataset.previewScope), module.dataset.variant);
  } catch {
    // Keep the selection active for the current visit.
  }
  if (module.dataset.previewModule === 'search') {
    renderSearch();
    if (!opportunityPage.hidden) renderOpportunityResults();
  }
  if (module.dataset.previewModule === 'insights') {
    renderInsightCards();
    if (module.dataset.variant === 'two') centerInsightTopic();
  }
  drawTrend();
}));

const fullscreenToggle = $('.preview-fullscreen');
fullscreenToggle.addEventListener('click', () => {
  const immersive = document.body.classList.toggle('is-immersive');
  fullscreenToggle.textContent = immersive ? '退出全屏' : '全屏体验';
});

for (const id of ['#period', '#store']) {
  $(id).addEventListener('change', (event) => {
    const select = event.currentTarget;
    const label = select.parentElement.querySelector('.filter-value');
    const selected = select.selectedOptions[0];
    if (label) label.textContent = selected.dataset.shortLabel ?? selected.textContent;
    selectedPoint = null;
    renderMetrics();
    drawTrend();
  });
}
trend.addEventListener('toggle', () => {
  selectMetric(trend.open ? activeMetric ?? firstMetricOnPage(metricPage) : null);
});
canvas.addEventListener('pointerdown', event => {
  const rect = canvas.getBoundingClientRect();
  const last = cycle().samples.length - 1;
  selectedPoint = Math.min(last, Math.max(0, Math.round(last * (event.clientX - rect.left) / rect.width)));
  drawTrend();
});
canvas.addEventListener('keydown', event => {
  if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  const delta = event.key === 'ArrowLeft' ? -1 : 1;
  selectedPoint = selectedPoint === null ? 0 : Math.max(0, Math.min(cycle().samples.length - 1, selectedPoint + delta));
  drawTrend();
});
new ResizeObserver(drawTrend).observe(canvas);
function enableTrackDrag(track, gesture) {
  let drag;
  let suppressClick = false;
  track.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    if (event.pointerType !== 'mouse' || track.scrollWidth <= track.clientWidth) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, active: false };
  });
  window.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    const distance = drag.x - event.clientX;
    if (!drag.active) {
      if (Math.abs(distance) < Math.max(6, Math.abs(event.clientY - drag.y) * 1.25)) return;
      drag.active = true;
      drag.left = track.scrollLeft;
      suppressClick = true;
      track.classList.add('is-dragging');
      track.setPointerCapture(event.pointerId);
      gesture?.start();
    }
    if (gesture) gesture.move(drag.left + distance);
    else track.scrollLeft = drag.left + distance;
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    window.addEventListener(type, event => {
      if (drag?.id !== event.pointerId) return;
      const finished = drag;
      drag = undefined;
      if (!finished.active) return;
      track.classList.remove('is-dragging');
      gesture?.end(type === 'pointerup' ? finished.x - event.clientX : 0);
    });
  }
  track.addEventListener('dragstart', event => event.preventDefault());
  track.addEventListener('click', event => {
    if (!suppressClick || event.detail === 0) return;
    suppressClick = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);
}

enableTrackDrag($('#products'));
enableTrackDrag($('.operation-tips-track'));

renderMetrics();
renderRanking();
renderSearch();

renderPurchaseInsights();
renderInsightCards();
renderInsightTopic(0);

renderInsightAccordion();
