// Flip to true in the launch commit. While false, every page carries noindex
// and robots.txt blocks crawlers, so the preview never competes with the live site.
export const INDEXABLE = true;

export const SITE = {
  name: 'Grant Gamble',
  url: 'https://grantgamble.io',
  email: 'grant@grantgamble.io',
  tagline: 'Financial Analyst & Data Strategy Professional',
  eyebrow: 'Finance · Data science · Analytics',
  intro:
    'I work where finance, data science and business strategy meet, and I\'m building toward FP&A. I\'ve built a three-statement financial model and a fraud detection model, I write stock analysis for TipRanks, and I analyze fraud and billing data at Bayside.',
  links: {
    linkedin: 'https://www.linkedin.com/in/xgrantgamble',
    github: 'https://github.com/xgrantgamble',
    x: 'https://x.com/xgrantgamble',
    tipranks: 'https://www.tipranks.com/news/author/grant-gamble',
    stratasight: 'https://stratasight.substack.com/',
    compass: 'https://compassnewsletter.beehiiv.com/',
  },
  // Optional: put an image in /public and set e.g. '/headshot.jpg' to show it on the homepage.
  headshot: '' as string,
};

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/projects/', label: 'Projects' },
  { href: '/writing/', label: 'Writing' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact' },
];
