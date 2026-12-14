// One entry per project. Optional fields are shown only when filled in.
export interface Project {
  id: string;
  title: string;
  tags: string;
  summary: string;
  note?: string;
  results?: { label: string; value: string }[];
  links: { label: string; href: string }[];
  status?: 'soon';
  // Which section of the Projects page the card sits in. Defaults to 'work'.
  section?: 'work' | 'analysis';
}

export const projects: Project[] = [
  {
    id: 'payflow',
    title: 'PayFlow Commerce Fraud Detection Model',
    tags: 'Machine learning · Fraud · SQL · Simulated data',
    summary:
      'An end-to-end fraud detection model built with XGBoost and SQL on a simulated dataset of more than 14,000 payment transactions. The write-up covers the data, the model and how it was evaluated.',
    note: 'All data in this project is synthetic, so every result below is an illustration, not real recovery.',
    results: [
      { label: 'Fraud recall (simulated data)', value: '74%' },
      { label: 'Weekend fraud rate (simulated data)', value: '13.79%' },
      { label: 'Projected quarterly savings (simulated data)', value: '~$143K' },
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/xgrantgamble/payflow-fraud-detection' }],
  },
  {
    id: 'compass',
    title: 'Compass',
    tags: 'Sports analytics · Newsletter · Python',
    summary:
      'A sports analytics newsletter and MLB stats tracker for bettors, fantasy players and casual fans, with rolling 7-, 14- and 28-day batting, starting-pitching and bullpen tables. It adds benchmarks, rank momentum and ERA–FIP context.',
    links: [
      { label: 'Read the newsletter', href: 'https://compassnewsletter.beehiiv.com/' },
      { label: 'GitHub', href: 'https://github.com/xgrantgamble/compassIssues' },
    ],
  },
  {
    id: 'mlb-predictions',
    title: '2027 MLB fantasy baseball predictions',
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
