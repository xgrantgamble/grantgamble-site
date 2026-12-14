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
    title: 'Las Vegas housing analysis',
    tags: 'Python · Jupyter',
    summary:
      'An independent analysis of Las Vegas housing data, written up as a short case study: the question, the data, the method and what it found.',
    links: [],
    status: 'soon',
    section: 'analysis',
  },
];
