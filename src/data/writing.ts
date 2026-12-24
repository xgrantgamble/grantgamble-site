// TipRanks articles. Add new ones at the top. The Writing page shows the newest 12 (SHOW in writing.astro); older ones stay here for the count. `ticker` shows on the card tile; `date` is optional, month and year only (e.g. 'Dec 2026').
export interface Article { company: string; ticker: string; title: string; url: string; date?: string }

export const tipranks: Article[] = [
  { company: 'Marvell', ticker: 'MRVL', title: 'Marvell (MRVL) Is Growing Fast, but Investors Still Have Concerns', url: 'https://www.tipranks.com/news/article/marvell-mrvl-is-growing-fast-but-investors-still-have-concerns', date: 'Dec 2026' },
  { company: 'Snowflake', ticker: 'SNOW', title: "Snowflake (SNOW) Is One of AI's Clearest Software Winners", url: 'https://www.tipranks.com/news/article/snowflake-snow-is-one-of-ais-clearest-software-winners', date: 'Dec 2026' },
  { company: 'CrowdStrike', ticker: 'CRWD', title: 'CrowdStrike Stock (CRWD) Looks Too Expensive After Climbing More Than 500%', url: 'https://www.tipranks.com/news/article/crowdstrike-stock-crwd-looks-too-expensive-after-climbing-more-than-500', date: 'Dec 2026' },
  { company: 'AMD', ticker: 'AMD', title: "AMD's Blockbuster Q3 Report Is Getting Lost in the Pullback", url: 'https://www.tipranks.com/news/article/amds-blockbuster-q3-report-is-getting-lost-in-the-pullback', date: 'Nov 2026' },
  { company: 'Amazon', ticker: 'AMZN', title: "Amazon's (AMZN) Post-Earnings Rebound Creates an Interesting Buying Opportunity", url: 'https://www.tipranks.com/news/article/amazons-amzn-post-earnings-rebound-creates-an-interesting-buying-opportunity' },
  { company: 'Meta', ticker: 'META', title: 'Meta Stock Sell-Off Looks Like an Overreaction', url: 'https://www.tipranks.com/news/meta-stock-sell-off-looks-like-an-overreaction' },
  { company: 'Dell', ticker: 'DELL', title: 'Dell Stock (DELL) Can Keep Climbing as Demand Grows', url: 'https://www.tipranks.com/news/dell-stock-dell-can-keep-climbing-as-demand-grows' },
  { company: 'Broadcom', ticker: 'AVGO', title: "Broadcom Stock (AVGO) Is Down despite AI Growth. I'm Bullish", url: 'https://www.tipranks.com/news/broadcom-stock-avgo-is-down-despite-ai-growth-im-bullish' },
  { company: 'Salesforce', ticker: 'CRM', title: 'Salesforce (CRM) Still Has Room to Run after Earnings', url: 'https://www.tipranks.com/news/salesforce-crm-still-has-room-to-run-after-earnings' },
  { company: 'CoreWeave', ticker: 'CRWV', title: "CoreWeave's (CRWV) Backlog Doesn't Solve Its Debt Problem", url: 'https://www.tipranks.com/news/coreweaves-crwv-backlog-doesnt-solve-its-debt-problem' },
  { company: 'Shopify', ticker: 'SHOP', title: 'Shopify (SHOP) Is Cashing in on AI through Commerce', url: 'https://www.tipranks.com/news/shopify-shop-is-cashing-in-on-ai-through-commerce' },
  { company: 'Coinbase', ticker: 'COIN', title: 'Coinbase (COIN) Is Diversifying beyond Crypto Trading', url: 'https://www.tipranks.com/news/coinbase-coin-is-diversifying-beyond-crypto-trading' },
  { company: 'Alphabet', ticker: 'GOOGL', title: "Google Cloud's Growth Justifies Alphabet's AI Spending", url: 'https://www.tipranks.com/news/google-clouds-growth-justifies-alphabets-ai-spending' },
  { company: 'ServiceNow', ticker: 'NOW', title: 'ServiceNow (NOW) Is Building an AI Business for Enterprises', url: 'https://www.tipranks.com/news/servicenow-now-is-building-an-ai-business-for-enterprises' },
  { company: 'JPMorgan', ticker: 'JPM', title: "JPMorgan's (JPM) AI Advantage Positions the Bank for a $1T Market Cap", url: 'https://www.tipranks.com/news/jpmorgans-jpm-ai-advantage-positions-the-bank-for-a-1t-market-cap' },
  { company: 'Oracle', ticker: 'ORCL', title: "Oracle's (ORCL) AI Bet Seems Bigger than Its Balance Sheet", url: 'https://www.tipranks.com/news/oracles-orcl-ai-bet-is-bigger-than-its-balance-sheet' },
  { company: 'Palo Alto Networks', ticker: 'PANW', title: 'Palo Alto Networks (PANW) Is the Security Layer for AI', url: 'https://www.tipranks.com/news/palo-alto-networks-panw-is-the-security-layer-for-ai' },
  { company: 'Mastercard', ticker: 'MA', title: 'Mastercard (MA) Is Turning Cybersecurity into a Growth Driver', url: 'https://www.tipranks.com/news/mastercard-ma-is-turning-cybersecurity-into-a-growth-driver' },
  { company: 'Visa', ticker: 'V', title: 'Visa Is a Hidden Gem that Keeps Growing', url: 'https://www.tipranks.com/news/visa-is-a-hidden-gem-that-keeps-growing' },
];
