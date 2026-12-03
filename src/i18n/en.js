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
    holidays: 'We are closed on public holidays, and over Christmas from 24 December to 2 January.',
    more: 'Question not here? Call us, or text a photo of your item.',
  },

  home: {
    title: 'Clothes Alterations Geelong | Geelong Affordable Clothes Alteration, Newtown',
    description:
      'Fast, affordable clothes alterations in Newtown, Geelong. Most jobs ready within 24 hours, urgent jobs often in under an hour. Hems from $15. Walk in, no appointment needed.',
    h1: 'Clothes alterations in Geelong, done quickly and fairly priced.',
    sub: 'Hems, zips, waists, suits, dresses and curtains. Most jobs are ready within 24 hours. Walk in to our shop on Pakington Street in Newtown, no appointment needed.',
    note: (phone) => `Text a photo of your item and what you need to ${phone}. We reply with a price.`,
    docketLabel: 'Shop details',
    reviewCount: (n) => `from ${n} Google reviews`,
    facts: [
      ['Ready', 'Within 24 hours'],
      ['In a hurry', 'Often 15 min to 1 hour'],
      ['Walk in', 'No appointment needed'],
    ],
    pricesTitle: 'Prices you can see before you walk in',
    pricesText: 'These are our everyday prices. We confirm the final price when we see your garment, before any work starts.',
    pricesButton: 'See the full price list',
    highlights: [
      'Shorten pants and jeans',
      'Replace or repair a zip',
      'Shorten a dress',
      'Take in or let out a shirt',
      'Patches and small repairs',
      'Shorten suit jacket sleeves',
    ],
    fastTitle: 'Need it back fast?',
    fast: [
      ['24 hours', 'Most jobs are ready within 24 hours of drop-off.'],
      ['15 min to 1 hour', 'Urgent small jobs, like a pants hem or a button, are often done this fast.'],
    ],
    stepsTitle: 'How it works',
    steps: [
      ['Bring it in', 'Walk in any time we are open. No booking needed.'],
      ['We measure and pin', 'We check the fit with you and tell you the price before we start.'],
      ['Pick it up', 'Most jobs are ready within 24 hours. Need it sooner? Ask for the rush service.'],
    ],
    servicesTitle: 'What we alter',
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
    reviewsTitle: 'What customers say',
    reviewsCount: (n) => `from ${n} reviews on Google`,
    reviewsButton: 'Read all reviews on Google',
    reviewsNote: '',
    starsLabel: (r) => `${r} out of 5 stars`,
    googleReview: 'Google review',
    aboutTitle: 'A family business on Pakington Street',
    aboutText:
      'We are a family-run alterations shop in Newtown. Our seamstresses handle everything from a simple hem to a wedding dress, and we keep our prices fair so a good piece of clothing is always worth fixing.',
    logoAlt: 'Geelong Clothes Alteration logo',
    visitTitle: 'Visit the shop',
    parking: 'Plenty of street parking nearby.',
    mapTitle: 'Map showing our shop at 375 Pakington St, Newtown',
    faqTitle: 'Common questions',
    // Each answer gets d = { hem, phone, rush, address } from the data files.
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
  },

  wedding: {
    title: 'Wedding & Formal Dress Alterations Geelong | Geelong Affordable Clothes Alteration',
    description:
      'Wedding dress, bridesmaid, formal and debutante dress alterations in Newtown, Geelong. Hems from $30 per layer, free quotes, no appointment needed.',
    h1: 'Wedding and formal alterations',
    lede: 'Wedding dresses, bridesmaid dresses, formal gowns and wedding suits, fitted at fair prices in our Newtown shop. Bring it in for a free quote. No appointment needed.',
    workTitle: 'What we alter',
    work: [
      ['Wedding dresses', 'Shorten the hem, take in or let out the bodice and adjust the straps.'],
      ['Bridesmaid dresses', 'Several dresses for one wedding, each fitted to its wearer.'],
      ['Formal and debutante dresses', 'Hems, waists and straps for school formals, debutante balls and evening events.'],
      ['Wedding suits', 'Jacket sleeves and body, and trousers shortened to sit right on the shoe.'],
    ],
    pricesTitle: 'Where prices start',
    note: 'Dresses with lace, beading or many layers are quoted in store once we see them. A lined dress costs $5 less for the lining layer.',
    stepsTitle: 'Getting ready for the day',
    steps: [
      ['Come in early', 'Bring your dress or suit in as soon as you have it, so there is time for a second fitting if needed.'],
      ['Bring your shoes', 'Wear or bring the shoes for the day. We pin the hem at the length you will actually wear.'],
      ['Try it on at pick-up', 'Try everything on when you collect it, so we can make any last small change.'],
    ],
    ctaTitle: 'Bring your dress in for a free quote',
  },

  curtains: {
    title: 'Curtain Shortening, Cushion Covers & Custom Sewing Geelong | Geelong Affordable Clothes Alteration',
    description: (p) =>
      `Curtains shortened from $${p} per metre of width, tablecloths and flags hemmed, cushion covers repaired or made new, and custom sewing in Newtown, Geelong.`,
    h1: 'Curtains, cushions and custom sewing',
    lede: 'Curtains shortened, tablecloths and flags hemmed, cushion covers repaired or made new, and one-off sewing jobs. Walk in to our Newtown shop with what you have.',
    curtainsTitle: 'Curtains and flat fabric',
    example: (p) => `We price curtains by the width of the fabric, not the window. A curtain panel 2 metres wide costs $${p} to shorten.`,
    measure:
      'Before you come in, measure the length you want, from the top of the track or rod to where the curtain should end, and bring that number with the curtains.',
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
    description: 'How this website counts visits with Google Analytics.',
    h1: 'Privacy',
    body: [
      'This website uses Google Analytics to count visits. It shows us totals only: how many people visit, which pages they read, which language they choose, roughly which area they are in and what kind of device they use. It also counts taps on the Call and Text buttons.',
      'Google Analytics uses cookies to do this. We cannot see who you are, and this website does not ask for your name, phone number or email address.',
      'You can block these cookies in your browser settings or with the Google Analytics opt-out browser add-on. The website works the same either way.',
    ],
    contact: (phone) => `Questions? Call or text us on ${phone}.`,
  },
};
