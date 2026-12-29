import type { ImageMetadata } from 'astro';
import payflowImg from '../assets/projects/payflow-fraud-dashboard.png';
import compassImg from '../assets/projects/compass.png';
import mlbImg from '../assets/projects/mlb-predictions.png';
import housingImg from '../assets/projects/rent-vs-own.png';

// One entry per project. Optional fields are shown only when filled in.
export interface Project {
  id: string;
  title: string;
  tags: string;
  summary: string;
  note?: string;
  // Optional picture shown beside the title and summary. Alt text is required with it.
  image?: { src: ImageMetadata; alt: string };
  results?: { label: string; value: string }[];
  links: { label: string; href: string }[];
  status?: 'soon';
  // Which section of the Projects page the card sits in. Defaults to 'work'.
  section?: 'work' | 'analysis';
}

export const projects: Project[] = [
  {
    id: 'payflow',
    title: 'PayFlow Commerce Fraud Detection and Financial Model',
    image: { src: payflowImg, alt: 'Power BI dashboard titled Fraud & Risk Analysis, showing model accuracy, fraud missed, false positive cost, a fraud-by-category bar chart and a confusion matrix, all from simulated data' },
    tags: 'Machine learning · Fraud · SQL · Excel · Power BI · Simulated data',
    summary:
      'An end-to-end fraud detection model built with XGBoost and SQL on a simulated dataset of more than 14,000 payment transactions. The write-up covers the data, the model and how it was evaluated. The repo also holds a linked three-statement Excel model (income statement, balance sheet and cash flow) with budget-vs-actual variance analysis and a Q1 2025 forecast, and a two-page Power BI report.',
    note: 'All data in this project is synthetic, so every result below, and every figure in the Excel model, is an illustration, not real recovery. Results are from the held-out test set. The dashboard image shows full-dataset results, which include the transactions the model trained on, so its recall and savings figures are higher.',
    results: [
      { label: 'Fraud recall, held-out test set (simulated data)', value: '41%' },
      { label: 'Weekend fraud rate (simulated data)', value: '13.79%' },
      { label: 'Projected quarterly savings (simulated data)', value: '~$143K' },
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/xgrantgamble/payflow-fraud-detection' }],
  },
  {
    id: 'compass',
    title: 'Compass',
    image: { src: compassImg, alt: 'Compass logo' },
    tags: 'Sports analytics · Newsletter · Python · Postgres',
    summary:
      'Game recaps and stat trackers for MLB, NFL, NBA and NHL, built for bettors, fantasy players and casual fans. Python picks the teams and computes every number, Claude writes the short blurbs, and each blurb is fact-checked before it is published. The editions include rolling team tables and injury logs, and the web app keeps a season archive for each sport.',
    links: [
      { label: 'Read the newsletter', href: 'https://compassnewsletter.beehiiv.com/' },
      { label: 'Browse the editions', href: 'https://compassissues-production.up.railway.app/' },
      { label: 'NFL stats tracker', href: 'https://tracker-web-production-140c6150.up.railway.app/nfl' },
      { label: 'GitHub', href: 'https://github.com/xgrantgamble/compassIssues' },
    ],
  },
  {
    id: 'mlb-predictions',
    title: '2027 MLB fantasy baseball predictions',
    image: { src: mlbImg, alt: 'Bar chart of average miss in fantasy points: model 79 vs repeat-last-year 92 for batters, and 89 vs 103 for pitchers' },
    tags: 'Python · scikit-learn · Jupyter · Colab',
    summary:
      'A ridge regression model that predicts 2027 fantasy baseball points from six seasons of Baseball Savant data. It is backtested against a repeat-last-year baseline, checked for calibration, and used to rank a 2027 top 100. The write-up shows where the model is overconfident, not just where it works.',
    results: [
      { label: 'Batters: average miss, model vs baseline', value: '79 vs 92 pts' },
      { label: 'Pitchers: average miss, model vs baseline', value: '89 vs 103 pts' },
      { label: 'Over-projection of top picks', value: '~48 pts' },
    ],
    links: [
      { label: 'Open in Colab', href: 'https://colab.research.google.com/github/xgrantgamble/grantgamble-site/blob/main/notebooks/mlb-2027-predictions/mlb-2027-predictions.ipynb' },
      { label: 'View on GitHub', href: 'https://github.com/xgrantgamble/grantgamble-site/tree/main/notebooks/mlb-2027-predictions' },
    ],
    section: 'analysis',
  },
  {
    id: 'las-vegas-housing',
    title: 'Rent or buy in Las Vegas?',
    image: { src: housingImg, alt: 'Line chart of net worth over 30 years in today\'s dollars: renting and investing reaches $1.72 million, owning reaches $556 thousand' },
    tags: 'Python · Jupyter · Colab',
    summary:
      'A month-by-month model that compares renting and investing against buying a typical Las Vegas home, using current Zillow home values and rents and the latest mortgage rate. It then tests how fragile the answer is with sensitivity grids, break-even points, a tax comparison and 5,000 randomized return paths.',
    results: [
      { label: 'Renter lead after 30 years (today\'s $, before tax)', value: '$1.16M' },
      { label: 'Stock return where owning catches up', value: '~5%/yr' },
      { label: 'Random paths where the owner wins', value: '~1 in 10' },
    ],
    links: [
      { label: 'Open in Colab', href: 'https://colab.research.google.com/github/xgrantgamble/grantgamble-site/blob/main/notebooks/rent-vs-own-las-vegas/rent-vs-own-las-vegas.ipynb' },
      { label: 'View on GitHub', href: 'https://github.com/xgrantgamble/grantgamble-site/tree/main/notebooks/rent-vs-own-las-vegas' },
    ],
    section: 'analysis',
  },
];
