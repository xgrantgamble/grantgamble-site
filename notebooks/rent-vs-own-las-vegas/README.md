# Rent or buy in Las Vegas?

A month-by-month model that compares renting and investing in the S&P 500 against buying a typical Las Vegas home,
using current Zillow home values and rents and the latest 30-year mortgage rate. It then tests how fragile the answer is:
sensitivity grids, break-even points, a tax comparison, a "what if the renter doesn't invest everything" check, and
5,000 randomized return paths.

**[Open in Colab](https://colab.research.google.com/github/xgrantgamble/grantgamble-site/blob/main/notebooks/rent-vs-own-las-vegas/rent-vs-own-las-vegas.ipynb)**
or read the saved results on GitHub: [`rent-vs-own-las-vegas.ipynb`](rent-vs-own-las-vegas.ipynb)

## What it finds
- In the base case the renter ends 30 years about **$1.16M ahead in today's dollars before taxes, and about $974K after**.
- The owner only catches up if stocks return roughly **5% a year or less**, or home prices rise roughly **8.6% a year or more**
  (base case: 10% and 4%).
- The renter's lead does not depend on saving the monthly difference: with **none** of it invested the renter still leads by
  about $176K, because the down payment compounds faster in stocks than in the home.
- About **1 in 10** randomized return paths favor the owner, so this is a probable result, not a certain one.

## Data
| File | In this repo? | Source |
|---|---|---|
| `data/zhvi_las_vegas.csv` | Yes | Zillow Home Value Index, Las Vegas metro row only |
| `data/zori_las_vegas.csv` | Yes | Zillow Observed Rent Index, Las Vegas metro row only |
| `data/zillowState_zhvi.csv` | Yes | Zillow Home Value Index by state |
| `data/MORTGAGE30US.csv` | Yes | Freddie Mac 30-year fixed rate, via FRED |
| `data/cb_2023_us_state_20m.*` | Yes | U.S. Census Bureau 2023 cartographic boundary files (states, 1:20,000,000) |
| `data/redfin.csv` | **No** (optional) | Redfin Data Center, national existing home sales |

**Attribution.** Zillow data is free for public use with attribution to Zillow. Freddie Mac data is provided "as is" via
the Federal Reserve Bank of St. Louis (FRED). Census boundary files are free to use with acknowledgement of the U.S. Census
Bureau; they are meant for small-scale display only.

`redfin.csv` is not committed because Redfin's terms on redistributing its data are unclear. It is listed in
`data/.gitignore`. If you download it from the [Redfin Data Center](https://www.redfin.com/news/data-center/downloads/)
and save it as `data/redfin.csv` (monthly, with `PERIOD BEGIN` and `SEASONALLY ADJUSTED ANNUAL RATE` columns), the notebook adds a
home-sales panel next to the mortgage rate chart. Without it, everything else runs unchanged.

### Refreshing the data
Download the latest Zillow files (Las Vegas metro, `RegionID` 394775) and the FRED `MORTGAGE30US` series, replace the
files in `data/`, and re-run the notebook. The home price, rent and mortgage rate are read from the last row of each file.

## Running it
- **Colab:** open the link above and run all cells. The notebook clones this repo to get the data files.
- **Locally:** `pip install -r requirements.txt`, then run the notebook from this folder.

## Notes
- Dollars-only comparison: the non-financial side of owning and renting is not counted.
- Not modeled: the mortgage interest deduction, refinancing, HOA and utilities, moving costs, and annual taxes on dividends.
- The stock return (10%) is the most important assumption. The random-path volatilities (18% stocks, 5% homes) are
  stated assumptions, not sourced figures.
- This is an independent analysis for learning and discussion, not financial advice.
