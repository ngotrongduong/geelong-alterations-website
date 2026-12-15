// English text for the whole site. vi.js, zh.js and pa.js have exactly the same keys
// (tests/i18n.test.mjs checks this). Functions take numbers or text that come from the data files.
export default {
  nav: { prices: 'Prices', wedding: 'Wedding & formal', curtains: 'Curtains & cushions', visit: 'Visit us' },
  langLabel: 'Language',
  call: 'Call',
  textPhoto: 'Text us a photo',
  textPhotoShort: 'Text a photo',
  directions: 'Get directions',
  directionsShort: 'Directions',
  openSixDays: 'Open 6 days a week',
  closed: 'Closed',
  hoursRange: (a, b) => `${a} to ${b}`,
  rush: (small, pct) =>
    `Rush fee: $${small} extra for small jobs such as a pants hem or sewing on buttons, or ${pct}% of the normal price for bigger jobs.`,
  price: {
    from: (s) => `from ${s}`,
    quote: 'Free quote',
    units: { each: ' each', 'per layer': ' per layer', 'per hole': ' per hole', 'per metre of width': ' per metre of width', 'per metre': ' per metre' },
  },
  footer: {
    hours: 'Opening hours',
    links: 'Quick links',
    prices: 'Full price list',
    wedding: 'Wedding and formal',
    curtains: 'Curtains, cushions and custom sewing',
    reviews: 'Our Google reviews',
    fine: 'Family run in Newtown, Geelong.',
    privacy: 'Privacy',
  },
  cta: { title: 'Ready to bring it in?', text: (address) => `No appointment needed. Walk in to ${address}.` },
  // Quick-answer chat box (fixed answers, no AI). It also uses home.faq.
  chat: {
    open: 'Quick answers',
    title: 'Quick answers',
    close: 'Close',
    hello: 'Hi! Tap a question for an answer straight away.',
    you: 'You asked',
    hoursQ: 'When are you open?',
    holidays: 'We are closed on public holidays, and over Christmas from 24 December; we are back on Monday 4 January.',
    more: 'Question not here? Call us, or text a photo of your item.',
  },

  // The new design's header, footer, call bar and Visit section (src/layouts/Site.astro, src/components/Visit.astro).
  // In the new design's texts [square brackets] keep words on one line and _underscores_ draw the stitched underline
  // (src/lib/rich.js). d = the numbers and contact details from the data files (src/lib/facts.js).
  site: {
    skip: 'Skip to content',
    nav: { prices: 'Prices', wedding: 'Wedding & formal', curtains: 'Curtains', visit: 'Visit' },
    menu: 'Menu',
    navLabels: { main: 'Main', sheet: 'Main menu', footer: 'Footer', more: 'More pages', quick: 'Quick actions' },
    langs: 'Languages',
    langLabels: { compact: 'Languages, compact', sheet: 'Languages, menu', footer: 'Languages, footer' },
    otherLangs: 'other languages',
    textForPrice: 'Text a photo for a price',
    callOrText: 'Call or text',
    hours: 'Hours',
    onThisPage: 'On this page',
    pages: 'Pages',
    homePage: 'Home',
    curtainsPage: 'Curtains and cushions',
    today: 'Today',
    openDays: (from, to) => `Open ${from}–${to}`,
    closedDay: (day) => `${day} closed`,
    fiveStars: '5 stars on Google',
    counter: 'Find the counter',
    visitTitle: 'Visit the counter',
    visitLead: (d) => `${d.street}, ${d.suburb} [${d.postal}]. The counter is at the back of the milk bar. Walk in, no appointment.`,
    mapTitle: (d) => `Map of ${d.street}, ${d.suburb} ${d.postal}`,
    mapCaption: (d) => `${d.street}, ${d.suburb}. The counter is at the back of the milk bar.`,
    counterLine: 'The counter is at the back of the milk bar.',
    route: [
      'Look for the sign out front: clothing alterations at affordable prices.',
      'Walk into the milk bar.',
      'The counter is at the back, with a curtained spot to try things on.',
    ],
    parking: 'Plenty of street parking nearby. Closed on public holidays.',
    christmas: 'Christmas',
    christmasNote: (d) => `Closed from [${d.closedFrom}]. Back on [${d.backOn}] at [${d.backAt}]. Bring it in early so it is ready in time.`,
  },

  home: {
    title: 'Clothes Alterations Geelong | Geelong Affordable Clothes Alteration, Newtown',
    description:
      'Family-run clothes alterations at 375 Pakington St, Newtown. Hems from $15, most jobs ready within 24 hours. Walk in, no appointment. Call or text 0432 732 778.',
    h1: (d) => `Most jobs ready within [_24 hours_.] Hems from [_$${d.p.hem}_.]`,
    sub: (d) => `Family-run clothes alterations at the back of the milk bar, ${d.street}, ${d.suburb}. Walk in, no appointment.`,
    docket: {
      title: 'Job docket',
      titleToday: 'Job docket, today',
      no: 'No.',
      rating: 'Google rating',
      reviews: (n) => `from [${n} reviews]`,
      job: 'Job',
      jobName: 'Pants or jeans hem',
      price: 'Price',
      due: 'Due',
      dueIn: 'within [24 h]',
      ready: 'Ready',
    },
    pricesTitle: 'Prices you can see before you walk&nbsp;in.',
    pricesLead: (d) =>
      `Prices are a guide. We confirm the price when we see the garment, before any work starts. Not on the list? Text a photo of the item and what you need to ${d.phone}, and we reply with a price.`,
    chips: { pants: 'Pants', shirts: 'Shirts', dresses: 'Dresses', zips: 'Zips', repairs: 'Repairs', suits: 'Suits', curtains: 'Curtains', wedding: 'Wedding' },
    pageNo: (n, of) => `Price book · Page ${n} of ${of}`,
    free: ['Free', 'quote'],
    // The most asked job of each price group: its name, and what the price covers.
    leads: {
      pants: ['Pants or jeans hem', () => 'leg opening under [20 cm]'],
      shirts: ['Shorten a shirt', () => 'or a T-shirt'],
      dresses: ['Dress hem', () => 'under [80 cm] wide'],
      zips: ['New zip in jeans', () => 'or pants, under [30 cm]'],
      repairs: ['Small repair', (d) => `patches [from $${d.p.patch}] a hole`],
      suits: ['Suit sleeves', () => 'buttons moved up'],
      curtains: ['Shorten curtains', (d) => `per metre of width, so a [2 m] panel [is $${2 * d.p.curtain}]`],
      wedding: ['Wedding and formal', () => 'lace, beading or many layers quoted in store'],
    },
    suitsNote: (d) => `Suit jackets start at $${d.p.suitBody}. Puffer and wind jacket bodies start [at $${d.p.puffer}.]`,
    fastTitle: 'Need it back fast?',
    fast: [
      ['24', 'hours', 'Most jobs are ready within [24 hours].'],
      ['15', 'min', 'Urgent small jobs, like a pants hem or a button, are often done in [15 minutes] to [1 hour].'],
    ],
    rushFee: (d) => `Rush fee: [$${d.small} extra] for small jobs, or [${d.pct}%] of the normal price for bigger jobs.`,
    stepsTitle: 'How it works',
    stepsLead: 'Bring it in. We measure and pin. Pick it up.',
    walkIn: 'No appointment. [Walk in.]',
    steps: [
      ['Bring it in', (d) => `Walk in to ${d.street}, no appointment. Want a price first? Text a photo of the item and what you need to ${d.phone}. We reply with a price.`],
      ['We measure, pin and price it', () => 'We pin it while you are here and tell you the price before we start.'],
      ['Pick it up', () => 'Most jobs are ready within [24 hours], and we often send a text when it is ready. Try it on when you collect it.'],
    ],
    // What we fix. Two picture tiles, then three rows: name, line, and the name of the job the price is for.
    fixTitle: 'What we fix',
    fixLead: 'Tap a job for its prices.',
    tiles: {
      zips: ['Zips', (d) => `Repairs $${d.p.zipRepair}. New zips in jeans, dresses, jackets and puffers.`, 'New zip in jeans or pants'],
      repairs: ['Repairs and knitwear', () => 'Tears, patches, buttons and holes in knitwear.', 'Small repair'],
    },
    rows: {
      pants: ['Hems', (d) => `Pants and jeans $${d.p.hem}, a school dress $${d.p.schoolDress}, other dresses [$${d.p.dressHem} per layer].`, 'Pants or jeans hem'],
      shirts: ['Take in or let out', (d) => `Shirts and tops $${d.p.takeIn}, waists $${d.p.waist}, dress bodies [from $${d.p.dressBody}].`, 'Shirts and tops'],
      suits: ['Suits and jackets', (d) => `Suit jacket sleeves shortened with the buttons moved up, $${d.p.suitSleeves}; bodies resized, $${d.p.suitBody}. Puffer and wind jackets [from $${d.p.puffer}].`, 'Suit sleeves'],
    },
    allPrices: 'See every price',
    specialLabel: 'Wedding and formal, curtains and home',
    weddingTitle: 'Wedding & formal',
    weddingText: 'Wedding, bridesmaid, formal and debutante dresses, and wedding suits.',
    weddingFacts: [
      ['Price', 'Free quote. Lace, beading or many layers are quoted in store.'],
      ['Fitting', 'We pin it while you are here. Try it on when you collect it.'],
    ],
    curtainsTitle: 'Curtains & home',
    curtainsText: 'Curtains shortened; tablecloths, flags and flat fabric hemmed; cushion covers repaired or made new; custom sewing.',
    curtainsNote: (d) => `A [2 m] wide curtain panel [is $${2 * d.p.curtain}.]`,
    reviewsTitle: [(r) => `Rated ${r}`, (n) => `[from ${n}] Google reviews`],
    reviewsButton: 'Read the reviews on Google',
    reviewsNote: '',
    starsLabel: (r) => `${r} out of 5 stars`,
    moreReviews: (n) => `More reviews (${n})`,
    fewerReviews: 'Fewer reviews',
    aboutTitle: 'A family business on Pakington Street',
    aboutText:
      'We are a family-run alterations shop in Newtown. Our seamstresses handle everything from a simple hem to a wedding dress, and we keep our prices fair so a good piece of clothing is always worth fixing.',
    reply: 'Reply from the shop',
    faqTitle: 'Questions',
    faqLead: 'Short answers about appointments, timing, prices and finding the counter.',
    stubTitle: 'Still not sure?',
    stubText: (d) => `Text a photo of your item and what you need to [${d.phonePlain}]. We reply with a price.`,
    questions: [
      ['Do I need an appointment?', (d) => `No. Walk in to ${d.street}, ${d.suburb}, during opening hours.`],
      ['How long does it take?', (d) =>
        `Most jobs are ready within [24 hours]. Urgent small jobs, like a pants hem or a button, are often done in [15 minutes] to [1 hour]. The rush fee is [$${d.small} extra] for small jobs, or ${d.pct}% of the normal price for bigger jobs.`],
      ['Will I know the price before you start?', () =>
        'Yes. The prices on this page are a guide. We confirm the price when we see the garment, before any work starts.'],
      ['Can I get a price without coming in?', (d) => `Yes. Text a photo of your item and what you need to ${d.phone}. We reply with a price.`],
      ['Where exactly is the counter?', (d) =>
        `At the back of the milk bar at ${d.street}, ${d.suburb}. Look for the sign out front saying clothing alterations at affordable prices.`],
      ['Can I try things on?', () => 'Yes. There is a curtained spot behind the counter where you can put on what you want altered.'],
      ['Do you alter wedding and formal dresses?', () =>
        'Yes: wedding, bridesmaid, formal and debutante dresses, and wedding suits. The quote is free. Lace, beading or many layers are quoted in store.'],
      ['Is there parking?', () => 'Plenty of street parking nearby.'],
    ],
    // Shown after the questions until the shop is back from its Christmas break.
    christmasQuestion: ['Are you open over Christmas?', (d) =>
      `We are closed from [${d.closedFrom}] and back on [${d.backOn}] at [${d.backAt}]. Bring it in early so it is ready in time.`],
    alts: {
      hero: "A charcoal wool trouser leg with the hem turned up and pinned along a white chalk line, a tape measure and tailor's chalk beside it.",
      steps: [
        'Folded jeans on the cutting table with a paper job docket pinned to the hem.',
        'A sewing machine needle and presser foot stitching a blue thread line along a denim hem.',
        'Three finished, folded garments stacked on the cutting table with a blank paper tag.',
      ],
      zips: 'A new metal zip pinned into the open front of a navy puffer jacket, a seam ripper beside it.',
      repairs: 'A small hole in a cream jumper half darned with matching yarn, a darning needle and a wooden mushroom beside it.',
      wedding: 'An ivory satin dress hem with a pale blue chalk line and white pins marking the new length, black-handled shears and a pincushion beside it.',
      curtains: 'An oatmeal linen curtain with a deep double hem part-pinned across its width and a tape measure below.',
    },
    // Used by llms.txt, the quick-answer box and the pages still in the old design.
    services: [
      ['Everyday clothes', 'Hems, waists, sleeves, zips, patches and buttons on pants, jeans, shirts, dresses and skirts.'],
      ['Suits and workwear', 'Sleeves, body and length on suit jackets, plus dress pants, business shirts and uniforms.'],
      ['Wedding and formal', 'Wedding, bridesmaid and formal dresses, and wedding suits. Bring them in early so there is time for a fitting.'],
      ['Jackets and knitwear', 'New zips for puffers and windbreakers, and neat repairs to holes in wool jumpers.'],
      ['Curtains and cushions', 'Curtains shortened, tablecloths hemmed, and cushion covers repaired or made new.'],
      ['Custom sewing', 'Have something in mind? Bring it in or text us a photo and we will quote it.'],
    ],
    workTitle: 'Our work, before and after',
    workText: 'A few recent repairs from our shop. In each photo the damage is on the left and our repair is on the right.',
    work: [
      'A tear in a pair of jeans, mended',
      'Moth holes in a fine wool jumper',
      'Holes in knitwear, four repairs',
    ],
    faq: [
      ['Do I need to book an appointment?', () =>
        'No. Just walk in any time we are open. We measure and pin while you are here and tell you the price before we start.'],
      ['How long do alterations take?', (d) =>
        `Most jobs are ready within 24 hours. Urgent small jobs, like a pants hem or a button, are often done in 15 minutes to an hour. ${d.rush}`],
      ['How much does it cost to shorten pants?', (d) =>
        `Shortening pants and jeans starts at $${d.hem}. Every job is on our full price list. We confirm the final price when we see your garment, before any work starts.`],
      ['Can I get a price without coming in?', (d) =>
        `Yes. Text a photo of the item and what you need to ${d.phone}, and we reply with a price.`],
      ['Do you alter wedding and formal dresses?', () =>
        'Yes: wedding, bridesmaid, formal and debutante dresses, and wedding suits. Bring it in as early as you can so there is time for a second fitting, and bring the shoes you will wear. Quotes are free.'],
      ['Do you repair clothes too?', () =>
        'Yes. We replace and repair zips, patch tears and holes, mend knitwear and sew on buttons.'],
      ['Where are you, and is there parking?', (d) =>
        `We are at ${d.address}, a few minutes' drive from Geelong West, Hamlyn Heights, Highton and Belmont. There is plenty of street parking nearby.`],
    ],
  },

  prices: {
    title: 'Alteration Prices | Geelong Affordable Clothes Alteration, Newtown',
    description:
      'Our full alterations price list: pants hems from $15, zips from $25, dresses, shirts, suits, knitwear and curtains. Most jobs ready within 24 hours. 375 Pakington St, Newtown, Geelong.',
    h1: 'Our prices',
    lede: 'Prices are a guide. We confirm the final price when we see your garment, before any work starts.',
    ask: ['Not sure what you need? Text a photo to ', ' and we will tell you.'],
    groupsLabel: 'Price groups',
    readyTitle: 'Ready within 24 hours',
    backToList: 'Back to the list',
    before: 'Before',
    after: 'After',
    ourRepair: 'Our repair',
    knitCaption: 'A hole in knitwear, mended',
  },

  wedding: {
    title: 'Wedding & Formal Dress Alterations Geelong | Geelong Affordable Clothes Alteration',
    description:
      'Wedding dress, bridesmaid, formal and debutante dress alterations in Newtown, Geelong. Hems from $30 per layer, free quotes, no appointment needed.',
    h1: 'Wedding and formal alterations',
    lede: 'Wedding dresses, bridesmaid dresses, formal gowns and wedding suits, fitted at fair prices in our Newtown shop. Bring it in for a free quote. [No appointment needed.]',
    workTitle: 'What we alter',
    work: [
      ['Wedding dresses', 'Shorten the hem, take in or let out the bodice and adjust the straps.'],
      ['Bridesmaid dresses', 'Several dresses for one wedding, each fitted to its wearer.'],
      ['Formal and debutante dresses', 'Hems, waists and straps for school formals, debutante balls and evening events.'],
      ['Wedding suits', 'Jacket sleeves and body, and trousers shortened to sit right on the shoe.'],
    ],
    pricesTitle: 'Where prices start',
    note: 'Quotes are free. These are the list prices we start from. Dresses with lace, beading or many layers are quoted in store once we see them. A lined dress costs $5 less for the lining layer.',
    stepsTitle: 'Getting ready for the day',
    theDay: 'the day', // the chalk mark at the end of the drawn stitch
    steps: [
      ['Come in early', 'Bring your dress or suit in as soon as you have it, so there is time for a second fitting if needed.'],
      ['Bring your shoes', 'Wear or bring the shoes for the day. We pin the hem at the length you will actually wear.'],
      ['Try it on at pick-up', 'Try everything on when you collect it, so we can make any last small change.'],
    ],
    ctaTitle: 'Bring your dress in for a free quote',
    photoAlt: 'The hem of an ivory satin gown pinned to its new length, just above a pair of ivory heels, a pincushion behind them.',
    suitAlt: 'A charcoal suit jacket sleeve with its cuff turned up to a new length along a chalk line and pinned, a loose horn button and a seam ripper beside it.',
  },

  curtains: {
    title: 'Curtain Shortening, Cushion Covers & Custom Sewing Geelong | Geelong Affordable Clothes Alteration',
    description: (p) =>
      `Curtains shortened from $${p} per metre of width, tablecloths and flags hemmed, cushion covers repaired or made new, and custom sewing in Newtown, Geelong.`,
    h1: 'Curtains, cushions and custom sewing',
    lede: 'Curtains shortened, tablecloths and flags hemmed, cushion covers repaired or made new, and one-off sewing jobs. Walk in to our Newtown shop with what you have.',
    curtainsTitle: 'Curtains and flat fabric',
    example: (p) => `We price curtains by the width of the fabric, not the window. A curtain panel 2 metres wide costs $${p} to shorten.`,
    metre: (n) => `${n} m`, // the marks on the tape measure
    curtainAlt: 'An oatmeal linen curtain hanging from steel rings, its new hem marked with a chalk line and pins.',
    measure:
      'Before you come in, measure the length you want, from the top of the track or rod to where the curtain should end, and bring that number with the curtains.',
    lengthField: 'Length', // the empty field on the measuring docket
    pricesHidden: 'Curtain and fabric prices',
    cushionsTitle: 'Cushion covers',
    cushionsText: 'Bring the cover that needs fixing, or the cushion insert if you want a new cover made to fit it. We quote once we see it.',
    photoAlt: 'Cushion covers made in our shop, in striped fabric with tassel, fringe and pom-pom trims',
    photoCaption: 'Cushion covers we made, with tassel, fringe and pom-pom trims.',
    customTitle: 'Custom sewing',
    customText:
      'Have something in mind that is not on our list? Text us a photo or a sketch and what you need, and we will tell you whether we can make it and what it costs.',
  },

  privacy: {
    title: 'Privacy | Geelong Affordable Clothes Alteration',
    description: 'How this website counts visits with Google Analytics, and what it loads from Google.',
    h1: 'Privacy',
    lead: 'We cannot see who you are, and this website does not ask for your name, phone number or email address.',
    body: [
      'This website uses Google Analytics to count visits. It shows us totals only: how many people visit, which pages they read, which language they choose, roughly which area they are in and what kind of device they use. It also counts taps on the Call and Text buttons.',
      // {curly brackets} mark the link to Google's opt-out add-on (privacy.astro)
      'Google Analytics uses cookies to do this. You can block these cookies in your browser settings or with the Google Analytics {[opt-out] browser [add-on]}. The website works the same either way.',
      'This website also shows a Google Map and loads its fonts from Google. When a page loads, your browser contacts Google for these, so Google may receive your IP address and may set its own cookies. We do not see that information.',
    ],
    contact: (phone) => `Questions? Call or text us on ${phone}.`,
    // The empty docket beside the text, and the closing's heading.
    fields: ['Name', 'Phone', 'Email'],
    leftBlank: 'Left blank',
    visitTitle: 'Visit the shop',
  },
};
