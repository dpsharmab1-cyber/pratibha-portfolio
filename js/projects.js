/*
  PROJECTS — edit this file to change the cards and project pages.
  Portfolio 2027: five category cards.

  To show real work: put images in  assets/projects/<slug>/  and list them in
  `images`, e.g. images: ['assets/projects/social-media/01.webp', ...].
  While `images` is empty, the project page shows grain mood tiles instead.

  `icon`  → the art on the card   (a name from assets/img/, or a full path like assets/cards/x.svg)
  `hero`  → the big art at the top of the project page (same rule)
*/
window.PROJECTS = [
  {
    slug: 'social-media',
    name: 'Social Media',
    category: 'Posters · Ads · Banners',
    year: '2023 – 2026',
    role: 'Graphic & Social Media Designer',
    tools: ['Photoshop', 'Illustrator', 'Canva', 'Figma'],
    feeling: 'Joy',
    icon: 'assets/cards/social-media.svg',
    hero: 'assets/cards/social-media.svg',
    intro: 'Only social media work: posts, posters, ads and banners made to stop the scroll.',
    challenge: 'A feed gives a design about a second. Every post has to read at a glance and still look like the brand.',
    approach: 'Bold type, one clear message per post, and reusable templates so a brand looks the same across every platform.',
    outcome: 'Feed posts, festive posters, product ads and web banners for consumer and furniture brands.',
    deliverables: ['Feed posts', 'Posters', 'Ads', 'Banners', 'Story frames'],
    images: []
  },
  {
    slug: 'logofolio',
    name: 'Logofolio',
    category: 'Logo Design',
    year: '2023 – 2026',
    role: 'Logo Designer',
    tools: ['Illustrator', 'Corel Draw', 'Photoshop'],
    feeling: 'Insight',
    icon: 'assets/cards/logofolio.svg',
    hero: 'assets/cards/logofolio.svg',
    intro: 'A collection of logo marks, wordmarks and monograms.',
    challenge: 'A logo has to work everywhere: tiny on a phone, huge on a sign, in one colour or many.',
    approach: 'Sketch first, then build each mark on a grid, and test it small, large, light and dark before it is final.',
    outcome: 'Logo marks and wordmarks with their colour and mono versions.',
    deliverables: ['Logo marks', 'Wordmarks', 'Monograms', 'Mono & colour versions'],
    images: []
  },
  {
    slug: 'brand-guidelines',
    name: 'Brand Guidelines',
    category: 'Branding & Identity',
    year: '2023 – 2026',
    role: 'Brand Designer',
    tools: ['Illustrator', 'InDesign', 'Photoshop', 'Figma'],
    feeling: 'Love',
    icon: 'assets/cards/brand-guidelines.svg',
    hero: 'assets/cards/brand-guidelines.svg',
    intro: 'Full brand identities and the guideline books that keep them consistent.',
    challenge: 'A brand only works if everyone uses it the same way, from the printer to the social team.',
    approach: 'Logo, colour, type and imagery rules set out page by page, with clear do’s and don’ts and ready-to-use examples.',
    outcome: 'Brand identities with guideline documents, stationery and brand applications.',
    deliverables: ['Brand guidelines', 'Colour palette', 'Typography', 'Stationery', 'Brand applications'],
    images: []
  },
  {
    slug: 'ui-ux',
    name: 'UI / UX',
    category: 'Interface & Experience',
    year: '2023 – 2026',
    role: 'UI / UX Designer',
    tools: ['Figma', 'Illustrator', 'AI design tools'],
    feeling: 'Calm',
    icon: 'assets/cards/ui-ux.svg',
    hero: 'assets/cards/ui-ux.svg',
    intro: 'How an app or website works: research, user flows, wireframes and prototypes.',
    challenge: 'People should find what they need without thinking about the interface.',
    approach: 'Map the user’s journey, sketch flows and wireframes, then test a clickable prototype before the visual design.',
    outcome: 'User flows, wireframes, components and clickable prototypes.',
    deliverables: ['User flows', 'Wireframes', 'Design system', 'Prototypes'],
    images: []
  },
  {
    slug: 'screens',
    name: 'Screens',
    category: 'App & Web Screens',
    year: '2023 – 2026',
    role: 'UI Designer',
    tools: ['Figma', 'Photoshop', 'WordPress'],
    feeling: 'Balance',
    icon: 'assets/cards/screens.svg',
    hero: 'assets/cards/screens.svg',
    intro: 'Just screens: finished app and website designs, shown as they look on the device.',
    challenge: 'Each screen has to look polished on a phone, a tablet and a laptop.',
    approach: 'Final visual design on a shared grid and component set, checked at every screen size.',
    outcome: 'Final app and web screens ready for development.',
    deliverables: ['Mobile screens', 'Web pages', 'Tablet layouts', 'Dashboards'],
    images: []
  }
];
