const globalNav = document.querySelector(".global-nav");
const updateNavState = () => globalNav?.classList.toggle("is-scrolled", window.scrollY > 0);
updateNavState();
window.addEventListener("scroll", updateNavState, { passive: true });

const trendSearchPager = document.querySelector(".trend-search__pager");
if (trendSearchPager) {
  const pagerButtons = [...trendSearchPager.querySelectorAll("button")];
  const currentPageLabel = trendSearchPager.querySelector(".trend-search__page-number b");
  const totalPages = Number(trendSearchPager.querySelector(".trend-search__page-number > span")?.textContent) || 1;
  const trendSearchRows = document.querySelector(".trend-search__rows");
  const firstRowTemplate = trendSearchRows?.querySelector(".trend-search__row");
  const searchPages = [
    [
      { image: "search-washer.png", name: "变频静音洗烘一体洗衣机", searches: "5万–7.5万", sales: "¥5万–¥7.5万", change: "7.1%", direction: "up" },
      { image: "search-fridge.png", name: "白色十字对开门冰箱", searches: "5万–7.5万", sales: "¥5万–¥7.5万", change: "7.1%", direction: "up" },
      { image: "search-waterheater.png", name: "恒温零冷水燃气热水器", searches: "5万–7.5万", sales: "¥5万–¥7.5万", change: "7.1%", direction: "up" },
      { image: "search-ac.png", name: "自清洁壁挂式空调", searches: "5万–7.5万", sales: "¥5万–¥7.5万", change: "7.1%", direction: "up" }
    ],
    [
      { image: "search-ac.png", name: "新一级能效变频空调", searches: "4万–6万", sales: "¥3万–¥5万", change: "6.2%", direction: "up" },
      { image: "search-washer.png", name: "滚筒洗烘一体洗衣机", searches: "2.5万–4万", sales: "¥2万–¥4万", change: "2.3%", direction: "up" },
      { image: "search-waterheater.png", name: "一级能效燃气热水器", searches: "1.5万–3万", sales: "¥1万–¥2.5万", change: "1.6%", direction: "up" },
      { image: "search-fridge.png", name: "风冷无霜十字门冰箱", searches: "3万–5万", sales: "¥3万–¥5万", change: "4.8%", direction: "up" }
    ],
    [
      { image: "search-waterheater.png", name: "家用零冷水热水器", searches: "1万–2.5万", sales: "¥1万–¥2万", change: "4.1%", direction: "up" },
      { image: "search-ac.png", name: "新风静音家用空调", searches: "2万–4万", sales: "¥1.5万–¥3万", change: "2.8%", direction: "up" },
      { image: "search-washer.png", name: "10公斤大容量洗衣机", searches: "3万–4.5万", sales: "¥2.5万–¥4万", change: "5.4%", direction: "up" },
      { image: "search-fridge.png", name: "大容量节能对开门冰箱", searches: "2万–3.5万", sales: "¥2万–¥3.5万", change: "3.9%", direction: "up" }
    ]
  ];
  let currentPage = Number(currentPageLabel?.textContent) || 1;
  const renderTrendSearchPage = () => {
    if (!trendSearchRows || !firstRowTemplate) return;
    const items = searchPages[currentPage - 1] || searchPages[0];
    trendSearchRows.replaceChildren(...items.map(item => {
      const row = firstRowTemplate.cloneNode(true);
      row.querySelector(".trend-search__thumb--back img").src = `./assets/${item.image}`;
      row.querySelector(".trend-search__thumb--front").src = `./assets/${item.image}`;
      row.querySelector(".trend-search__name b").textContent = item.name;
      row.querySelector(".trend-search__hot strong").textContent = item.searches;
      row.querySelector(".trend-search__sales strong").textContent = item.sales;
      const changeBadge = row.querySelector(".trend-search__rise");
      const changeIcon = document.createElement("img");
      changeIcon.src = "./assets/上涨.svg";
      changeIcon.alt = "";
      changeBadge.classList.remove("trend-search__rise--down");
      changeBadge.replaceChildren(changeIcon, document.createTextNode(item.change));
      return row;
    }));
  };
  const updateTrendSearchPager = () => {
    if (currentPageLabel) currentPageLabel.textContent = String(currentPage);
    pagerButtons[0].disabled = currentPage <= 1;
    pagerButtons[1].disabled = currentPage >= totalPages;
    renderTrendSearchPage();
  };
  pagerButtons[0]?.addEventListener("click", () => {
    currentPage = Math.max(1, currentPage - 1);
    updateTrendSearchPager();
  });
  pagerButtons[1]?.addEventListener("click", () => {
    currentPage = Math.min(totalPages, currentPage + 1);
    updateTrendSearchPager();
  });
  updateTrendSearchPager();
}

const hero = document.querySelector(".hero");
const heroCollapse = document.querySelector(".hero-collapse");
heroCollapse?.addEventListener("click", () => {
  const collapsed = hero.classList.toggle("is-collapsed");
  heroCollapse.querySelector("span").textContent = collapsed ? "展开介绍" : "收起介绍";
  heroCollapse.setAttribute("aria-expanded", String(!collapsed));
});

const scenarioSwitcher = document.querySelector(".scenario-switcher");
scenarioSwitcher?.addEventListener("click", event => {
  const button = event.target.closest("[data-scenario-group]");
  if (!button) return;
  const { scenarioGroup } = button.dataset;
  scenarioSwitcher.querySelectorAll(`[data-scenario-group="${scenarioGroup}"]`).forEach(option => {
    const selected = option === button;
    option.classList.toggle("is-active", selected);
    option.setAttribute("aria-pressed", String(selected));
  });
  if (scenarioGroup === "mixed") {
    document.querySelectorAll("[data-mixed-coupon-state]").forEach(state => {
      state.hidden = state.dataset.mixedCouponState !== button.dataset.scenarioValue;
    });
  }
  if (scenarioGroup === "product") {
    const intentCategorySelect = document.querySelector(".category-select--intent");
    const categoryTrigger = intentCategorySelect?.querySelector(".category-select__trigger");
    const categoryPanel = intentCategorySelect?.querySelector(".category-select__panel");
    const productStatus = intentCategorySelect?.querySelector(".category-select__product-status");
    const intentPanel = document.querySelector(".intent.panel");
    const intentProducts = intentPanel?.querySelector(".intent-products");
    const hasProduct = button.dataset.scenarioValue === "available";
    const hasPendingProducts = Boolean(intentProducts?.querySelector(".intent-product-card"));
    const showProductCards = hasProduct && hasPendingProducts;
    const hasCompletedProducts = hasProduct && intentCategorySelect?.classList.contains("is-product-complete");
    intentCategorySelect?.classList.toggle("is-product-available", showProductCards);
    intentPanel?.classList.toggle("is-product-available", showProductCards);
    intentPanel?.classList.toggle("is-product-complete", hasProduct && !hasPendingProducts);
    // Keep the completed-products history across the no-product preview state.
    // Returning to 有商品 can then show the completion entry without restoring cards.
    if (categoryTrigger) categoryTrigger.hidden = showProductCards;
    if (productStatus) productStatus.hidden = !(showProductCards || hasCompletedProducts);
    if (intentProducts) intentProducts.hidden = !showProductCards;
    if (hasProduct) {
      intentCategorySelect?.classList.remove("is-open");
      categoryTrigger?.setAttribute("aria-expanded", "false");
      if (categoryPanel) categoryPanel.hidden = true;
    }
  }
});

let lastCompletedProductCard = null;
const productInterestData = {
  television: [
    { factor: "显示技术", type: "决策信息", voices: ["平时主要看高清电影和打游戏，选 OLED 还是迷你 LED 电视？", "家用电视选 LED、QLED 还是迷你 LED，哪个屏幕更好？", "预算五千左右，Mini LED 和 OLED 画质差别明显吗？", "客厅白天采光比较强，哪种电视屏幕看起来更清楚？", "OLED 电视看久了会不会烧屏，家用需要担心吗？", "追剧和玩主机游戏都多，选哪种显示技术更合适？", "液晶电视和 OLED 电视平时看电影的效果差多少？"] },
    { factor: "色域/色准", type: "决策信息", voices: ["电视的色域值是越高越好吗，普通人看得出差别吗？", "想要颜色还原自然的电视，色域和色准先看哪个？", "家里经常看电影，广色域电视的肤色会不会太艳？", "电视写着高色域，怎么判断是不是实际效果好？", "电视色准专业级是什么意思，看片时有什么区别？", "预算有限，色域高和亮度高哪个对画质提升更明显？", "给孩子看动画片，颜色鲜艳和颜色准确哪个更重要？"] },
    { factor: "屏幕尺寸", type: "决策信息", voices: ["20 平米客厅、观看距离 3 米，选多大尺寸的电视合适？", "观看距离 2 米 5，选 65 寸还是 75 寸电视？", "客厅开间不到 3 米，装 85 寸电视会不会太大？", "沙发离电视墙 3 米 5，买 75 寸还是 85 寸更舒服？", "卧室观看距离只有 2 米，买多大尺寸比较合适？", "电视尺寸越大越好吗，家里怎么量观看距离？", "电视挂墙后边框尺寸要不要算进电视柜预留空间？"] },
    { factor: "刷新率", type: "决策信息", voices: ["电视选多少赫兹的高刷比较好，平时看剧有区别吗？", "电视 144Hz 和 288Hz 刷新率实际看起来差别大吗？", "主要玩 PS5，120Hz 电视够用吗？", "普通有线电视节目能用上高刷新率吗？", "买电视写着原生 144Hz，怎么看是不是原生高刷？", "看球赛比较多，刷新率高能减少拖影吗？", "高刷电视和普通 60Hz 电视价差一千，值得买吗？"] },
    { factor: "分辨率/清晰度", type: "决策信息", voices: ["电视买 4K 还是 8K，日常片源能看出区别吗？", "75 寸电视看 4K 片源会比普通高清清楚很多吗？", "现在买电视是不是 4K 就够用了？", "老电影和网络视频放在 4K 电视上会不会显得模糊？", "电视的画质芯片能把低分辨率视频变清晰吗？", "同样是 4K 电视，清晰度还要看哪些参数？"] },
    { factor: "峰值亮度/HDR", type: "参考信息", voices: ["电视机峰值亮度多少尼特看 HDR 电影比较合适？", "峰值亮度 1000 尼特以上的电视有哪些推荐？", "客厅白天光线很亮，电视亮度多少才看得清？", "电视支持 HDR10 和杜比视界，平时看视频差别明显吗？", "峰值亮度越高越好吗，会不会晚上看着刺眼？", "想看 HDR 电影，亮度和控光分区哪个更影响效果？"] },
    { factor: "音响效果", type: "参考信息", voices: ["电视自带音响够不够用，客厅还需要配回音壁吗？", "平时主要看电影，电视的扬声器功率要看多少？", "电视支持杜比全景声，不外接音响也有效果吗？", "客厅比较大，电视声音听起来单薄有什么解决办法？", "同价位买音质好一点的电视还是单独配音箱？", "电视放在柜子上和挂墙上，声音效果会有区别吗？"] },
    { factor: "运行内存/存储", type: "参考信息", voices: ["电视运行内存 4GB 和 8GB 平时使用差别大吗？", "电视存储空间小会影响装软件和看视频吗？", "家里老人用电视，内存多一点会不会操作更流畅？", "电视看几年容易卡，买的时候内存和处理器怎么选？", "电视系统自带应用太多，存储空间不够能扩展吗？", "同样尺寸的电视，运行内存大是不是更耐用？"] },
    { factor: "游戏功能/接口", type: "参考信息", voices: ["接 PS5 玩游戏，电视需要有几个 HDMI 2.1 接口？", "电视支持 VRR 和 ALLM 是什么意思，玩游戏有用吗？", "想接游戏主机和音响，接口不够可以怎么解决？", "游戏电视的输入延迟多少毫秒以内比较合适？", "电视有 120Hz，接口也必须是 HDMI 2.1 才能跑满吗？", "电脑接电视玩游戏，选什么参数不容易有拖影？"] },
    { factor: "护眼/观看舒适度", type: "参考信息", voices: ["电视的护眼功能实际有用吗，应该重点看什么？", "孩子每天看动画片，选哪种屏幕看久一点不累眼？", "晚上关灯看电视，低蓝光和无频闪哪个更重要？", "电视的环境光感应功能能自动调亮度吗？", "家里老人看电视时间长，屏幕怎么选看着更舒服？", "电视离沙发比较近，开多大亮度不容易刺眼？"] },
    { factor: "预算/性价比", type: "参考信息", voices: ["预算三千以内买 75 寸电视，有哪些性价比高的型号？", "同品牌 65 寸和 75 寸只差几百块，应该选大的么？", "买电视最值得加钱升级的是屏幕、刷新率还是内存？", "五千左右买电视，哪些配置是必须的，哪些可以不选？", "电商活动时电视便宜很多，怎么看是不是老款清库存？", "家用电视预算有限，先保证尺寸还是画质更好？"] },
    { factor: "品牌/售后", type: "参考信息", voices: ["国产电视哪个牌子的画质和售后比较靠谱？", "海尔、海信和 TCL 的电视家用怎么选？", "电视买回家安装挂架要另外收费吗？", "大尺寸电视送货和安装是不是分开预约？", "电视整机和屏幕分别保修几年？", "买电视选本地售后网点多的品牌会更省心吗？"] }
  ],
  waterHeater: [
    { factor: "容量", type: "决策信息", voices: ["两三个人用选 50 升还是 60 升的电热水器？", "一家三口买电热水器选多少升比较合适？", "一个人住买 40 升够不够每天洗澡用？", "家里四口人连续洗澡，选 60 升还是 80 升？", "冬天水温低，电热水器是不是要买大一档容量？", "浴缸泡澡的话，家用电热水器选多少升合适？", "热水器标的容量实际能放出多少热水？"] },
    { factor: "能效", type: "决策信息", voices: ["电热水器买一级能效还是二级能效更划算？", "一级能效电热水器一年大概能省多少电？", "电热水器一级节能和普通款有什么区别？", "家里每天都用热水，选一级能效有必要吗？", "同样 60 升的热水器，不同能效等级电费差多少？", "热水器一直开着保温更省电还是用时再开更省？", "能效标识上的耗电量是按什么使用情况算的？"] },
    { factor: "功率/电路要求", type: "决策信息", voices: ["家里用电热水器选多大功率比较合适？", "老房子电路一般，装 3000W 电热水器安全吗？", "电热水器功率越大加热就一定越快吗？", "卫生间插座要配多大的空开和电线？", "家里只有 16A 插座，能不能装 5500W 的热水器？", "选热水器时要不要先确认家里的电表和线路负荷？", "大功率热水器洗澡时会不会很费电？"] },
    { factor: "外观形状", type: "参考信息", voices: ["电热水器选扁桶的好还是圆桶的好？", "卫生间吊顶比较低，扁桶热水器会不会更省空间？", "圆桶和扁桶电热水器哪个占地方更小？", "扁桶热水器的热水量会不会比圆桶少？", "电热水器横着装和竖着装有什么区别？", "卫生间比较窄，哪种外形更方便安装和检修？"] },
    { factor: "加热速度", type: "参考信息", voices: ["电热水器 60 升加热到能洗澡一般要多久？", "晚上下班回家想马上洗澡，选多大功率加热快？", "速热功能能缩短多少加热时间，值得选吗？", "电热水器半胆加热和整胆加热哪个更快？", "冬天进水温度低，热水器加热是不是要等很久？", "家里多人接着洗澡，热水器加热速度够不够？"] },
    { factor: "内胆材质/耐用性", type: "参考信息", voices: ["电热水器内胆选什么材质比较耐用？", "搪瓷内胆和不锈钢内胆哪个更不容易坏？", "热水器内胆需要定期更换吗，怎么判断该换了？", "买电热水器怎么看内胆质量和防腐性能？", "内胆质保十年是不是代表整机也保十年？", "水质比较硬的地方，选哪种内胆更耐用？"] },
    { factor: "安全保护", type: "参考信息", voices: ["电热水器洗澡时需要断电吗，防电墙靠谱吗？", "家里有老人小孩，热水器要重点看哪些安全功能？", "电热水器的漏电保护和防干烧功能都有必要吗？", "热水器长期通电使用会不会有安全隐患？", "卫生间潮湿，安装电热水器要注意哪些安全问题？", "选热水器时防电墙和漏电保护器有什么区别？"] },
    { factor: "安装尺寸/空间", type: "参考信息", voices: ["卫生间比较小，选电热水器前要量哪些尺寸？", "热水器装在吊顶下面，顶部需要留多少检修空间？", "电热水器能装在淋浴区上方吗？", "墙体是空心砖，装 80 升热水器需要加固吗？", "买热水器前需要确认进出水口和插座的位置吗？", "老房子卫生间空间有限，热水器怎么选尺寸？"] },
    { factor: "恒温/水温稳定", type: "参考信息", voices: ["电热水器洗澡时水温忽冷忽热是什么原因？", "热水器的恒温功能能保持出水温度稳定吗？", "家里水压不稳定，洗澡水温会不会跟着变化？", "冬天洗澡想水温稳定，热水器要看哪些功能？", "热水器温度设到多少度洗澡舒服又省电？", "花洒同时用水时热水器还能保持恒温吗？"] },
    { factor: "热水量/多点用水", type: "参考信息", voices: ["厨房和卫生间都要用热水，一个电热水器够不够？", "家里两个卫生间能不能共用一台电热水器？", "洗澡和厨房同时用水，水量会不会不够？", "多点供水的电热水器安装管路有什么要求？", "家里人接连洗澡，怎么选不容易中途没热水？", "一个热水器带两个浴室，容量要选多大？"] },
    { factor: "品牌", type: "参考信息", voices: ["家用电热水器哪个牌子质量和售后比较好？", "预算两千左右买电热水器，海尔和美的怎么选？", "电热水器选专业做热水器的品牌会更可靠吗？", "哪个品牌的电热水器内胆和加热管比较耐用？", "县城买电热水器，哪个牌子上门服务方便？", "想买一台省心耐用的 60 升电热水器，有推荐吗？"] },
    { factor: "售后/保修", type: "参考信息", voices: ["电热水器整机和内胆分别保修几年？", "热水器安装材料和上门服务需要额外收费吗？", "电热水器漏水或不加热，售后一般多久能上门？", "买热水器送安装吗，拆旧机需要另外付钱吗？", "偏远地区买电热水器也能提供上门安装和维修吗？", "热水器过了保修期，换加热管大概要多少钱？"] }
  ]
};
const intentProductViewport = document.querySelector(".intent-products__viewport");
const intentProductTrack = intentProductViewport?.querySelector(".intent-products__track");
if (intentProductViewport && intentProductTrack) {
  const productCards = [...intentProductTrack.querySelectorAll(".intent-product-card")];
  const selectionIndicator = document.querySelector(".intent-products__selection-indicator");
  const interestHeading = document.querySelector(".intent-product-interest__head h3");
  const interestGrid = document.querySelector(".intent-product-interest__grid");
  const defaultInterestCards = interestGrid ? [...interestGrid.children].map(card => card.cloneNode(true)) : [];
  const productCategories = ["冰箱", "电视", "电热水器"];
  let activeProductIndex = 0;
  productCards.forEach((card, index) => {
    card.dataset.productCategory = productCategories[index] || productCategories[0];
  });
  const updateProductCardLayout = () => {
    intentProductViewport.classList.toggle("has-two-cards", productCards.length === 2);
    intentProductViewport.classList.toggle("has-one-card", productCards.length === 1);
  };
  const renderInterestCards = (selectedIndex, page = 1) => {
    if (!interestGrid) return;
    const selectedCards = selectedIndex === 1
      ? productInterestData.television
      : selectedIndex === 2
        ? productInterestData.waterHeater
        : null;
    if (!selectedCards) {
      if (interestGrid) interestGrid.dataset.pageCount = "3";
      interestGrid.replaceChildren(...defaultInterestCards.map(card => card.cloneNode(true)));
      return;
    }
    interestGrid.dataset.pageCount = String(Math.ceil(selectedCards.length / 4));
    const visibleCards = selectedCards.slice((page - 1) * 4, page * 4);
    const cards = visibleCards.map((item, index) => {
      const factorIndex = (page - 1) * 4 + index;
      const article = document.createElement("article");
      article.className = "intent-product-interest__card";
      article.style.height = "96px";
      const head = document.createElement("button");
      head.className = "intent-product-interest__card-head";
      head.type = "button";
      head.setAttribute("aria-label", `查看${item.factor}原声`);
      const factor = document.createElement("span");
      factor.textContent = item.factor;
      const type = document.createElement("small");
      type.textContent = factorIndex < 3 ? "决策信息" : factorIndex < 6 ? "参考信息" : "加分信息";
      const arrowIcon = document.createElement("img");
      arrowIcon.src = "./assets/级联右icon.svg";
      arrowIcon.alt = "";
      head.append(factor, type, arrowIcon);
      article.append(head, ...item.voices.slice(0, 2).map(voice => {
        const paragraph = document.createElement("p");
        paragraph.textContent = `“${voice}”`;
        return paragraph;
      }));
      return article;
    });
    interestGrid.replaceChildren(...cards);
  };
  window.addEventListener("intent-product-interest-page", event => {
    if ((activeProductIndex === 1 || activeProductIndex === 2) && event.detail?.selectedIndex === activeProductIndex) {
      renderInterestCards(activeProductIndex, event.detail.page || 1);
    }
  });
  const selectProductCard = card => {
    const cardIndex = productCards.indexOf(card);
    const selectedIndex = Math.max(0, productCategories.indexOf(card.dataset.productCategory));
    activeProductIndex = selectedIndex;
    if (interestHeading && productCategories[selectedIndex]) {
      interestHeading.textContent = `豆包用户买${productCategories[selectedIndex]}前更关注：`;
    }
    renderInterestCards(selectedIndex);
    window.dispatchEvent(new CustomEvent("intent-product-selected", { detail: { selectedIndex } }));
    productCards.forEach(item => {
      const selected = item === card;
      item.classList.toggle("intent-product-card--featured", selected);
      item.classList.toggle("is-selected", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    requestAnimationFrame(() => {
      const viewportWidth = intentProductViewport.clientWidth;
      const maxOffset = Math.max(0, intentProductTrack.scrollWidth - viewportWidth);
      const cardStart = card.offsetLeft;
      let offset = cardStart + card.offsetWidth / 2 - viewportWidth / 2;
      if (cardIndex === 0) offset = 0;
      if (cardIndex === productCards.length - 1) offset = maxOffset;
      offset = Math.min(maxOffset, Math.max(0, offset));
      intentProductViewport.classList.toggle("has-left-overflow", offset > 0);
      intentProductViewport.classList.toggle("has-right-overflow", offset < maxOffset);
      intentProductTrack.style.transform = `translateX(${-offset}px)`;
      if (selectionIndicator) selectionIndicator.style.left = `${cardStart + card.offsetWidth / 2 - offset}px`;
    });
  };
  productCards.forEach(card => {
    card.tabIndex = 0;
    card.setAttribute("aria-pressed", String(card.classList.contains("intent-product-card--featured")));
  });
  updateProductCardLayout();
  selectProductCard(productCards.find(card => card.classList.contains("intent-product-card--featured")) || productCards[0]);
  intentProductTrack.addEventListener("click", event => {
    const card = event.target.closest(".intent-product-card");
    if (!card || !intentProductTrack.contains(card)) return;
    selectProductCard(card);
    if (event.target.closest(".intent-product-card__action")) {
      window.dispatchEvent(new CustomEvent("intent-open-product-modal", { detail: { card } }));
    }
  });
  window.addEventListener("intent-product-completed", event => {
    const completedCard = event.detail?.card;
    const completedIndex = productCards.indexOf(completedCard);
    if (completedIndex < 0) return;
    lastCompletedProductCard = completedCard;
    completedCard.remove();
    productCards.splice(completedIndex, 1);
    const remainingCount = productCards.length;
    const pendingCount = intentProductViewport.closest(".intent-products")?.querySelector(".intent-products__summary strong");
    if (pendingCount) pendingCount.textContent = String(remainingCount);
    updateProductCardLayout();
    if (remainingCount) {
      selectProductCard(productCards[Math.min(completedIndex, remainingCount - 1)]);
    } else {
      const intentPanel = intentProductViewport.closest(".intent.panel");
      const intentProducts = intentProductViewport.closest(".intent-products");
      const intentCategorySelect = document.querySelector(".category-select--intent");
      const categoryTrigger = intentCategorySelect?.querySelector(".category-select__trigger");
      const productStatus = intentCategorySelect?.querySelector(".category-select__product-status");
      intentPanel?.classList.remove("is-product-available");
      intentPanel?.classList.add("is-product-complete");
      intentCategorySelect?.classList.remove("is-product-available");
      intentCategorySelect?.classList.add("is-product-complete");
      if (categoryTrigger) categoryTrigger.hidden = remainingCount > 0;
      if (productStatus) productStatus.hidden = false;
      if (intentProducts) intentProducts.hidden = true;
    }
  });
  interestGrid?.addEventListener("click", event => {
    const trigger = event.target.closest(".intent-product-interest__card-head");
    if (!trigger) return;
    const article = trigger.closest(".intent-product-interest__card");
    const factor = article?.querySelector(".intent-product-interest__card-head span")?.textContent?.trim();
    if (!factor) return;
    window.dispatchEvent(new CustomEvent("intent-open-interest-modal", {
      detail: { category: productCategories[activeProductIndex], factor, article, source: "factor" }
    }));
  });
  intentProductTrack.addEventListener("keydown", event => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const card = event.target.closest(".intent-product-card");
    if (!card || !intentProductTrack.contains(card) || event.target !== card) return;
    event.preventDefault();
    selectProductCard(card);
  });
}

const intentTabs = document.querySelector(".intent-question__tabs");
if (intentTabs) {
  const moreTrigger = intentTabs.querySelector(".intent-question__tab--more");
  const moreMenu = document.querySelector(".intent-question__more-menu");
  let intentOptions = [...intentTabs.querySelectorAll(".intent-question__tab:not(.intent-question__tab--more)")];
  const examplesHeading = document.querySelector(".intent-examples__head h3");
  const examplesFactor = examplesHeading?.querySelector(".intent-examples__factor");
  const examplesInfoMain = examplesHeading?.querySelector(".intent-examples__info-main");
  const examplesList = document.querySelector(".intent-examples__list");
  const examplesAction = document.querySelector(".intent-examples__head a");
  const categoryLabel = document.querySelector(".category-select--intent .category-select__trigger span");
  const categoryHeading = document.querySelector(".intent-question__heading span");
  const fridgeExamples = {
    "开门方式": [
      "想买台高度 175 厘米以内的冰箱，开门方式要左开门",
      "我想买台侧开门的保鲜冰箱，有哪些合适的款式",
      "我想买台 600升左右的零嵌式冰箱，开门方式选十字对开门的，有没有合适的推荐",
      "家用冰箱选双开门还是抽屉式开门更合适",
      "家用冰箱选双开门还是抽屉式开门更合适",
      "我想买台 600升左右的零嵌式冰箱，开门方式选十字对开门的，有没有合适的推荐",
      "家里厨房门比较窄，买侧开门冰箱搬运和开门方便吗？",
      "冰箱靠墙摆放，选什么开门方式拿取食材更顺手？"
    ],
    "品牌": [
      "想买台冰箱，哪个牌子的压缩机耐用、噪音小？",
      "预算五千以内，海尔、美的和容声的冰箱怎么选？",
      "家里用，想要保鲜好又省电的冰箱，哪个品牌口碑好？",
      "有没有售后靠谱、维修方便的冰箱品牌推荐？",
      "同样是十字对开门，海尔和美的哪款性价比更高？",
      "租房用想买台耐用实惠的冰箱，有推荐的牌子吗？",
      "想买国产冰箱，哪个品牌的保鲜和做工比较稳定？",
      "家里有小孩，哪个冰箱品牌的售后和质量更让人放心？"
    ],
    "尺寸": [
      "冰箱位宽 90 厘米，预留空间后选多宽的冰箱合适？",
      "想买一台 600 升左右的冰箱，机身尺寸大概多大？",
      "家里厨房门比较窄，冰箱能不能顺利搬进去？",
      "橱柜深度 60 厘米，选哪种尺寸的冰箱不容易凸出来？",
      "冰箱两侧和顶部要留多少散热空间？",
      "小户型想买大容量冰箱，有没有占地小一点的尺寸？",
      "冰箱位高度只有 180 厘米，选多高的机型合适？",
      "量冰箱尺寸时要不要把门、把手也算进去？"
    ],
    "容量": [
      "三口之家买多大容量的冰箱比较够用？",
      "家里经常囤菜，500 升和 600 升的冰箱差别大吗？",
      "两个人住，买 300 升左右的冰箱够不够？",
      "家里五口人，冰箱选多大容量不容易放满？",
      "想要冷冻空间大一些，选多大容量、什么分区合适？",
      "冰箱标的总容量和实际能装的东西一样多吗？",
      "平时一周采购一次，三口之家选 400 升够用吗？",
      "冷藏和冷冻空间比例怎么选，囤肉比较多选多大合适？"
    ],
    "能效等级": [
      "冰箱一级能效比二级能效一年能省多少电？",
      "每天都开着的冰箱，买一级能效有必要吗？",
      "同容量冰箱里，能效等级不同电费差多少？",
      "预算有限，能效等级和保鲜功能哪个更值得优先选？",
      "一级能效冰箱价格贵一些，长期用划算吗？",
      "怎么从参数上看冰箱耗电量高不高？",
      "能效标识上的综合耗电量，按每天用电量怎么看？",
      "家里夏天开门频繁，一级能效还能省下多少电？"
    ],
    "是否变频": [
      "冰箱买变频还是定频，日常使用差别明显吗？",
      "变频冰箱是不是更安静？晚上放客厅会不会吵？",
      "预算差几百元，变频款值得买吗？",
      "变频冰箱的温度控制和保鲜效果会更好吗？",
      "家里开关门比较频繁，选变频冰箱合适吗？",
      "变频冰箱后期维修是不是更贵？",
      "变频冰箱刚启动时声音大吗，夜里会不会影响睡觉？",
      "变频和定频冰箱的温度波动差距明显吗？"
    ],
    "安装方式": [
      "冰箱送货上门后会帮忙安装和调平吗？",
      "嵌入式冰箱安装前要预留哪些尺寸？",
      "冰箱安装需要单独收费吗，拆旧机能一起处理吗？",
      "家里楼道比较窄，大冰箱能送上楼吗？",
      "冰箱靠墙摆放，安装时要留多少距离？",
      "冰箱可以预约送货安装时间吗？",
      "嵌入式冰箱装好后门板需要另外购买和安装吗？",
      "安装冰箱前要不要先确认插座和地面排水位置？"
    ],
    "制冷循环系统": [
      "冰箱单循环和多循环有什么区别，串味会少一些吗？",
      "想让冷藏和冷冻互不串味，选哪种循环系统？",
      "多循环冰箱制冷会更均匀吗？",
      "风冷冰箱的循环系统要怎么看？",
      "不同制冷循环系统会影响耗电和噪音吗？",
      "预算四千左右，有必要选独立多循环的冰箱吗？",
      "独立循环能减少冷藏室和冷冻室之间的串味吗？",
      "双循环和三循环日常使用起来差异大不大？"
    ],
    "产地": [
      "冰箱国产和进口的主要差别在哪里？",
      "同一个品牌不同产地的冰箱，质量和配置一样吗？",
      "买冰箱怎么看生产地和整机产地？",
      "进口冰箱售后维修会不会不方便？",
      "国产冰箱有哪些做工和用料比较好的型号？",
      "进口冰箱价格高一些，实际使用体验差别大吗？",
      "国内生产的进口品牌冰箱，和原产地版本配置一样吗？",
      "买冰箱时产地会影响质保和配件供应吗？"
    ],
    "售后服务": [
      "冰箱整机和压缩机分别保修几年？",
      "冰箱上门维修一般多久能响应？",
      "买冰箱后发现制冷有问题，退换和保修怎么处理？",
      "偏远地区买冰箱也能上门安装和维修吗？",
      "冰箱过了保修期，常见维修大概要多少钱？",
      "哪个冰箱品牌售后网点多，维修比较方便？",
      "冰箱压缩机保修期内坏了，上门检修要收费吗？",
      "搬家后冰箱需要重新安装，品牌售后能提供服务吗？"
    ]
  };
  const fridgeFactorNames = ["开门方式", "品牌", "尺寸", "容量", "能效等级", "是否变频", "安装方式", "制冷循环系统", "产地"];
  const productDialog = document.querySelector(".intent-dialog--product");
  const utteranceDialog = document.querySelector(".intent-interest-drawer");
  const categoryDrawer = document.querySelector(".intent-category-drawer");
  const successToast = document.querySelector(".app-toast");
  let activeProductDialogCard = null;
  let successToastTimer;
  let successToastHideTimer;
  const showSuccessToast = () => {
    if (!successToast) return;
    window.clearTimeout(successToastTimer);
    window.clearTimeout(successToastHideTimer);
    successToast.hidden = false;
    successToast.classList.remove("is-leaving");
    successToast.classList.remove("is-visible");
    requestAnimationFrame(() => successToast.classList.add("is-visible"));
    successToastTimer = window.setTimeout(() => {
      successToast.classList.remove("is-visible");
      successToast.classList.add("is-leaving");
      successToastHideTimer = window.setTimeout(() => {
        successToast.hidden = true;
        successToast.classList.remove("is-leaving");
      }, 350);
    }, 3000);
  };
  const closeDialog = dialog => dialog?.close();
  document.querySelectorAll(".intent-dialog").forEach(dialog => {
    dialog.querySelectorAll(".intent-dialog__close, .intent-dialog__button--cancel").forEach(button => {
      button.addEventListener("click", () => closeDialog(dialog));
    });
    dialog.addEventListener("click", event => {
      if (event.target === dialog) closeDialog(dialog);
    });
  });
  window.addEventListener("intent-open-product-modal", event => {
    const card = event.detail?.card;
    if (!card || !productDialog) return;
    activeProductDialogCard = card;
    const image = card.querySelector(".intent-product-card__image");
    const name = card.querySelector(".intent-product-card__name");
    const imageTarget = productDialog.querySelector(".intent-dialog__product-image");
    const nameTarget = productDialog.querySelector(".intent-dialog__product-name");
    imageTarget.src = image?.getAttribute("src") || "";
    imageTarget.alt = image?.alt || "商品图";
    nameTarget.textContent = name?.textContent?.trim() || "";
    const labels = (card.querySelector(".intent-product-card__attributes")?.textContent || "")
      .split(/[、,，]/).map(value => value.trim()).filter(Boolean);
    const suggestedValues = {
      "开合方式": "对开门",
      "尺寸": "910mm",
      "容量": "500L",
      "售后方式": "送货上门",
      "安装方式": "免费安装",
      "屏幕类型": "Mini LED",
      "色域": "130% BT.709",
      "色准": "专业级色准",
      "刷新率": "144Hz",
      "能效": "一级能效",
      "效能": "一级能效",
      "功率": "3000W",
      "外观形状": "圆筒形"
    };
    const productName = nameTarget.textContent;
    if (productName.includes("洗衣机")) Object.assign(suggestedValues, {
      "开合方式": "前开式",
      "尺寸": "595mm",
      "容量": "10kg",
      "售后方式": "整机保修3年",
      "安装方式": "免费上门安装"
    });
    if (productName.includes("电视")) Object.assign(suggestedValues, {
      "屏幕类型": "Mini LED",
      "色域": "130% BT.709",
      "色准": "专业级色准",
      "刷新率": "144Hz"
    });
    if (productName.includes("热水器")) Object.assign(suggestedValues, {
      "容量": "80L",
      "效能": "一级能效",
      "能效": "一级能效",
      "功率": "3000W"
    });
    const fields = productDialog.querySelector(".intent-dialog__fields");
    fields.replaceChildren(...labels.map(label => {
      const row = document.createElement("label");
      row.className = "intent-dialog__field";
      const caption = document.createElement("span");
      caption.textContent = label;
      const select = document.createElement("span");
      select.className = "intent-dialog__select";
      const value = document.createElement("span");
      value.textContent = suggestedValues[label] || "推荐配置";
      const arrow = document.createElement("img");
      arrow.src = "./assets/下拉icon.svg";
      arrow.alt = "";
      select.append(value, arrow);
      row.append(caption, select);
      return row;
    }));
    const confirmButton = productDialog.querySelector(".intent-dialog__button--confirm");
    confirmButton.disabled = false;
    productDialog.showModal();
  });
  productDialog?.querySelector(".intent-dialog__button--confirm")?.addEventListener("click", () => {
    productDialog.close();
    if (activeProductDialogCard) window.dispatchEvent(new CustomEvent("intent-product-completed", { detail: { card: activeProductDialogCard } }));
    activeProductDialogCard = null;
    showSuccessToast();
  });
  let factorNavResizeObserver = null;
  window.addEventListener("intent-open-interest-modal", event => {
    const { category, factor, article, source } = event.detail || {};
    if (!category || !factor || !utteranceDialog) return;
    const drawerProductImage = utteranceDialog.querySelector(".intent-interest-drawer__product-image");
    const categoryLeaf = category.split("/").pop().trim();
    const productKey = categoryLeaf === "电视" ? "television" : ["热水器", "电热水器"].includes(categoryLeaf) ? "waterHeater" : null;
    const drawerProductImages = {
      冰箱: "./assets/冰箱@3x.png",
      电视: "./assets/电视.webp",
      热水器: "./assets/电热水器.webp",
      电热水器: "./assets/电热水器.webp"
    };
    if (drawerProductImage) {
      drawerProductImage.src = drawerProductImages[categoryLeaf] || drawerProductImages.冰箱;
      drawerProductImage.alt = `${categoryLeaf}商品图`;
    }
    const categoryRow = utteranceDialog.querySelector(".intent-interest-drawer__category");
    if (categoryRow) categoryRow.hidden = source !== "category-more";
    if (source === "category-more") {
      const sharedCategorySelect = document.querySelector(".category-select--intent");
      const categoryMount = utteranceDialog.querySelector(".intent-interest-drawer__category-mount");
      if (sharedCategorySelect && categoryMount && !categoryMount.contains(sharedCategorySelect)) {
        const placeholder = document.createElement("span");
        placeholder.className = "intent-interest-drawer__category-placeholder";
        sharedCategorySelect.before(placeholder);
        categoryMount.append(sharedCategorySelect);
      }
      sharedCategorySelect?.querySelector(".category-select__trigger")?.removeAttribute("hidden");
      const productStatus = sharedCategorySelect?.querySelector(".category-select__product-status");
      if (productStatus) productStatus.hidden = true;
    }
    const lead = utteranceDialog.querySelector(".intent-interest-drawer__lead strong");
    if (lead) lead.textContent = `用户购买「${category}」前问询最多的依次是：`;
    const voiceHeading = utteranceDialog.querySelector(".intent-interest-drawer__voices h3 strong");
    if (voiceHeading) voiceHeading.textContent = `「${factor}」`;
    const voiceHeadingType = utteranceDialog.querySelector(".intent-interest-drawer__voices-type-main");
    const container = utteranceDialog.querySelector(".intent-interest-drawer__utterances");
    const renderVoices = voices => container.replaceChildren(...voices.slice(0, 8).map(voice => {
      const pill = document.createElement("div");
      pill.className = "intent-examples__item";
      const text = document.createElement("p");
      text.textContent = `“${voice}”`;
      pill.append(text);
      return pill;
    }));
    const initialVoices = categoryLeaf === "冰箱"
      ? fridgeExamples[factor] || []
      : productInterestData[productKey]?.find(item => item.factor === factor)?.voices || [...(article?.querySelectorAll("p") || [])].map(node => node.textContent.trim().replace(/^“|”$/g, ""));
    renderVoices(initialVoices);
    const factors = utteranceDialog.querySelector(".intent-interest-drawer__factors");
    const factorNames = categoryLeaf === "冰箱" ? fridgeFactorNames : productInterestData[productKey]?.map(item => item.factor) || [...(document.querySelectorAll(".intent-product-interest__card-head>span"))].map(node => node.textContent.trim());
    const getFactorInfoType = name => {
      const index = factorNames.indexOf(name);
      return index < 2 ? "核心决策信息" : index < 6 ? "重要参考信息" : "体验加分信息";
    };
    if (voiceHeadingType) voiceHeadingType.textContent = getFactorInfoType(factor).replace(/信息$/, "");
    const moreMenu = utteranceDialog.querySelector(".intent-interest-drawer__more-menu");
    const moreButton = document.createElement("button");
    moreButton.type = "button";
    moreButton.className = "intent-question__tab intent-question__tab--more";
    moreButton.setAttribute("aria-expanded", "false");
    moreButton.innerHTML = '更多<img src="./assets/下拉icon.svg" alt="">';
    const selectFactor = (name, selectedButton) => {
      const matchingCard = [...document.querySelectorAll(".intent-product-interest__card")].find(card => card.querySelector(".intent-product-interest__card-head span")?.textContent.trim() === name);
      const matchingVoices = categoryLeaf === "冰箱" ? fridgeExamples[name] || [] : productInterestData[productKey]?.find(item => item.factor === name)?.voices || [...(matchingCard?.querySelectorAll("p") || [])].map(node => node.textContent.trim().replace(/^“|”$/g, ""));
      voiceHeading.textContent = `「${name}」`;
      if (voiceHeadingType) voiceHeadingType.textContent = getFactorInfoType(name).replace(/信息$/, "");
      factors.querySelectorAll(".intent-question__tab:not(.intent-question__tab--more)").forEach(item => item.classList.toggle("intent-question__tab--active", item === selectedButton));
      moreButton.classList.toggle("intent-question__tab--active", selectedButton === moreButton);
      renderVoices(matchingVoices);
      moreMenu.hidden = true;
      moreButton.setAttribute("aria-expanded", "false");
    };
    const factorButtons = factorNames.map(name => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `intent-interest-drawer__factor intent-question__tab${name === factor ? " intent-question__tab--active" : ""}`;
      button.textContent = name;
      button.addEventListener("click", () => selectFactor(name, button));
      return button;
    });
    let factorButtonWidths = null;
    let moreButtonWidth = 0;
    const renderFactorNavigation = () => {
      const availableWidth = factors.clientWidth;
      const gap = Number.parseFloat(getComputedStyle(factors).columnGap) || 0;
      moreButton.hidden = false;
      if (!factorButtonWidths) {
        factorButtonWidths = factorButtons.map(button => button.getBoundingClientRect().width);
        moreButtonWidth = moreButton.getBoundingClientRect().width;
      }
      const fitsThreeRows = visibleCount => {
        const widths = factorButtonWidths.slice(0, visibleCount);
        if (visibleCount < factorButtons.length) widths.push(moreButtonWidth);
        let row = 1;
        let rowWidth = 0;
        for (const width of widths) {
          const nextWidth = rowWidth === 0 ? width : rowWidth + gap + width;
          if (nextWidth > availableWidth) {
            row++;
            rowWidth = width;
            if (row > 3) return false;
          } else {
            rowWidth = nextWidth;
          }
        }
        return row <= 3;
      };
      let visibleCount = factorButtons.length;
      while (visibleCount > 0 && !fitsThreeRows(visibleCount)) visibleCount--;
      const overflowFactors = factorNames.slice(visibleCount);
      moreButton.hidden = overflowFactors.length === 0;
      moreButton.classList.toggle("intent-question__tab--active", overflowFactors.includes(factor));
      factors.replaceChildren(...factorButtons.slice(0, visibleCount), ...(overflowFactors.length ? [moreButton] : []));
      moreMenu.replaceChildren(...overflowFactors.map(name => {
        const option = document.createElement("button");
        option.type = "button";
        option.setAttribute("role", "menuitem");
        option.textContent = name;
        option.addEventListener("click", () => selectFactor(name, moreButton));
        return option;
      }));
    };
    factorNavResizeObserver?.disconnect();
    factors.replaceChildren(...factorButtons, moreButton);
    factors.style.visibility = "hidden";
    moreButton.addEventListener("click", () => {
      moreMenu.hidden = !moreMenu.hidden;
      moreButton.setAttribute("aria-expanded", String(!moreMenu.hidden));
    });
    utteranceDialog.showModal();
    requestAnimationFrame(() => {
      renderFactorNavigation();
      factors.style.visibility = "";
      factorNavResizeObserver = new ResizeObserver(renderFactorNavigation);
      factorNavResizeObserver.observe(factors);
    });
  });
  utteranceDialog?.addEventListener("close", () => {
    factorNavResizeObserver?.disconnect();
    const categoryRow = utteranceDialog.querySelector(".intent-interest-drawer__category");
    if (categoryRow) categoryRow.hidden = false;
    const sharedCategorySelect = document.querySelector(".category-select--intent");
    const placeholder = document.querySelector(".intent-interest-drawer__category-placeholder");
    if (!sharedCategorySelect || !placeholder) return;
    placeholder.before(sharedCategorySelect);
    placeholder.remove();
    sharedCategorySelect.querySelector(".category-select__trigger").hidden = sharedCategorySelect.classList.contains("is-product-available");
    sharedCategorySelect.querySelector(".category-select__product-status").hidden = !sharedCategorySelect.classList.contains("is-product-available") && !sharedCategorySelect.classList.contains("is-product-complete");
  });
  document.querySelector(".category-select__product-more")?.addEventListener("click", () => {
    const heading = document.querySelector(".intent-product-interest__head h3")?.textContent || "";
    const category = heading.match(/买(.+?)前/)?.[1] || "冰箱";
    const article = document.querySelector(".intent-product-interest__card");
    const factor = article?.querySelector(".intent-product-interest__card-head span")?.textContent?.trim() || "开门方式";
    window.dispatchEvent(new CustomEvent("intent-open-interest-modal", { detail: { category, factor, article, source: "category-more" } }));
  });
  const performanceTrigger = document.querySelector(".category-select__product-status>span:first-child");
  const makeDrawerCell = value => {
    const cell = document.createElement("td");
    cell.textContent = value;
    return cell;
  };
  const makeDrawerMetricCell = value => {
    const cell = document.createElement("td");
    cell.className = "intent-category-drawer__metric-cell";
    const main = document.createElement("span");
    main.className = "intent-category-drawer__metric-value";
    main.textContent = value;
    cell.append(main);
    return cell;
  };
  const makeDrawerMetricCellWithTrend = (value, percent, isDown = false) => {
    const cell = makeDrawerMetricCell(value);
    const stack = document.createElement("span");
    stack.className = "intent-category-drawer__metric-stack";
    const main = cell.firstElementChild;
    stack.append(main);
    const trend = document.createElement("span");
    trend.className = `intent-category-drawer__trend${isDown ? " is-down" : ""}`;
    const label = document.createElement("span");
    label.className = "intent-category-drawer__trend-label";
    label.textContent = "较完善前";
    const directionIcon = document.createElement("img");
    directionIcon.src = isDown ? "./assets/跌.svg" : "./assets/涨.svg";
    directionIcon.alt = "";
    directionIcon.setAttribute("aria-hidden", "true");
    const valueText = document.createElement("span");
    valueText.className = "intent-category-drawer__trend-value";
    valueText.textContent = `${percent}%`;
    trend.append(label, directionIcon, valueText);
    stack.append(trend);
    cell.replaceChildren(stack);
    return cell;
  };
  performanceTrigger?.addEventListener("click", () => {
    if (!categoryDrawer) return;
    const tableBody = categoryDrawer.querySelector(".intent-category-drawer__table tbody");
    const pagination = categoryDrawer.querySelector(".intent-category-drawer__pagination");
    const productCard = document.querySelector(".intent-product-card--featured") || document.querySelector(".intent-product-card") || lastCompletedProductCard;
    const productImage = productCard?.querySelector(".intent-product-card__image");
    const productName = productCard?.querySelector(".intent-product-card__name")?.textContent?.trim() || "商品名称";
    const rows = [
      ["2026/11/17", "1,234", "7.1", false, "56", "5.2", false, "¥1973.4", "3.6", false],
      ["2026/11/17", "1,234", "5.2", true, "43", "7.1", false, "¥1783.2", "5.2", true],
      ["2026/12/27", "1,234", "3.6", false, "37", "2.4", true, "¥1654.2", "7.1", false],
      ["2026/11/17", "1,234", "7.1", true, "33", "5.2", true, "¥1345.6", "1.2", false],
      ["2026/11/17", "1,234", "2.4", false, "31", "3.6", false, "¥1321.4", "2.4", true],
      ["2026/11/17", "1,234", "1.2", true, "29", "5.2", false, "¥1234", "3.6", false],
      ["2026/11/17", "1,234", "5.2", false, "27", "1.2", true, "¥1121.1", "5.2", true]
    ];
    tableBody.replaceChildren(...rows.map(([date, exposure, exposureTrend, exposureDown, clicks, clicksTrend, clicksDown, gmv, gmvTrend, gmvDown]) => {
      const row = document.createElement("tr");
      const productCell = document.createElement("td");
      productCell.className = "intent-category-drawer__product-cell";
      const image = document.createElement("img");
      image.src = productImage?.getAttribute("src") || "./assets/pending-product-washer.png";
      image.alt = "";
      const info = document.createElement("div");
      info.className = "intent-category-drawer__product-info";
      const name = document.createElement("span");
      name.textContent = productName;
      const id = document.createElement("span");
      id.className = "intent-category-drawer__product-id";
      id.textContent = "ID 982010928199288";
      info.append(name, id);
      productCell.append(image, info);
      row.append(productCell);
      row.append(makeDrawerCell(date));
      row.append(makeDrawerMetricCellWithTrend(exposure, exposureTrend, exposureDown));
      row.append(makeDrawerMetricCellWithTrend(clicks, clicksTrend, clicksDown));
      row.append(makeDrawerMetricCellWithTrend(gmv, gmvTrend, gmvDown));
      row.append(document.createElement("td"));
      return row;
    }));
    let currentDrawerPage = 1;
    const renderDrawerPagination = () => {
      const previous = document.createElement("button");
      previous.type = "button";
      previous.setAttribute("aria-label", "上一页");
      previous.disabled = currentDrawerPage === 1;
      const previousIcon = document.createElement("img");
      previousIcon.src = "./assets/分页器左边.svg";
      previousIcon.alt = "";
      previous.append(previousIcon);
      const pageButtons = Array.from({ length: 5 }, (_, index) => {
        const page = index + 1;
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = String(page);
        button.classList.toggle("is-current", page === currentDrawerPage);
        if (page === currentDrawerPage) button.setAttribute("aria-current", "page");
        button.addEventListener("click", () => { currentDrawerPage = page; renderDrawerPagination(); });
        return button;
      });
      const next = document.createElement("button");
      next.type = "button";
      next.setAttribute("aria-label", "下一页");
      const nextIcon = document.createElement("img");
      nextIcon.src = "./assets/分页器右边.svg";
      nextIcon.alt = "";
      next.append(nextIcon);
      previous.addEventListener("click", () => { if (currentDrawerPage > 1) { currentDrawerPage--; renderDrawerPagination(); } });
      next.addEventListener("click", () => { if (currentDrawerPage < 5) { currentDrawerPage++; renderDrawerPagination(); } });
      next.disabled = currentDrawerPage === 5;
      pagination.replaceChildren(previous, ...pageButtons, next);
    };
    renderDrawerPagination();
    categoryDrawer.showModal();
  });
  categoryDrawer?.querySelector(".intent-dialog__close")?.addEventListener("click", () => closeDialog(categoryDrawer));
  categoryDrawer?.addEventListener("click", event => {
    if (event.target === categoryDrawer) closeDialog(categoryDrawer);
  });
  const couponRevenueDrawer = document.querySelector(".coupon-revenue-drawer");
  document.querySelector(".mixed-coupon__revenue-trigger")?.addEventListener("click", () => couponRevenueDrawer?.showModal());
  couponRevenueDrawer?.querySelector(".intent-dialog__close")?.addEventListener("click", () => closeDialog(couponRevenueDrawer));
  couponRevenueDrawer?.addEventListener("click", event => {
    if (event.target === couponRevenueDrawer) closeDialog(couponRevenueDrawer);
  });
  const productInterestPager = document.querySelector(".intent-product-interest__pager");
  if (productInterestPager) {
    const pagerButtons = [...productInterestPager.querySelectorAll("button")];
    const currentPageLabel = productInterestPager.querySelector(".trend-search__page-number b");
    const totalPageLabel = productInterestPager.querySelector(".trend-search__page-number > span");
    const interestGrid = document.querySelector(".intent-product-interest__grid");
    let selectedProductIndex = document.querySelectorAll(".intent-product-card").length
      ? [...document.querySelectorAll(".intent-product-card")].findIndex(card => card.classList.contains("intent-product-card--featured"))
      : 0;
    let currentPage = 1;
    const renderFridgeInterestPage = () => {
      if (!interestGrid) return;
      const factors = fridgeFactorNames.slice((currentPage - 1) * 4, currentPage * 4);
      interestGrid.replaceChildren(...factors.map((factorName, index) => {
        const factorIndex = (currentPage - 1) * 4 + index;
        const article = document.createElement("article");
        article.className = "intent-product-interest__card";
        const head = document.createElement("button");
        head.className = "intent-product-interest__card-head";
        head.type = "button";
        head.setAttribute("aria-label", `查看${factorName}原声`);
        const factor = document.createElement("span");
        factor.textContent = factorName;
        const type = document.createElement("small");
        type.textContent = factorIndex < 3 ? "决策信息" : factorIndex < 6 ? "参考信息" : "加分信息";
        const arrowIcon = document.createElement("img");
        arrowIcon.src = "./assets/级联右icon.svg";
        arrowIcon.alt = "";
        head.append(factor, type, arrowIcon);
        article.append(head, ...(fridgeExamples[factorName] || []).slice(0, 2).map(voice => {
          const paragraph = document.createElement("p");
          paragraph.textContent = `“${voice}”`;
          return paragraph;
        }));
        return article;
      }));
    };
    const updateProductInterestPager = () => {
      const totalPages = selectedProductIndex === 0 ? 3 : Math.max(1, Number(interestGrid?.dataset.pageCount) || 1);
      currentPage = Math.min(currentPage, totalPages);
      if (currentPageLabel) currentPageLabel.textContent = String(currentPage);
      if (totalPageLabel) totalPageLabel.textContent = String(totalPages);
      productInterestPager.setAttribute("aria-label", `第${currentPage}页，共${totalPages}页`);
      if (pagerButtons[0]) pagerButtons[0].disabled = currentPage <= 1;
      if (pagerButtons[1]) pagerButtons[1].disabled = currentPage >= totalPages;
      if (selectedProductIndex === 0) renderFridgeInterestPage();
      window.dispatchEvent(new CustomEvent("intent-product-interest-page", {
        detail: { selectedIndex: selectedProductIndex, page: currentPage }
      }));
    };
    pagerButtons[0]?.addEventListener("click", () => {
      currentPage = Math.max(1, currentPage - 1);
      updateProductInterestPager();
    });
    pagerButtons[1]?.addEventListener("click", () => {
      const totalPages = selectedProductIndex === 0 ? 3 : Math.max(1, Number(interestGrid?.dataset.pageCount) || 1);
      currentPage = Math.min(totalPages, currentPage + 1);
      updateProductInterestPager();
    });
    window.addEventListener("intent-product-selected", event => {
      selectedProductIndex = event.detail?.selectedIndex ?? 0;
      currentPage = 1;
      updateProductInterestPager();
    });
    updateProductInterestPager();
  }
  const washerFactorNames = ["类型", "品牌", "使用人群/场景", "产品形态", "售后/保修", "容量", "尺寸"];
  const washerExamples = {
    "类型": [
      "波轮洗衣机和滚筒洗衣机选哪种好",
      "波轮和滚筒洗衣机选哪种更好",
      "波轮和滚筒洗衣机哪个性价比更高",
      "洗衣机选波轮还是滚筒更好",
      "买洗衣机选波轮还是滚筒更好",
      "滚筒和波轮洗衣机有什么不一样",
      "滚筒和波轮洗衣机哪个洗衣服更干净",
      "波轮和滚筒洗衣机哪个更适合家庭使用"
    ],
    "品牌": [
      "家用经济款10公斤的洗衣机，有哪些是专业做洗衣机的品牌",
      "下排水的滚筒洗衣机都有什么品牌",
      "有哪些知名的洗衣机品牌",
      "婴儿用的洗衣机选什么牌子好",
      "带快速洗和钢化玻璃面板功能的洗衣机选什么牌子好",
      "不同价位的洗衣机选什么品牌好用还寿命长",
      "想要静音的洗衣机推荐什么牌子",
      "洗衣机想买质量稳定、售后好的牌子，大家常买哪个品牌？"
    ],
    "使用人群/场景": [
      "专门给婴儿洗衣服有必要买婴儿专用洗衣机吗",
      "一家四口买多大的洗衣机合适",
      "四口之家用的洗衣机选多大合适",
      "推荐几款适合10个月宝宝用的迷你洗衣机",
      "给婴儿用的洗衣机买多大容量的比较合适",
      "家里有二宝手洗小孩衣服太累，有没有必要买个全自动小洗衣机",
      "一个人租房住，有必要买小型洗衣机吗？",
      "家里有老人，洗衣机选哪种操作方式更简单？"
    ],
    "产品形态": [
      "洗衣机选洗烘套装好还是洗烘一体好",
      "波轮洗衣机有没有带烘干功能的",
      "三筒洗衣机有没有带烘干功能的",
      "洗烘一体、单洗、洗烘套装的洗衣机有什么区别",
      "洗衣机带烘干和不带烘干哪个好",
      "洗衣机选洗烘一体的还是分开买两台",
      "有没有不带烘干只要洗脱功能的洗衣机",
      "洗衣机买单桶还是双桶，哪种用起来更方便？"
    ],
    "售后/保修": [
      "不同洗衣机的售后质保期是一样的吗",
      "推荐保修时间最长还带整机质保的洗衣机",
      "想要维修便宜的洗衣机推荐",
      "想要电机质保10年的洗衣机，帮我推荐几款实惠的",
      "洗衣机的保修期限大概是多久",
      "推荐保修政策好的洗衣机",
      "1000以内的洗衣机推荐要有售后服务",
      "售后和保修有保障的洗衣机"
    ],
    "容量": [
      "一家三口用洗衣机选多大容量合适",
      "一个人租房住买多大容量的洗衣机合适",
      "四口之家选洗衣机多大容量合适",
      "洗衣机的容量应该怎么选才合适",
      "两个人用适合选多大容量的洗衣机",
      "多大容量的洗衣机可以洗床单被罩",
      "4口人用的洗衣机选多大容量合适",
      "专门洗宝宝衣服的洗衣机选多大容量好"
    ],
    "尺寸": [
      "洗衣机预留位宽 60 厘米，选多宽的机型合适？",
      "阳台柜深度不大，洗衣机的尺寸怎么选？",
      "家里洗衣机位高度有限，机身高度一般要留多少？",
      "滚筒洗衣机开门需要预留多少空间？",
      "洗衣机量尺寸时需要把进排水管的位置算进去吗？",
      "小户型想买洗衣机，有没有机身窄但容量够用的？",
      "洗衣机能不能放进 60 厘米宽的柜子里？",
      "搬家通道比较窄，买洗衣机前要确认哪些尺寸？"
    ]
  };
  const genericExamples = factor => [
    `想买${categoryLabel?.textContent.trim().split("/").pop().trim() || "这类商品"}，${factor}主要看哪些参数？`,
    `第一次买${categoryLabel?.textContent.trim().split("/").pop().trim() || "这类商品"}，${factor}怎么选不容易踩坑？`,
    `预算有限的话，${categoryLabel?.textContent.trim().split("/").pop().trim() || "这类商品"}的${factor}和配置该怎么取舍？`,
    `家里日常使用，${categoryLabel?.textContent.trim().split("/").pop().trim() || "这类商品"}在${factor}上有什么推荐？`,
    `同价位的${categoryLabel?.textContent.trim().split("/").pop().trim() || "这类商品"}，${factor}差别会影响实际体验吗？`,
    `买${categoryLabel?.textContent.trim().split("/").pop().trim() || "这类商品"}时，怎么判断${factor}适不适合我家？`,
    `最近在看${categoryLabel?.textContent.trim().split("/").pop().trim() || "这类商品"}，${factor}有哪些容易忽略的细节？`,
    `能不能推荐几款${factor}表现不错、适合家庭日常用的${categoryLabel?.textContent.trim().split("/").pop().trim() || "商品"}？`
  ];
  const updateIntentExamples = factor => {
    if (!examplesList || !examplesHeading || !factor) return;
    const leafCategory = categoryLabel?.textContent.trim().split("/").pop().trim() || "商品";
    const isWasher = leafCategory === "洗衣机";
    const samples = isWasher ? washerExamples[factor] : leafCategory === "冰箱" ? fridgeExamples[factor] : genericExamples(factor);
    if (categoryHeading) categoryHeading.textContent = `用户购买「${leafCategory}」前问询最多的依次是：`;
    const factorIndex = intentOptions.findIndex(option => option.textContent.trim() === factor);
    const infoType = isWasher
      ? factorIndex >= 4 ? "重要参考信息" : "核心决策信息"
      : factorIndex >= 8 ? "体验加分信息" : factorIndex >= 5 ? "重要参考信息" : "核心决策信息";
    if (examplesFactor && examplesInfoMain) {
      examplesFactor.textContent = `「${factor}」`;
      examplesInfoMain.textContent = infoType.replace(/信息$/, "");
    } else {
      examplesHeading.textContent = `「${factor}」是用户购买的${infoType}`;
    }
    if (examplesAction) examplesAction.textContent = "去发品";
    examplesList.replaceChildren(...samples.map(text => {
      const item = document.createElement("div");
      item.className = "intent-examples__item";
      const quote = document.createElement("p");
      quote.textContent = `“${text}”`;
      item.append(quote);
      return item;
    }));
  };
  const updateSelectedIntent = (selectedOption, isOverflow = false) => {
    intentOptions.forEach(option => option.classList.toggle("intent-question__tab--active", option === selectedOption));
    moreTrigger?.classList.toggle("intent-question__tab--active", isOverflow);
    if (selectedOption) updateIntentExamples(selectedOption.textContent.trim());
  };
  const syncIntentFactors = leafCategory => {
    const factorNames = leafCategory === "洗衣机" ? washerFactorNames : fridgeFactorNames;
    intentOptions.forEach(option => option.remove());
    intentOptions = factorNames.map(name => {
      const option = document.createElement("button");
      option.type = "button";
      option.className = "intent-question__tab";
      option.textContent = name;
      moreTrigger.before(option);
      return option;
    });
    intentOptions[0]?.classList.add("intent-question__tab--active");
    updateIntentTabs();
    updateIntentExamples(intentOptions[0]?.textContent.trim());
  };
  const updateIntentTabs = () => {
    intentOptions.forEach(option => option.hidden = false);
    let visibleCount = intentOptions.length;
    const rowCount = () => new Set(
      [...intentOptions.filter(option => !option.hidden), moreTrigger]
        .map(option => Math.round(option.getBoundingClientRect().top))
    ).size;
    while (rowCount() > 2 && visibleCount > 0) {
      intentOptions[--visibleCount].hidden = true;
    }
    const overflow = intentOptions.filter(option => option.hidden);
    moreTrigger.classList.toggle("intent-question__tab--active", overflow.some(option => option.classList.contains("intent-question__tab--active")));
    moreMenu.replaceChildren();
    overflow.forEach(option => {
      const menuOption = document.createElement("button");
      menuOption.type = "button";
      menuOption.setAttribute("role", "menuitem");
      menuOption.dataset.value = option.textContent.trim();
      menuOption.textContent = option.textContent.trim();
      moreMenu.append(menuOption);
    });
    moreMenu.hidden = true;
    moreTrigger.setAttribute("aria-expanded", "false");
  };
  moreTrigger?.addEventListener("click", event => {
    event.stopPropagation();
    if (!moreMenu.childElementCount) return;
    moreMenu.hidden = !moreMenu.hidden;
    moreTrigger.setAttribute("aria-expanded", String(!moreMenu.hidden));
  });
  intentTabs.addEventListener("click", event => {
    const option = event.target.closest(".intent-question__tab:not(.intent-question__tab--more)");
    if (!option || option.hidden) return;
    updateSelectedIntent(option, false);
  });
  moreMenu?.addEventListener("click", event => {
    const option = event.target.closest("[role='menuitem']");
    if (!option) return;
    const selectedOption = intentOptions.find(item => item.textContent.trim() === option.dataset.value);
    updateSelectedIntent(selectedOption, true);
    moreTrigger.setAttribute("aria-expanded", "false");
    moreMenu.hidden = true;
  });
  document.addEventListener("click", event => {
    if (!event.target.closest(".intent-question")) {
      moreMenu.hidden = true;
      moreTrigger.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("intent-category-change", () => {
    const leafCategory = categoryLabel?.textContent.trim().split("/").pop().trim();
    if (leafCategory) syncIntentFactors(leafCategory);
  });
  new ResizeObserver(updateIntentTabs).observe(intentTabs);
  window.addEventListener("resize", updateIntentTabs, { passive: true });
  document.fonts?.ready.then(updateIntentTabs);
  updateIntentTabs();
  updateIntentExamples(intentTabs.querySelector(".intent-question__tab--active:not(.intent-question__tab--more)")?.textContent.trim());
  const selectedProductIndex = [...document.querySelectorAll(".intent-product-card")]
    .findIndex(card => card.classList.contains("intent-product-card--featured"));
  window.dispatchEvent(new CustomEvent("intent-product-selected", { detail: { selectedIndex: Math.max(0, selectedProductIndex) } }));
}

document.querySelectorAll("button").forEach(button => {
  button.addEventListener("mousedown", () => button.classList.add("is-pressed"));
  button.addEventListener("mouseup", () => button.classList.remove("is-pressed"));
  button.addEventListener("mouseleave", () => button.classList.remove("is-pressed"));
  button.addEventListener("blur", () => button.classList.remove("is-pressed"));
});

const updateSegmentedIndicator = container => {
  const activeButton = container.querySelector("button.on");
  if (!activeButton) return;
  const containerRect = container.getBoundingClientRect();
  const activeRect = activeButton.getBoundingClientRect();
  container.style.setProperty("--segmented-indicator-x", `${activeRect.left - containerRect.left}px`);
  container.style.setProperty("--segmented-indicator-width", `${activeRect.width}px`);
};

document.querySelectorAll(".segmented").forEach(updateSegmentedIndicator);
document.querySelectorAll(".segmented button").forEach(button => {
  button.addEventListener("click", () => {
    const group = button.closest(".segmented");
    group.querySelectorAll("button").forEach(item => item.classList.remove("on"));
    button.classList.add("on");
    updateSegmentedIndicator(group);
  });
});
window.addEventListener("resize", () => document.querySelectorAll(".segmented").forEach(updateSegmentedIndicator));

const revenueCarousel = document.querySelector(".revenue-carousel");
if (revenueCarousel) {
  const track = revenueCarousel.querySelector(".revenue-carousel__track");
  const dots = [...revenueCarousel.querySelectorAll(".revenue-carousel__dots button")];
  dots.forEach((dot, index) => dot.addEventListener("click", () => {
    track.style.transform = `translateX(-${index * 50}%)`;
    dots.forEach((item, itemIndex) => {
      const active = itemIndex === index;
      item.classList.toggle("is-active", active);
      if (active) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });
  }));
}

const categoryTree = {"3C数码及配件":{"3C数码设备及配件":{"普通U盘":{},"闪存卡":{},"移动电源":{}},"电脑":{"笔记本电脑":{},"平板电脑":{}},"电脑外设及配件":{"键盘":{},"鼠标":{}},"电脑组件":{"电源":{},"内存":{},"散热器/风扇":{},"显卡":{},"显示器":{},"主板":{},"CPU":{}},"电子教育及配件":{"学习机/教育伴学机":{}},"二手3C数码":{"二手智能手表":{}},"二手电脑":{"二手笔记本电脑":{},"二手平板电脑":{}},"二手电脑组件":{"二手显卡":{}},"二手摄影/摄像":{"二手单反相机":{},"二手数码相机":{}},"二手手机":{},"摄影摄像及配件":{"拍立得相机":{},"数码相机":{},"数码相框":{},"微单相机":{},"相机镜头":{},"运动相机":{}},"手机及配件":{"手机保护套/壳":{},"手机充电器":{},"智能机":{}},"影音设备及配件":{"耳机":{}},"智能设备":{"无人机":{},"智能儿童手表":{},"智能手表":{},"智能手环":{}}},"办公设备及耗材":{"打印设备":{"打印机":{}},"投影与显示设备":{"投影机":{}},"网络设备":{"路由器":{}}},"彩妆香水":{"唇部彩妆":{"有色唇膏/口红":{}},"香水/香膏":{"香水":{}}},"电器":{"厨房电器":{"电饭煲":{},"电烤箱":{},"电热水壶":{},"咖啡机":{},"破壁机":{},"微波炉":{}},"大家电":{"冰箱":{},"洗衣机":{},"空调":{"空调挂机":{},"空调柜机":{},"中央空调":{}},"燃气灶":{},"热水器":{"电热水器":{},"燃气热水器":{}},"洗碗机":{},"油烟机":{}},"个护健康电器":{"电吹风":{},"电动牙刷":{}},"环境电器":{"电风扇/空气循环扇":{}},"清洁电器":{"挂烫机":{},"扫地机器人/拖地机器人":{},"吸尘器":{},"洗地机":{}},"影音电器":{"音箱/音响":{}}},"电子/电工":{"监控摄像机":{"监控摄像机":{}}},"个人护理":{"面部洗护":{"防晒霜":{},"面霜":{}}},"家装灯饰光源":{"护眼灯饰":{"台灯":{}}},"家装建材":{"全屋智能":{"智能马桶":{},"智能门锁":{},"智能摄像头":{}}},"鞋靴":{"运动户外及功能鞋":{"跑步鞋":{}}},"医疗器械及保健用品":{"美容美体":{"脱毛仪":{}}},"整车及配件":{"电动车及配件":{"电动车电池":{},"电动自行车":{}}},"钟表眼镜":{"钟表类":{"国产腕表":{},"瑞士腕表":{}}}};

categoryTree["电器"]["大家电"]["电视"] = {};

const categoryAttributePriorities = {
  "冰箱": {
    core: ["品牌", "开门方式", "尺寸", "容量", "能效等级", "是否变频"],
    quality: ["安装方式", "制冷循环系统", "使用场景", "质量/耐用性", "制冰功能", "制冷功能"],
    differentiation: ["外观", "保鲜效果", "净味/除菌", "分区容量", "噪音", "冷冻能力"]
  },
  "洗衣机": {
    core: ["品牌", "洗净方式", "容量", "洗烘功能", "能效等级", "是否变频"],
    quality: ["电机类型", "洗涤程序", "烘干方式", "噪音", "安装方式", "售后服务"],
    differentiation: ["外观", "筒数", "智能功能", "除菌功能", "烘干容量", "清洁便利性"]
  },
  "电饭煲": {
    core: ["品牌", "内胆材质与类型", "适用人数", "容量", "米饭口感"],
    quality: ["多功能", "使用场景", "加热方式", "品质与耐用性", "售后/保修"],
    differentiation: ["款式类型", "压力功能", "安全性", "低糖功能", "能效等级", "预约/定时"]
  },
  "电吹风": {
    core: ["品牌", "使用场景", "护发效果"],
    quality: ["电机性能", "温控能力", "适用发质", "口碑", "耐用性质量", "功率"],
    differentiation: ["护发技术", "噪音控制", "外观设计", "安全性", "供电方式", "配件系统"]
  },
  "电烤箱": {
    core: ["品牌", "产品类型/功能集成", "使用场景/人群", "容量"],
    quality: ["安装方式", "使用用途", "加热方式/热风循环", "控温性能", "内胆材质", "清洁便利性"],
    differentiation: ["安全性", "功率/能效", "控制方式", "智能功能", "腔体结构/层架设计", "门体/密封隔热"]
  },
  "电热水壶": {
    core: ["使用场景", "使用人群", "品牌", "壶体材质", "安全与耐用性"],
    quality: ["产品类型与功能", "容量", "加热性能", "保温功能", "售后/保修"],
    differentiation: ["清洁便利性", "外观与设计", "操作与显示", "便携性", "噪音水平", "能效"]
  },
  "咖啡机": {
    core: ["品牌", "自动化程度", "使用场景", "萃取性能", "奶泡功能"],
    quality: ["研磨方式", "咖啡类型偏好", "操作便利性", "外观设计", "品质/耐用性", "适用人群"],
    differentiation: ["加热系统", "连续出品能力", "清洁与维护", "尺寸/体积", "水泵类型", "冲煮头规格"]
  }
};

const attributeGroupSelectors = {
  core: ".attribute-card--warm .attribute-body",
  quality: ".attribute-card--blue .attribute-body",
  differentiation: ".attribute-card--gray .attribute-body"
};

const categoryProductImages = {
  "冰箱": "./assets/冰箱@3x.png",
  "洗衣机": "./assets/洗衣机@3x.png",
  "电吹风": "./assets/电吹风@3x.png",
  "电饭煲": "./assets/电饭煲@3x.png",
  "电烤箱": "./assets/电烤箱@3x.png",
  "电热水壶": "./assets/电热水壶@3x.png",
  "热水壶": "./assets/电热水壶@3x.png",
  "咖啡机": "./assets/咖啡机@3x.png"
};

const renderCategoryProductImage = categoryName => {
  const productImage = document.querySelector(".fridge-product");
  const imageSource = categoryProductImages[categoryName];
  if (!productImage || !imageSource) return;
  productImage.src = imageSource;
  productImage.alt = categoryName;
};

const renderCategoryAttributes = categoryName => {
  const groups = categoryAttributePriorities[categoryName];
  if (!groups) return;
  Object.entries(attributeGroupSelectors).forEach(([groupName, selector]) => {
    const container = document.querySelector(selector);
    if (!container) return;
    container.replaceChildren(...groups[groupName].map(label => {
      const item = document.createElement("p");
      item.textContent = label;
      item.tabIndex = 0;
      return item;
    }));
  });
};

const categorySelect = document.querySelector(".category-select");
if (categorySelect) {
  const trigger = categorySelect.querySelector(".category-select__trigger");
  const panel = categorySelect.querySelector(".category-select__panel");
  let selectedCategoryPath = ["电器", "大家电", "冰箱"];
  const syncCategoryTriggerLabel = () => {
    trigger.querySelector("span").textContent = selectedCategoryPath.slice(0, 3).join("/");
  };
  const hasChildren = branch => Object.keys(branch || {}).length > 0;
  const findCategoryPathByName = (name, branch = categoryTree, parentPath = []) => {
    for (const [value, childBranch] of Object.entries(branch)) {
      const path = [...parentPath, value];
      if (value === name) return path;
      const nestedPath = findCategoryPathByName(name, childBranch, path);
      if (nestedPath) return nestedPath;
    }
    return null;
  };
  const selectedPathFromPanel = level => [...panel.querySelectorAll(".category-cascade__column")]
    .slice(0, level)
    .map(column => column.querySelector(".is-selected")?.dataset.value)
    .filter(Boolean);
  const renderCategoryColumns = requestedPath => {
    panel.replaceChildren();
    const resolvedPath = [];
    let branch = categoryTree;

    for (let level = 0; level < 4 && hasChildren(branch); level += 1) {
      const entries = Object.entries(branch);
      const selectedValue = entries.some(([value]) => value === requestedPath[level])
        ? requestedPath[level]
        : entries[0][0];
      const column = document.createElement("span");
      column.className = "category-cascade__column";
      column.setAttribute("role", "group");

      entries.forEach(([value, childBranch]) => {
        const button = document.createElement("button");
        const childCount = Object.keys(childBranch).length;
        button.type = "button";
        button.dataset.level = String(level);
        button.dataset.value = value;
        button.setAttribute("role", "treeitem");
        button.classList.toggle("is-selected", value === selectedValue);
        if (childCount) {
          button.setAttribute("aria-expanded", value === selectedValue ? "true" : "false");
        } else {
          button.setAttribute("aria-selected", value === selectedValue ? "true" : "false");
        }
        const label = document.createElement("span");
        label.textContent = value;
        button.append(label);
        if (childCount) {
          const arrow = document.createElement("img");
          arrow.src = "./assets/级联右icon.svg";
          arrow.alt = "";
          button.append(arrow);
        }
        column.append(button);
      });

      panel.append(column);
      resolvedPath.push(selectedValue);
      branch = branch[selectedValue];
    }
    const columnCount = panel.querySelectorAll(".category-cascade__column").length;
    const panelWidth = columnCount * 138 + Math.max(0, columnCount - 1) + 2;
    panel.style.width = `${panelWidth}px`;
    panel.style.minWidth = `${panelWidth}px`;
    return resolvedPath;
  };
  window.addEventListener("intent-open-interest-modal", event => {
    if (event.detail?.source !== "category-more") return;
    const categoryName = event.detail.category.split("/").pop().trim();
    const matchedPath = findCategoryPathByName(categoryName);
    if (!matchedPath) return;
    selectedCategoryPath = matchedPath;
    renderCategoryColumns(selectedCategoryPath);
    syncCategoryTriggerLabel();
  });
  const activateCategoryOption = option => {
    const level = Number(option.dataset.level);
    const path = [...selectedPathFromPanel(level), option.dataset.value];
    renderCategoryColumns(path);
  };
  const closeCategorySelect = () => {
    categorySelect.classList.remove("is-open");
    trigger.setAttribute("aria-expanded", "false");
    panel.hidden = true;
  };
  trigger.addEventListener("click", event => {
    event.stopPropagation();
    const willOpen = !categorySelect.classList.contains("is-open");
    closeCategorySelect();
    if (willOpen) {
      categorySelect.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      renderCategoryColumns(selectedCategoryPath);
      panel.hidden = false;
    }
  });
  panel.addEventListener("mouseover", event => {
    const option = event.target.closest("[role=treeitem]");
    if (option && option.querySelector("img") && !option.classList.contains("is-selected")) {
      activateCategoryOption(option);
    }
  });
  panel.addEventListener("focusin", event => {
    const option = event.target.closest("[role=treeitem]");
    if (option && option.querySelector("img") && !option.classList.contains("is-selected")) {
      activateCategoryOption(option);
    }
  });
  panel.addEventListener("click", event => {
    const option = event.target.closest("[role=treeitem]");
    if (!option) return;
    event.stopPropagation();
    if (option.querySelector("img")) {
      activateCategoryOption(option);
      const nextColumn = panel.querySelectorAll(".category-cascade__column")[Number(option.dataset.level) + 1];
      nextColumn?.querySelector("button")?.focus();
      return;
    }
    selectedCategoryPath = [...selectedPathFromPanel(Number(option.dataset.level)), option.dataset.value];
    syncCategoryTriggerLabel();
    renderCategoryAttributes(option.dataset.value);
    renderCategoryProductImage(option.dataset.value);
    document.dispatchEvent(new Event("intent-category-change"));
    closeCategorySelect();
    trigger.focus();
  });
  renderCategoryColumns(selectedCategoryPath);
  syncCategoryTriggerLabel();
  document.querySelectorAll(".recommendations .rec-item").forEach(item => {
    item.setAttribute("role", "button");
    item.tabIndex = 0;
    const syncRecommendedCategory = () => {
      const categoryName = item.textContent.trim();
      const matchedPath = findCategoryPathByName(categoryName);
      if (!matchedPath) return;
      selectedCategoryPath = matchedPath;
      syncCategoryTriggerLabel();
      renderCategoryColumns(selectedCategoryPath);
      renderCategoryAttributes(categoryName);
      renderCategoryProductImage(categoryName);
      document.dispatchEvent(new Event("intent-category-change"));
      closeCategorySelect();
    };
    item.addEventListener("click", syncRecommendedCategory);
    item.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        syncRecommendedCategory();
      }
    });
  });
  document.addEventListener("click", event => {
    if (!categorySelect.contains(event.target)) closeCategorySelect();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && categorySelect.classList.contains("is-open")) {
      closeCategorySelect();
      trigger.focus();
    }
  });
}

const fitRecommendations = container => {
  const items = [...container.querySelectorAll(".rec-item")];
  items.forEach(item => item.hidden = false);

  const containerRight = container.getBoundingClientRect().right;
  let overflowed = false;
  items.forEach(item => {
    if (overflowed || item.getBoundingClientRect().right > containerRight + 0.5) {
      overflowed = true;
      item.hidden = true;
    }
  });
};

const recommendationRows = [...document.querySelectorAll(".recommendations")];
recommendationRows.forEach(fitRecommendations);
const recommendationObserver = new ResizeObserver(entries => {
  entries.forEach(entry => fitRecommendations(entry.target));
});
recommendationRows.forEach(row => recommendationObserver.observe(row));
document.fonts?.ready.then(() => recommendationRows.forEach(fitRecommendations));

const attributeQuestions = {
  "品牌":["哪个品牌的冰箱质量好、售后更有保障？","国产和进口品牌怎么选？","哪些品牌更省电耐用？"],
  "开门方式":["双开门、十字门、法式多门怎么选？哪个适合人多的家庭？","法式和十字门区别是什么？","多门、十字、法式哪个拿东西方便？来人用选哪种？"],
  "尺寸":["冰箱尺寸怎么选才适合预留空间？","两侧和顶部需要留多少散热距离？","大容量冰箱会不会占地太多？"],
  "容量":["一家几口适合多大容量？","囤货多应该选多少升？","冷冻区和冷藏区怎么分配更实用？"],
  "能效等级":["一级能效和二级能效差多少电？","能效等级越高越省电吗？","长期使用哪种能效更划算？"],
  "是否变频":["变频冰箱和定频冰箱有什么区别？","变频冰箱真的更省电、更安静吗？","长期使用变频冰箱更划算吗？"],
  "安装方式":["嵌入式和独立式冰箱怎么选？","安装前需要确认哪些尺寸？","贴墙放置会影响散热吗？"],
  "制冷循环系统":["单循环和双循环有什么区别？","双系统真的不容易串味吗？","风冷和直冷哪种更适合家用？"],
  "使用场景":["小户型适合什么样的冰箱？","家庭囤货应该重点看哪些配置？","母婴家庭需要哪些专属分区？"],
  "质量/耐用性":["冰箱一般能用多少年？","压缩机和保修应该怎么看？","哪些材质更耐用、好清洁？"],
  "制冰功能":["自动制冰需要接水管吗？","制冰速度和储冰量怎么选？","制冰功能日常清洁方便吗？"],
  "制冷功能":["风冷、直冷和混冷怎么选？","快速制冷功能日常实用吗？","不同制冷方式会影响保鲜吗？"],
  "外观":["什么颜色更容易搭配厨房？","平嵌冰箱和普通冰箱外观差别大吗？","面板材质哪种更耐脏？"],
  "保鲜效果":["零度保鲜和普通冷藏有什么区别？","果蔬保鲜能维持多久？","肉类长期保存应该看什么功能？"],
  "净味/除菌":["净味和除菌功能有什么区别？","除菌率应该怎么看？","长期使用需要更换耗材吗？"],
  "分区容量":["冷藏、冷冻、变温区怎么分配更合理？","独立变温区实用吗？","分区越多越好吗？"],
  "噪音":["多少分贝算安静？","放在客厅附近会不会吵？","运行时偶尔有声音正常吗？"],
  "冷冻能力":["冷冻能力数值越大越好吗？","大量囤货需要多强的冷冻能力？","快速冷冻会不会更耗电？"]
};

const attributePopover = document.createElement("div");
attributePopover.className = "attribute-popover";
attributePopover.hidden = true;
attributePopover.innerHTML = `
  <p class="attribute-popover__title"></p>
  <div class="attribute-popover__questions"></div>
  <img class="attribute-popover__arrow" src="./assets/气泡箭头.svg?v=20260728-replaced" alt="">
`;
document.body.append(attributePopover);

const showAttributePopover = target => {
  const label = target.textContent.trim();
  const questions = attributeQuestions[label] || [`用户想了解「${label}」应该怎么选？`];
  attributePopover.querySelector(".attribute-popover__title").textContent = `关于「${label}」用户在问`;
  attributePopover.querySelector(".attribute-popover__questions").innerHTML =
    questions.map(question => `<p class="attribute-popover__question">${question}</p>`).join("");
  attributePopover.hidden = false;

  const targetRect = target.getBoundingClientRect();
  const popoverRect = attributePopover.getBoundingClientRect();
  const card = target.closest(".attribute-card");
  let desiredLeft = targetRect.left;
  let arrowAnchor = targetRect.left + 16;

  if (card?.classList.contains("attribute-card--blue")) {
    desiredLeft = targetRect.left + (targetRect.width - popoverRect.width) / 2;
    arrowAnchor = targetRect.left + targetRect.width / 2;
  } else if (card?.classList.contains("attribute-card--gray")) {
    desiredLeft = targetRect.right - popoverRect.width;
    arrowAnchor = targetRect.right - 16;
  }

  const left = Math.min(Math.max(16, desiredLeft), window.innerWidth - popoverRect.width - 16);
  const top = Math.max(8, targetRect.top - popoverRect.height - 7);
  attributePopover.style.left = `${left}px`;
  attributePopover.style.top = `${top}px`;
  attributePopover.style.setProperty(
    "--attribute-arrow-left",
    `${Math.min(Math.max(0, arrowAnchor - left - 7), popoverRect.width - 14)}px`
  );
};

const attributeGrid = document.querySelector(".attribute-grid");
if (attributeGrid) {
  attributeGrid.querySelectorAll(".attribute-body p").forEach(item => {
    item.tabIndex = 0;
  });
  attributeGrid.addEventListener("mouseover", event => {
    const item = event.target.closest(".attribute-body p");
    if (item && !item.contains(event.relatedTarget)) showAttributePopover(item);
  });
  attributeGrid.addEventListener("mouseout", event => {
    const item = event.target.closest(".attribute-body p");
    if (item && !item.contains(event.relatedTarget)) attributePopover.hidden = true;
  });
  attributeGrid.addEventListener("focusin", event => {
    const item = event.target.closest(".attribute-body p");
    if (item) showAttributePopover(item);
  });
  attributeGrid.addEventListener("focusout", event => {
    if (event.target.closest(".attribute-body p")) attributePopover.hidden = true;
  });
}

document.querySelectorAll(".submenu a").forEach(item => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".submenu a").forEach(link => link.classList.remove("selected"));
    item.classList.add("selected");
  });
});

const overflowTooltip = document.createElement("div");
overflowTooltip.className = "overflow-tooltip";
overflowTooltip.id = "overflow-text-tooltip";
overflowTooltip.setAttribute("role", "tooltip");
overflowTooltip.hidden = true;
document.body.append(overflowTooltip);
let overflowTooltipTarget = null;

const findOverflowText = target => {
  let node = target instanceof Element ? target : target?.parentElement;
  if (node?.closest(".trend-search__pager, .intent-interest-drawer__pagination")) return null;
  while (node && node !== document.body) {
    const style = getComputedStyle(node);
    const hasText = Boolean(node.textContent?.trim());
    const clipsText = style.textOverflow === "ellipsis" || style.whiteSpace === "nowrap" || style.webkitLineClamp !== "none";
    const isClipped = node.scrollWidth > node.clientWidth + 1 || node.scrollHeight > node.clientHeight + 1;
    if (hasText && clipsText && isClipped && !node.closest(".overflow-tooltip")) return node;
    node = node.parentElement;
  }
  return null;
};

const hideOverflowTooltip = () => {
  if (overflowTooltipTarget?.getAttribute("aria-describedby") === overflowTooltip.id) {
    overflowTooltipTarget.removeAttribute("aria-describedby");
  }
  overflowTooltip.hidden = true;
  overflowTooltipTarget = null;
};

const showOverflowTooltip = target => {
  const text = target?.textContent?.trim();
  if (!target || !text) return hideOverflowTooltip();
  overflowTooltipTarget?.removeAttribute("aria-describedby");
  overflowTooltipTarget = target;
  overflowTooltip.textContent = text;
  overflowTooltip.hidden = false;
  target.setAttribute("aria-describedby", overflowTooltip.id);

  const targetRect = target.getBoundingClientRect();
  const tooltipRect = overflowTooltip.getBoundingClientRect();
  const left = Math.min(Math.max(16, targetRect.left + (targetRect.width - tooltipRect.width) / 2), window.innerWidth - tooltipRect.width - 16);
  const above = targetRect.top - tooltipRect.height - 7 >= 8;
  const top = above ? targetRect.top - tooltipRect.height - 7 : Math.min(window.innerHeight - tooltipRect.height - 8, targetRect.bottom + 7);
  overflowTooltip.classList.toggle("is-below", !above);
  overflowTooltip.style.left = `${left}px`;
  overflowTooltip.style.top = `${Math.max(8, top)}px`;
  overflowTooltip.style.setProperty("--tooltip-arrow-left", `${Math.min(Math.max(7, targetRect.left + targetRect.width / 2 - left - 7), tooltipRect.width - 21)}px`);
};

document.addEventListener("mouseover", event => {
  const target = findOverflowText(event.target);
  if (target && target !== overflowTooltipTarget) showOverflowTooltip(target);
});
document.addEventListener("mouseout", event => {
  if (!overflowTooltipTarget || overflowTooltipTarget.contains(event.relatedTarget)) return;
  if (event.target === overflowTooltipTarget || overflowTooltipTarget.contains(event.target)) hideOverflowTooltip();
});
document.addEventListener("focusin", event => {
  const target = findOverflowText(event.target);
  if (target) showOverflowTooltip(target);
});
document.addEventListener("focusout", event => {
  if (overflowTooltipTarget && (event.target === overflowTooltipTarget || overflowTooltipTarget.contains(event.target))) hideOverflowTooltip();
});
window.addEventListener("scroll", () => overflowTooltipTarget && showOverflowTooltip(overflowTooltipTarget), true);
window.addEventListener("resize", () => overflowTooltipTarget && showOverflowTooltip(overflowTooltipTarget));
