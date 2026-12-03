// 简体中文. Same keys as en.js.
export default {
  nav: { prices: '价格', wedding: '婚纱和礼服', curtains: '窗帘和靠垫套', visit: '到店' },
  langLabel: '语言',
  call: '致电',
  textPhoto: '发照片给我们',
  textPhotoShort: '发照片',
  directions: '查看路线',
  directionsShort: '路线',
  openSixDays: '每周营业 6 天',
  closed: '休息',
  hoursRange: (a, b) => `${a} 至 ${b}`,
  rush: (small, pct) =>
    `加急费：小活（如裤子改短、钉纽扣）加 $${small}；较大的活加收正常价格的 ${pct}%。`,
  price: {
    from: (s) => `${s} 起`,
    quote: '免费报价',
    units: { each: '/个', 'per layer': '/层', 'per hole': '/个洞', 'per metre of width': '/米（按宽度）', 'per metre': '/米' },
  },
  footer: {
    hours: '营业时间',
    links: '快速链接',
    prices: '完整价目表',
    wedding: '婚纱和礼服',
    curtains: '窗帘、靠垫套和定制缝纫',
    reviews: '我们的 Google 评价',
    fine: '纽敦（Newtown）的家庭小店，位于吉朗。',
    privacy: '隐私',
  },
  cta: { title: '准备好把衣服带来了吗？', text: (address) => `无需预约，直接到店：${address}。` },
  chat: {
    open: '快速问答',
    title: '快速问答',
    close: '关闭',
    hello: '您好！点一个问题，马上看到答案。',
    you: '您的问题',
    hoursQ: '营业时间是什么时候？',
    holidays: '公众假期休息；圣诞期间 12 月 24 日至 1 月 2 日休息。',
    more: '没有您的问题？请致电，或发送衣物照片给我们。',
  },

  home: {
    title: '吉朗改衣服 | Geelong Affordable Clothes Alteration, Newtown',
    description:
      '吉朗纽敦（Newtown）快捷实惠的改衣店。大多数衣服 24 小时内完成，加急小活常常不到一小时。改裤脚 $15 起。直接到店，无需预约。',
    h1: '吉朗改衣服，快捷又实惠。',
    sub: '改裤脚、换拉链、改腰围、西装、连衣裙和窗帘。大多数衣服 24 小时内完成。欢迎直接到 Pakington 街的店里，无需预约。',
    note: (phone) => `把衣服的照片和需要修改的地方发短信到 ${phone}，我们回复报价。`,
    docketLabel: '店铺信息',
    reviewCount: (n) => `来自 ${n} 条 Google 评价`,
    facts: [
      ['取衣', '24 小时内'],
      ['加急', '通常 15 分钟至 1 小时'],
      ['到店', '无需预约'],
    ],
    pricesTitle: '到店之前就能看到价格',
    pricesText: '这些是我们的日常价格。看到衣服后、开工之前，我们会确认最终价格。',
    pricesButton: '查看完整价目表',
    highlights: [
      '裤子和牛仔裤改短',
      '换拉链或修拉链',
      '连衣裙改短',
      '衬衫改小或放大',
      '补丁和小修补',
      '西装外套袖子改短',
    ],
    fastTitle: '急着要？',
    fast: [
      ['24 小时', '大多数衣服在送来后 24 小时内完成。'],
      ['15 分钟至 1 小时', '加急的小活，比如改裤脚或钉纽扣，通常这么快就能做好。'],
    ],
    stepsTitle: '流程',
    steps: [
      ['把衣服带来', '营业时间内随时到店，无需预约。'],
      ['量尺寸、别针', '我们和您一起确认合身度，开工前告诉您价格。'],
      ['取衣', '大多数衣服 24 小时内完成。需要更快？请询问加急服务。'],
    ],
    servicesTitle: '我们改什么',
    services: [
      ['日常衣物', '裤子、牛仔裤、衬衫、连衣裙和半身裙的改短、改腰、改袖、拉链、补丁和纽扣。'],
      ['西装和工作服', '西装外套的袖子、衣身和长度，以及西裤、正装衬衫和制服。'],
      ['婚纱和礼服', '婚纱、伴娘服、礼服和婚礼西装。请尽早带来，留出试穿的时间。'],
      ['外套和针织衫', '为羽绒服和风衣换新拉链，整齐修补羊毛衫上的破洞。'],
      ['窗帘和靠垫套', '窗帘改短、桌布锁边，靠垫套修补或新做。'],
      ['定制缝纫', '有自己的想法？把东西带来或发照片给我们，我们来报价。'],
    ],
    workTitle: '修补前后对比',
    workText: '本店最近修补的几件衣物。每张照片左边是破损处，右边是修好后的样子。',
    work: [
      '牛仔裤破口，已修补',
      '薄羊毛衫上的虫蛀洞',
      '针织衣物破洞，四处修补',
    ],
    reviewsTitle: '顾客评价',
    reviewsCount: (n) => `来自 Google 上 ${n} 条评价`,
    reviewsButton: '在 Google 上查看全部评价',
    reviewsNote: '评价保留顾客原文（英文）。',
    starsLabel: (r) => `5 星中的 ${r} 星`,
    googleReview: 'Google 评价',
    aboutTitle: 'Pakington 街上的家庭小店',
    aboutText:
      '我们是纽敦（Newtown）一家由家人经营的改衣店。从简单的改裤脚到婚纱，我们的裁缝都能做，并且一直保持实惠的价格，让好衣服总值得修。',
    logoAlt: 'Geelong Clothes Alteration 标志',
    visitTitle: '到店',
    parking: '附近路边有很多停车位。',
    mapTitle: '本店位置地图：375 Pakington St, Newtown',
    faqTitle: '常见问题',
    faq: [
      ['需要预约吗？', () =>
        '不需要。营业时间内随时进店即可。我们当场为您量尺寸、别针，并在动工前告诉您价格。'],
      ['改衣服需要多长时间？', (d) =>
        `大部分活在 24 小时内完成。加急的小活（如裤子改短、钉纽扣）通常 15 分钟到 1 小时就能完成。${d.rush}`],
      ['裤子改短多少钱？', (d) =>
        `裤子和牛仔裤改短 $${d.hem} 起。所有项目的价格见完整价目表。我们看到衣服后、动工前确认最终价格。`],
      ['不去店里能先问价格吗？', (d) =>
        `可以。把衣服的照片和需要修改的地方发短信到 ${d.phone}，我们回复报价。`],
      ['你们改婚纱和礼服吗？', () =>
        '改。婚纱、伴娘裙、晚礼服、成人礼礼服和婚礼西装都可以改。请尽早送来，以便有时间第二次试穿，并带上当天要穿的鞋。报价免费。'],
      ['你们也修补衣服吗？', () =>
        '是的。我们更换和修理拉链，修补撕裂和破洞，修补针织衫，钉纽扣。'],
      ['店在哪里？有停车位吗？', (d) =>
        `本店位于 ${d.address}，距 Geelong West、Hamlyn Heights、Highton 和 Belmont 只有几分钟车程。附近路边有很多停车位。`],
    ],
  },

  prices: {
    title: '改衣价格 | Geelong Affordable Clothes Alteration, Newtown',
    description:
      '完整改衣价目表：改裤脚 $15 起，拉链 $25 起，连衣裙、衬衫、西装、针织衫和窗帘。大多数衣服 24 小时内完成。375 Pakington St, Newtown, Geelong。',
    h1: '价格',
    lede: '价格仅供参考。看到衣服后、开工之前，我们会确认最终价格。',
    ask: ['不确定需要改什么？把照片发到 ', '，我们告诉您。'],
    groupsLabel: '价格分类',
    readyTitle: '24 小时内完成',
  },

  wedding: {
    title: '吉朗婚纱和礼服修改 | Geelong Affordable Clothes Alteration',
    description:
      '吉朗纽敦（Newtown）婚纱、伴娘服、礼服和舞会裙修改。裙摆改短每层 $30 起，免费报价，无需预约。',
    h1: '婚纱和礼服修改',
    lede: '婚纱、伴娘服、礼服和婚礼西装，在我们纽敦的店里以实惠价格修改合身。带来即可免费报价，无需预约。',
    workTitle: '我们改什么',
    work: [
      ['婚纱', '裙摆改短，上身改小或放大，调整肩带。'],
      ['伴娘服', '同一场婚礼的多件礼服，每件按穿着者修改合身。'],
      ['礼服和舞会裙', '为毕业舞会、成年舞会和晚宴修改裙摆、腰身和肩带。'],
      ['婚礼西装', '外套的袖子和衣身，裤子改短到正好落在鞋面上。'],
    ],
    pricesTitle: '起价',
    note: '带蕾丝、钉珠或多层的裙子，到店看过后报价。带衬里的裙子，衬里那层便宜 $5。',
    stepsTitle: '为大日子做准备',
    steps: [
      ['尽早来', '拿到婚纱或西装后尽快带来，需要时还有时间再试一次。'],
      ['带上鞋子', '穿上或带上当天要穿的鞋。我们按您实际穿着的长度别好裙摆。'],
      ['取衣时试穿', '取衣时把所有衣服都试一遍，我们可以再做最后的小调整。'],
    ],
    ctaTitle: '把裙子带来，免费报价',
  },

  curtains: {
    title: '吉朗窗帘改短、靠垫套和定制缝纫 | Geelong Affordable Clothes Alteration',
    description: (p) =>
      `窗帘改短按宽度每米 $${p} 起，桌布和旗帜锁边，靠垫套修补或新做，以及定制缝纫。地址：吉朗纽敦（Newtown）。`,
    h1: '窗帘、靠垫套和定制缝纫',
    lede: '窗帘改短、桌布和旗帜锁边、靠垫套修补或新做，以及各种单件缝纫活。把东西带到我们纽敦的店里即可。',
    curtainsTitle: '窗帘和平布',
    example: (p) => `窗帘按布的宽度计价，而不是按窗户。一幅 2 米宽的窗帘改短需要 $${p}。`,
    measure: '来之前，请量好想要的长度：从轨道或杆的顶部量到窗帘应到的位置，然后把这个尺寸和窗帘一起带来。',
    pricesHidden: '窗帘和布料价格',
    cushionsTitle: '靠垫套',
    cushionsText: '带来需要修补的靠垫套；如果想新做一个，请带上靠垫芯，我们按尺寸做。看过后报价。',
    photoAlt: '本店制作的靠垫套，条纹布配流苏、穗边和绒球花边',
    photoCaption: '我们做的靠垫套，配流苏、穗边和绒球花边。',
    customTitle: '定制缝纫',
    customText: '想做的东西不在价目表上？把照片或草图以及您的需求发给我们，我们告诉您能不能做、多少钱。',
  },

  privacy: {
    title: '隐私 | Geelong Affordable Clothes Alteration',
    description: '本网站如何用 Google Analytics 统计访问量。',
    h1: '隐私',
    body: [
      '本网站使用 Google Analytics 统计访问量。我们只能看到总数：有多少人访问、看了哪些页面、选择了哪种语言、大致在哪个地区，以及使用什么设备。网站也会统计“致电”和“发短信”按钮被点击的次数。',
      'Google Analytics 为此使用 Cookie。我们无法知道您是谁，本网站也不会询问您的姓名、电话号码或电子邮箱。',
      '您可以在浏览器设置中屏蔽这些 Cookie，或安装 Google Analytics 停用浏览器插件（Google Analytics opt-out）。网站照常可以使用。',
    ],
    contact: (phone) => `有疑问？请致电或发短信到 ${phone}。`,
  },
};
