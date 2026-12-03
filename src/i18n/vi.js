// Tiếng Việt. Same keys as en.js.
export default {
  nav: { prices: 'Bảng giá', wedding: 'Đồ cưới & dạ hội', curtains: 'Rèm & vỏ gối', visit: 'Đến tiệm' },
  langLabel: 'Ngôn ngữ',
  call: 'Gọi',
  textPhoto: 'Nhắn ảnh cho chúng tôi',
  textPhotoShort: 'Nhắn ảnh',
  directions: 'Chỉ đường',
  directionsShort: 'Chỉ đường',
  openSixDays: 'Mở cửa 6 ngày mỗi tuần',
  closed: 'Nghỉ',
  hoursRange: (a, b) => `${a} đến ${b}`,
  rush: (small, pct) =>
    `Phí làm gấp: thêm $${small} cho việc nhỏ như lên lai quần hay đơm nút, hoặc thêm ${pct}% giá thường cho việc lớn.`,
  price: {
    from: (s) => `từ ${s}`,
    quote: 'Báo giá miễn phí',
    units: { each: ' mỗi cái', 'per layer': ' mỗi lớp', 'per hole': ' mỗi lỗ', 'per metre of width': ' mỗi mét bề ngang', 'per metre': ' mỗi mét' },
  },
  footer: {
    hours: 'Giờ mở cửa',
    links: 'Liên kết nhanh',
    prices: 'Bảng giá đầy đủ',
    wedding: 'Đồ cưới và dạ hội',
    curtains: 'Rèm cửa, vỏ gối và may theo yêu cầu',
    reviews: 'Đánh giá trên Google',
    fine: 'Tiệm gia đình ở Newtown, Geelong.',
    privacy: 'Quyền riêng tư',
  },
  cta: { title: 'Mang đồ đến tiệm nhé?', text: (address) => `Không cần hẹn trước. Cứ ghé ${address}.` },
  chat: {
    open: 'Hỏi nhanh',
    title: 'Hỏi nhanh',
    close: 'Đóng',
    hello: 'Xin chào! Bấm vào một câu hỏi để xem câu trả lời ngay.',
    you: 'Bạn hỏi',
    hoursQ: 'Tiệm mở cửa lúc nào?',
    holidays: 'Tiệm nghỉ vào các ngày lễ, và nghỉ Giáng sinh từ 24 tháng 12 đến 2 tháng 1.',
    more: 'Không thấy câu hỏi của bạn? Gọi cho tiệm, hoặc nhắn ảnh món đồ.',
  },

  home: {
    title: 'Sửa quần áo ở Geelong | Geelong Affordable Clothes Alteration, Newtown',
    description:
      'Sửa quần áo nhanh, giá phải chăng ở Newtown, Geelong. Đa số đồ xong trong 24 giờ, việc gấp thường chỉ dưới một tiếng. Lên lai từ $15. Cứ ghé, không cần hẹn.',
    h1: 'Sửa quần áo ở Geelong, nhanh và giá phải chăng.',
    sub: 'Lên lai, thay dây kéo, sửa eo, vest, đầm và rèm cửa. Đa số đồ xong trong 24 giờ. Cứ ghé tiệm trên đường Pakington ở Newtown, không cần hẹn trước.',
    note: (phone) => `Chụp ảnh món đồ và nhắn việc cần sửa tới ${phone}. Chúng tôi nhắn lại giá.`,
    docketLabel: 'Thông tin tiệm',
    reviewCount: (n) => `từ ${n} đánh giá Google`,
    facts: [
      ['Trả đồ', 'Trong vòng 24 giờ'],
      ['Cần gấp', 'Thường 15 phút đến 1 tiếng'],
      ['Cứ ghé', 'Không cần hẹn trước'],
    ],
    pricesTitle: 'Biết giá trước khi đến tiệm',
    pricesText: 'Đây là giá thường ngày của tiệm. Chúng tôi báo giá cuối cùng khi xem món đồ, trước khi bắt đầu làm.',
    pricesButton: 'Xem bảng giá đầy đủ',
    highlights: [
      'Lên lai quần dài và quần jeans',
      'Thay hoặc sửa dây kéo',
      'Cắt ngắn đầm',
      'Bóp nhỏ hoặc nới rộng áo sơ mi',
      'Vá và sửa nhỏ',
      'Cắt ngắn tay áo vest',
    ],
    fastTitle: 'Cần lấy đồ nhanh?',
    fast: [
      ['24 giờ', 'Đa số đồ xong trong vòng 24 giờ kể từ lúc gửi.'],
      ['15 phút đến 1 tiếng', 'Việc nhỏ cần gấp, như lên lai quần hay đơm nút, thường xong nhanh như vậy.'],
    ],
    stepsTitle: 'Cách làm việc',
    steps: [
      ['Mang đồ đến', 'Ghé bất cứ lúc nào tiệm mở cửa. Không cần đặt hẹn.'],
      ['Đo và ghim', 'Chúng tôi thử đồ cùng bạn và báo giá trước khi làm.'],
      ['Nhận đồ', 'Đa số đồ xong trong 24 giờ. Cần sớm hơn? Hỏi về dịch vụ làm gấp.'],
    ],
    servicesTitle: 'Chúng tôi sửa gì',
    services: [
      ['Đồ mặc hằng ngày', 'Lên lai, sửa eo, tay áo, dây kéo, vá và đơm nút cho quần, jeans, áo sơ mi, đầm và váy.'],
      ['Vest và đồ công sở', 'Tay, thân và độ dài áo vest, cùng quần tây, áo sơ mi công sở và đồng phục.'],
      ['Đồ cưới và dạ hội', 'Váy cưới, váy phù dâu, đầm dạ hội và vest cưới. Nên mang đến sớm để có thời gian thử lại.'],
      ['Áo khoác và đồ len', 'Thay dây kéo áo phao, áo gió, và vá gọn các lỗ trên áo len.'],
      ['Rèm cửa và vỏ gối', 'Cắt ngắn rèm, viền khăn bàn, sửa hoặc may mới vỏ gối.'],
      ['May theo yêu cầu', 'Có ý tưởng riêng? Mang đến tiệm hoặc nhắn ảnh, chúng tôi sẽ báo giá.'],
    ],
    workTitle: 'Đồ đã sửa, trước và sau',
    workText: 'Vài món tiệm sửa gần đây. Trong mỗi ảnh, bên trái là chỗ hỏng, bên phải là sau khi sửa.',
    work: [
      'Quần jeans bị rách, đã vá lại',
      'Lỗ mọt trên áo len mỏng',
      'Lỗ thủng trên đồ len, bốn món đã sửa',
    ],
    reviewsTitle: 'Khách hàng nói gì',
    reviewsCount: (n) => `từ ${n} đánh giá trên Google`,
    reviewsButton: 'Đọc tất cả đánh giá trên Google',
    reviewsNote: 'Đánh giá giữ nguyên tiếng Anh như khách đã viết.',
    starsLabel: (r) => `${r} trên 5 sao`,
    googleReview: 'Đánh giá Google',
    aboutTitle: 'Tiệm gia đình trên đường Pakington',
    aboutText:
      'Chúng tôi là tiệm sửa quần áo do một gia đình làm ở Newtown. Thợ của tiệm nhận từ việc lên lai đơn giản đến váy cưới, và giữ giá phải chăng để món đồ tốt nào cũng đáng được sửa.',
    logoAlt: 'Logo Geelong Clothes Alteration',
    visitTitle: 'Đến tiệm',
    parking: 'Có nhiều chỗ đỗ xe dọc đường gần tiệm.',
    mapTitle: 'Bản đồ tiệm ở 375 Pakington St, Newtown',
    faqTitle: 'Câu hỏi thường gặp',
    faq: [
      ['Có cần đặt hẹn trước không?', () =>
        'Không cần. Bạn cứ ghé tiệm bất cứ lúc nào tiệm mở cửa. Chúng tôi đo, ghim ngay khi bạn ở đó và báo giá trước khi làm.'],
      ['Sửa đồ mất bao lâu?', (d) =>
        `Phần lớn đồ xong trong vòng 24 giờ. Việc nhỏ cần gấp, như lên lai quần hay đơm nút, thường xong trong 15 phút đến 1 tiếng. ${d.rush}`],
      ['Lên lai quần giá bao nhiêu?', (d) =>
        `Lên lai quần dài và quần jeans từ $${d.hem}. Giá mọi việc có trong bảng giá đầy đủ. Chúng tôi báo giá cuối cùng khi xem món đồ, trước khi bắt đầu làm.`],
      ['Có thể hỏi giá mà không cần đến tiệm không?', (d) =>
        `Được. Chụp ảnh món đồ và nhắn việc cần sửa tới ${d.phone}, chúng tôi sẽ nhắn lại giá.`],
      ['Tiệm có sửa váy cưới và đồ dạ hội không?', () =>
        'Có: váy cưới, váy phù dâu, đầm dạ hội, đầm debutante và vest cưới. Hãy mang đến càng sớm càng tốt để còn thời gian thử lần hai, và mang theo đôi giày bạn sẽ đi hôm đó. Báo giá miễn phí.'],
      ['Tiệm có vá, sửa quần áo hư không?', () =>
        'Có. Chúng tôi thay và sửa dây kéo, vá chỗ rách và lỗ thủng, vá áo len và đơm nút.'],
      ['Tiệm ở đâu, có chỗ đỗ xe không?', (d) =>
        `Tiệm ở ${d.address}, cách Geelong West, Hamlyn Heights, Highton và Belmont vài phút lái xe. Có nhiều chỗ đỗ xe dọc đường gần tiệm.`],
    ],
  },

  prices: {
    title: 'Bảng giá sửa quần áo | Geelong Affordable Clothes Alteration, Newtown',
    description:
      'Bảng giá sửa quần áo đầy đủ: lên lai quần từ $15, dây kéo từ $25, đầm, áo sơ mi, vest, đồ len và rèm cửa. Đa số đồ xong trong 24 giờ. 375 Pakington St, Newtown, Geelong.',
    h1: 'Bảng giá',
    lede: 'Giá để tham khảo. Chúng tôi báo giá cuối cùng khi xem món đồ, trước khi bắt đầu làm.',
    ask: ['Chưa rõ cần sửa gì? Nhắn ảnh tới ', ', chúng tôi sẽ tư vấn.'],
    groupsLabel: 'Nhóm giá',
    readyTitle: 'Xong trong vòng 24 giờ',
  },

  wedding: {
    title: 'Sửa váy cưới và đầm dạ hội ở Geelong | Geelong Affordable Clothes Alteration',
    description:
      'Sửa váy cưới, váy phù dâu, đầm dạ hội và đầm dự tiệc ở Newtown, Geelong. Lên lai từ $30 mỗi lớp, báo giá miễn phí, không cần hẹn.',
    h1: 'Sửa đồ cưới và dạ hội',
    lede: 'Váy cưới, váy phù dâu, đầm dạ hội và vest cưới, sửa vừa người với giá phải chăng tại tiệm ở Newtown. Mang đến để được báo giá miễn phí. Không cần hẹn trước.',
    workTitle: 'Chúng tôi sửa gì',
    work: [
      ['Váy cưới', 'Cắt ngắn gấu, bóp hoặc nới thân trên, chỉnh dây vai.'],
      ['Váy phù dâu', 'Nhiều váy cho cùng một đám cưới, mỗi chiếc sửa vừa với người mặc.'],
      ['Đầm dạ hội và đầm dự tiệc', 'Gấu, eo và dây vai cho tiệc tốt nghiệp, dạ hội và tiệc tối.'],
      ['Vest cưới', 'Tay và thân áo vest, quần cắt ngắn vừa chạm giày.'],
    ],
    pricesTitle: 'Giá khởi điểm',
    note: 'Đầm có ren, đính hạt hoặc nhiều lớp sẽ được báo giá tại tiệm khi xem đồ. Đầm có lớp lót thì lớp lót rẻ hơn $5.',
    stepsTitle: 'Chuẩn bị cho ngày trọng đại',
    steps: [
      ['Đến sớm', 'Mang váy hoặc vest đến ngay khi có, để còn thời gian thử lại lần hai nếu cần.'],
      ['Mang theo giày', 'Mang hoặc mặc đôi giày sẽ đi hôm đó. Chúng tôi ghim gấu đúng độ dài bạn sẽ mặc.'],
      ['Thử khi nhận đồ', 'Thử lại mọi thứ khi đến lấy, để chúng tôi chỉnh nốt chỗ nhỏ nếu cần.'],
    ],
    ctaTitle: 'Mang váy đến để được báo giá miễn phí',
  },

  curtains: {
    title: 'Cắt ngắn rèm, vỏ gối và may theo yêu cầu ở Geelong | Geelong Affordable Clothes Alteration',
    description: (p) =>
      `Cắt ngắn rèm từ $${p} mỗi mét bề ngang, viền khăn bàn và cờ, sửa hoặc may mới vỏ gối, nhận may theo yêu cầu ở Newtown, Geelong.`,
    h1: 'Rèm cửa, vỏ gối và may theo yêu cầu',
    lede: 'Cắt ngắn rèm, viền khăn bàn và cờ, sửa hoặc may mới vỏ gối, và các việc may riêng. Cứ mang đồ đến tiệm ở Newtown.',
    curtainsTitle: 'Rèm cửa và vải phẳng',
    example: (p) => `Giá rèm tính theo bề ngang của vải, không theo cửa sổ. Một tấm rèm rộng 2 mét cắt ngắn hết $${p}.`,
    measure:
      'Trước khi đến, hãy đo độ dài bạn muốn, từ đỉnh thanh treo đến chỗ rèm cần chấm, rồi mang số đo đó theo cùng rèm.',
    pricesHidden: 'Giá rèm và vải',
    cushionsTitle: 'Vỏ gối',
    cushionsText: 'Mang vỏ gối cần sửa, hoặc ruột gối nếu muốn may vỏ mới vừa với nó. Chúng tôi báo giá khi xem đồ.',
    photoAlt: 'Vỏ gối may tại tiệm, vải sọc với viền tua rua, tua sợi và quả bông',
    photoCaption: 'Vỏ gối tiệm đã may, viền tua rua, tua sợi và quả bông.',
    customTitle: 'May theo yêu cầu',
    customText:
      'Có món muốn làm mà không có trong bảng giá? Nhắn ảnh hoặc bản vẽ và yêu cầu của bạn, chúng tôi sẽ cho biết có làm được không và giá bao nhiêu.',
  },

  privacy: {
    title: 'Quyền riêng tư | Geelong Affordable Clothes Alteration',
    description: 'Cách website này đếm lượt xem bằng Google Analytics.',
    h1: 'Quyền riêng tư',
    body: [
      'Website này dùng Google Analytics để đếm lượt xem. Chúng tôi chỉ thấy số liệu tổng: bao nhiêu người vào, họ đọc trang nào, chọn tiếng gì, ở khu vực nào (ước chừng) và dùng loại thiết bị gì. Website cũng đếm số lần bấm nút Gọi và Nhắn tin.',
      'Google Analytics dùng cookie để làm việc này. Chúng tôi không biết bạn là ai, và website này không hỏi tên, số điện thoại hay email của bạn.',
      'Bạn có thể chặn các cookie này trong cài đặt trình duyệt, hoặc bằng tiện ích chặn Google Analytics (Google Analytics opt-out). Website vẫn dùng bình thường.',
    ],
    contact: (phone) => `Có thắc mắc? Gọi hoặc nhắn tin cho chúng tôi qua số ${phone}.`,
  },
};
