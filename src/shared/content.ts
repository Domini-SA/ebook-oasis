/*
 * Todo o texto do site (en-US, USD, só cartão).
 * O Figma marca produto, título, preço, reembolso e autor como HIPÓTESE: receberam valores fictícios com tom final.
 * Procure por "FICTÍCIO" para revisar antes de publicar. Tom (03): frases curtas, sem culpa; nunca "cure", "fix" ou
 * "guaranteed" como promessa.
 */

export const PRICE = 'US$24'; // FICTÍCIO — preço HIPÓTESE no 09
export const PRICE_CENTS = 'US$24.00';
export const PRICE_A11Y = '24 US dollars';
export const PRODUCT = 'Fourteen Quiet Nights'; // FICTÍCIO — título HIPÓTESE no 09
export const PRODUCT_SUB = 'A 14-day plan for better wind-downs, real rest and less screen time';
export const BRAND = 'Ebook Oasis';
export const CONTACT = 'hello@ebookoasisstore.com'; // FICTÍCIO — e-mail de contato
export const REFUND_DAYS = 14; // FICTÍCIO — reembolso proposto no 09
export const SAMPLE_PDF = '/samples/night-03.pdf'; // FICTÍCIO — amostra-modelo, trocar pela página real do ebook

// Aviso obrigatório (03), no site e no ebook. Revisão jurídica pendente (09).
export const NOTICE =
  'This guide is educational and is not medical advice. It does not diagnose or treat any condition. If sleep problems persist, talk to a licensed health professional.';

export const nav = {
  brand: BRAND,
  links: [
    { href: '#plan', label: 'The plan' },
    { href: '#inside', label: 'What’s inside' },
    { href: '#sample', label: 'Sample' },
    { href: '#faq', label: 'FAQ' },
  ],
  library: { href: '/access', label: 'Access your library' },
  cta: 'Get the ebook',
  menu: 'Open menu',
  close: 'Close menu',
  skip: 'Skip to content',
};

export const ctaLabel = `Get the ebook · ${PRICE}`;
export const ctaMeta = ['One-time, card only.', `${REFUND_DAYS}-day refund.`];

export const hero = {
  title: ['The last', 'thing you', 'read tonight.'],
  body: `${PRODUCT} is a 14-day ebook plan: one small step each night, for better wind-downs, real rest and less screen time.`,
  bodyShort: 'A 14-day ebook plan: one small step each night, for better wind-downs, real rest and less screen time.',
  coverAlt: `The ${PRODUCT} ebook cover: an amber blind of fourteen slats.`,
  photoAlt: 'A bedside lamp with a linen shade glowing warm in a dark bedroom.',
};

export const plan = {
  eyebrow: 'The plan',
  title: ['Fourteen nights,', 'one slat at a time.'],
  body: 'Each night asks for one change you can keep. Read the night’s page, do the step, close the slat. By night 14 you have a wind-down that fits your life.',
  nights: [
    { n: 'Night 01', step: 'Pick a lights-down time and set a gentle reminder.' },
    { n: 'Night 07', step: 'The phone sleeps outside the bedroom.' },
    { n: 'Night 14', step: 'Keep the three steps that worked.' },
  ],
  count: '14',
  countLabel: 'nights. One slat closes each evening.',
  rulerLabel: 'Example: night 7 of 14',
};

export type Piece = { id: 'guide' | 'plan' | 'worksheet' | 'checklist'; title: string; format: string; sub: string };

export const inside = {
  eyebrow: 'What’s inside',
  title: 'Four pieces, one lamp.',
  pieces: [
    {
      id: 'guide',
      title: 'The Guide',
      format: 'PDF + EPUB',
      sub: 'why evenings run long and how to build a wind-down',
    },
    { id: 'plan', title: 'The 14-Night Plan', format: 'Print + phone PDF', sub: 'one page per night' },
    { id: 'worksheet', title: 'Screen Reset Worksheet', format: 'PDF', sub: 'where your evening screen time goes' },
    { id: 'checklist', title: 'Wind-Down Checklist', format: 'PDF', sub: 'one card for the bedside' },
  ] satisfies Piece[],
};

// A página de amostra (noite 03). FICTÍCIO até o conteúdo final do ebook.
export const sample = {
  eyebrow: 'Sample',
  title: ['Read a night', 'before you buy.'],
  body: 'Night 03 is free. Short on purpose: one idea, one step, one slat to close.',
  cta: 'Read Night 03 (free PDF)',
  photoAlt: 'Reading glasses resting on a small book on a made bed.',
  page: {
    label: 'Night 03 of 14',
    title: ['Dim the room', 'an hour early'],
    body: 'Bright light late in the evening can make it harder to feel ready for bed. Tonight, an hour before your lights-down time, switch to one or two lamps and leave the big light off.',
    step: 'Tonight’s step: lamps only, from one hour before bed.',
  },
};

export const forYou = {
  title: ['Made for evenings', 'that end on a screen.'],
  photoAlt: 'Two candles burning in a dark room.',
  on: {
    label: 'Lights on · for you if',
    items: [
      'Your evenings end scrolling, and you want a calmer routine.',
      'You like small, concrete steps more than big promises.',
      'You want something to print or keep on your phone.',
    ],
  },
  off: {
    label: 'Lights off · not for you if',
    items: [
      'You have ongoing sleep problems or a sleep disorder. Please talk to a licensed health professional first.',
      'You want a quick fix or a guaranteed result. This is a plan you practise.',
    ],
  },
};

export const pricing = {
  eyebrow: 'One-time payment',
  meta: `Card only, via 2thx · ${REFUND_DAYS}-day refund`,
  body: 'The Guide, the 14-Night Plan, the Wind-Down Checklist and the Screen Reset Worksheet. Yours to re-download any time from your library.',
  refund: `${REFUND_DAYS}-day refund. If the plan is not for you, email ${CONTACT} within ${REFUND_DAYS} days and we refund the full ${PRICE} to your card.`,
};

export const faq = {
  eyebrow: 'FAQ',
  title: ['Questions', 'before bed.'],
  rulerLabel: 'All 14 nights',
  unsure: `Still unsure? Write to ${CONTACT}.`,
  photoAlt: 'An open book on a table beside a candle lantern and an alarm clock, late in the evening.',
  items: [
    {
      q: 'Is this medical advice?',
      a: 'No. The guide is educational and does not diagnose or treat any condition. If sleep problems persist, talk to a licensed health professional.',
    },
    {
      q: 'What format is it?',
      a: 'The Guide comes as PDF and EPUB. The 14-Night Plan is a printable PDF plus a phone version with one page per night. The checklist and the worksheet are PDFs.',
    },
    {
      q: 'How do I get it after paying?',
      a: 'Right after payment you land on a page with a link to your library. We also email your receipt and a sign-in link. No account, no password.',
    },
    {
      q: 'Can I pay with PayPal?',
      a: 'Not for now. Checkout is card only, in US dollars, on a secure page hosted by 2thx.',
    },
    {
      q: 'What if it isn’t for me?',
      a: `Email ${CONTACT} within ${REFUND_DAYS} days and we refund the full ${PRICE} to your card. No questions asked.`,
    },
  ],
};

export const footer = {
  tagline: `${PRODUCT}, a 14-day ebook plan.`,
  order: {
    title: 'Your order',
    links: [
      { href: '/access', label: 'Access your library' },
      { href: '/refund', label: `Refund policy (${REFUND_DAYS} days)` },
    ],
    contact: `Contact: ${CONTACT}`,
  },
  legal: {
    title: 'Legal',
    links: [
      { href: '/terms', label: 'Terms of sale' },
      { href: '/privacy', label: 'Privacy' },
      { href: '/health-notice', label: 'Health notice' },
    ],
  },
  copyright: '© 2026 Ebook Oasis. Payments are processed securely by 2thx. Prices in USD.',
};

export const stickyBar = { cta: ctaLabel, meta: `Card only · ${REFUND_DAYS}-day refund` };

export const checkout = {
  back: `← ${BRAND}`,
  summaryToggle: 'Order summary',
  itemSub: 'Ebook + 14-night plan · digital download',
  subtotal: 'Subtotal',
  tax: 'Tax',
  taxValue: 'US$0.00',
  total: 'Total due today',
  sold: `Sold by ${BRAND}. One-time payment in USD, card only. ${REFUND_DAYS}-day refund by email.`,
  title: 'Pay with card',
  body: 'You enter your card on the next page, a secure checkout hosted by 2thx. Your receipt and library link go to the email you type there.',
  pay: `Pay ${PRICE_CENTS}`,
  retry: `Try again · ${PRICE_CENTS}`,
  processing: 'Processing payment…',
  secure: `Secure checkout hosted by 2thx. Card details never touch ${BRAND}.`,
  terms: ['By paying you agree to the ', 'terms of sale', ' and the ', 'refund policy', '.'],
  network: {
    title: 'We couldn’t reach the payment server.',
    body: 'You have not been charged. Check your connection and try again.',
  },
  declined: {
    title: 'Your card was declined.',
    body: 'No money was taken. Try another card, or ask your bank why it was declined.',
  },
};

export const thanks = {
  eyebrow: `Payment complete · ${PRICE_CENTS}`,
  title: ['Thank you.', 'Night 01 starts', 'tonight.'],
  body: 'Your receipt and a link to your library are on their way to the email you used at checkout. Your files are ready now.',
  order: (ref: string) => `Order ${ref}`,
  cta: 'Open your library',
  step: 'Tonight’s step: pick one lights-down time and set a gentle reminder for it.',
  rulerLabel: 'Night 1 of 14',
  none: {
    eyebrow: 'No order found',
    title: 'We couldn’t find this order.',
    body: 'If you just paid, check your email for the receipt, or open your library with the email you used at checkout.',
    cta: 'Back to the home page',
  },
};

export type LibraryItem = { title: string; format: string };

export const access = {
  eyebrow: 'Your library',
  signIn: {
    title: 'Open your library',
    body: 'Enter the email you used at checkout. We send a one-time sign-in link, no password needed.',
    label: 'Email used at checkout',
    placeholder: 'you@example.com',
    hint: 'The link works for 30 minutes.',
    submit: 'Send my sign-in link',
    sending: 'Sending…',
    error: 'Enter the email you used at checkout, like you@example.com.',
    help: `Can’t find your email? Write to ${CONTACT} with your receipt and we’ll help.`,
  },
  sent: {
    title: 'Check your inbox.',
    body: (email: string) => `If ${email} has a purchase, a sign-in link is on its way. It works for 30 minutes.`,
    demo: 'Open the demo link',
    other: 'Use a different email',
  },
  expired: {
    title: 'That link has gone to sleep.',
    body: 'Sign-in links work for 30 minutes. Ask for a new one; your purchase is safe.',
    cta: 'Send me a new link',
  },
  empty: {
    title: 'Your payment is being confirmed.',
    body: 'This usually takes under a minute. This page checks again by itself.',
    checking: 'Checking again in a few seconds…',
  },
  library: {
    title: PRODUCT,
    bought: 'Bought on Nov 9, 2026 · download as often as you like.', // FICTÍCIO — data de demonstração
    signOut: 'Sign out',
    preparingNote:
      'We’re preparing your files with your email on each page. This usually takes under a minute, and this page updates by itself.',
    preparing: 'Preparing your file…',
    download: 'Download',
    downloading: 'Starting…',
    ready: 'Downloaded',
    failed: 'No connection. Try again',
    items: [
      { title: 'The Guide', format: 'PDF + EPUB' },
      { title: 'The 14-Night Plan', format: 'Print + phone PDF' },
      { title: 'Wind-Down Checklist', format: 'PDF' },
      { title: 'Screen Reset Worksheet', format: 'PDF' },
    ] satisfies LibraryItem[],
    rulerTitle: 'Your 14 nights',
    rulerNote:
      'Open the plan each evening and close one slat. Nothing is tracked here; the ruler is a reminder of the rhythm.',
  },
};

export const notFound = {
  eyebrow: '404 · Page not found',
  title: ['This page has', 'gone to sleep.'],
  body: 'The link may be old or mistyped. Everything you bought is still in your library.',
  home: 'Back to the home page',
  library: 'Open your library',
};

export const ruler = { label: (n: number) => `Night ${n} of 14` };

type LegalDoc = { eyebrow: string; title: string; updated: string; sections: { h: string; p: string }[] };

const UPDATED = 'Last updated November 9, 2026';

// FICTÍCIO — textos legais-modelo. O 09 pede revisão jurídica do aviso de saúde e revisão do conteúdo por profissional.
export const legal: Record<string, LegalDoc> = {
  '/terms': {
    eyebrow: 'Terms of sale',
    title: 'Terms of sale and use',
    updated: UPDATED,
    sections: [
      {
        h: 'What you are buying',
        p: `${PRODUCT} is a digital product: a guide, a 14-night plan, a checklist and a worksheet, delivered through your online library.`,
      },
      {
        h: 'Personal license',
        p: 'Your purchase gives you a personal, non-transferable license. Please don’t resell or republish the files.',
      },
      { h: 'Educational content', p: NOTICE },
      {
        h: 'Payments',
        p: 'Payments are processed by 2thx in US dollars, by card only. We never receive or store your card number.',
      },
      { h: 'Contact', p: `Questions about these terms: ${CONTACT}.` },
    ],
  },
  '/privacy': {
    eyebrow: 'Privacy',
    title: 'Privacy policy',
    updated: UPDATED,
    sections: [
      {
        h: 'What we collect',
        p: 'Your email, to deliver the files and send your receipt. Card details stay with our payment processor, 2thx.',
      },
      {
        h: 'No sleep data',
        p: 'The plan and the worksheet are files on your device. Nothing you write in them is sent to us, and the library does not track your nights.',
      },
      {
        h: 'Cookies',
        p: 'We use only what the site needs to work. Non-essential cookies stay off unless you turn them on.',
      },
      { h: 'Your rights', p: `Ask for a copy of your data or for its deletion at any time: ${CONTACT}.` },
    ],
  },
  '/refund': {
    eyebrow: 'Refund',
    title: `${REFUND_DAYS}-day refund, no questions asked`,
    updated: UPDATED,
    sections: [
      {
        h: 'How it works',
        p: `Email ${CONTACT} within ${REFUND_DAYS} days of purchase, from the email you used at checkout.`,
      },
      { h: 'No interview', p: 'We don’t ask why. You get a confirmation within two business days.' },
      {
        h: 'Back to your card',
        p: `The full ${PRICE} goes back to the same card. It can take 5 to 10 business days to appear.`,
      },
    ],
  },
  '/health-notice': {
    eyebrow: 'Health notice',
    title: 'A plan to wind down, not a treatment',
    updated: UPDATED,
    sections: [
      { h: 'Educational only', p: NOTICE },
      {
        h: 'No diagnosis',
        p: 'Nothing on this site or in the files can tell you whether you have insomnia, a sleep disorder or any other condition.',
      },
      {
        h: 'No promised results',
        p: 'We don’t promise better sleep by any date. Results vary from person to person.',
      },
      {
        h: 'When to talk to a professional',
        p: 'If you often struggle to fall or stay asleep, feel very sleepy during the day, snore loudly or stop breathing in your sleep, talk to a doctor or another licensed health professional.',
      },
    ],
  },
};
