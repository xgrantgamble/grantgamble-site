# 2027 MLB fantasy baseball predictions

A ridge regression model that predicts each player's 2027 ESPN head-to-head fantasy points from six seasons of
Baseball Savant data (2021-2026). The notebook backtests it against a "repeat last year" baseline, checks whether its
probabilities can be trusted, and ranks a 2027 top 100.

**[Open in Colab](https://colab.research.google.com/github/xgrantgamble/grantgamble-site/blob/main/notebooks/mlb-2027-predictions/mlb-2027-predictions.ipynb)**
or read the saved results on GitHub: [`mlb-2027-predictions.ipynb`](mlb-2027-predictions.ipynb)

## What it finds
- The model's average miss beats the baseline: **79 vs 92 points for batters, 89 vs 103 for pitchers**.
- Probabilities are well calibrated for most players but **too high for the top picks**, by about 48 points whether the
  player is a sleeper or an established star.
- 55 of the 2027 top 100 are sleepers (under 349 points in 2025).

## Data
| File | In this repo? | Notes |
|---|---|---|
| `data/teams_2027.csv` | Yes | 2027 teams for the players in the top 100, compiled by hand from NBC Sports, RotoWire, MLB.com, ESPN and Pitcherlist lists (late November 2026) |
| `data/injured_pitchers.csv` | Yes | Pitchers who opened each season injured, used as a model feature |
| `data/batters2126.csv` | **No** | Baseball Savant batter leaderboard export, 2021-2026, one row per player-season |
| `data/pitchers2126.csv` | **No** | Baseball Savant pitcher leaderboard export, 2021-2026, one row per player-season |

The two Savant files are not committed because MLB restricts redistributing its data (Baseball Savant is
© MLB Advanced Media, LP). They are listed in `data/.gitignore` so they are never committed by accident.

### Getting the Savant files
Export both leaderboards from [Baseball Savant](https://baseballsavant.mlb.com/) for 2021-2026 with one row per player
per season, and name them as above. The notebook checks that these columns are present and tells you which are missing.

- **Batters:** `last_name, first_name`, `player_id`, `year`, `player_age`, `pa`, `b_total_bases`, `b_rbi`, `r_run`,
  `r_total_stolen_base`, `walk`, `strikeout`, `k_percent`, `bb_percent`, `whiff_percent`, `sprint_speed`,
  `barrel_batted_rate`, `hard_hit_percent`, `xba`, `xslg`, `woba`, `xwoba`, `wobadiff`
- **Pitchers:** `last_name, first_name`, `player_id`, `year`, `player_age`, `p_formatted_ip`, `p_game`, `pa`, `hit`,
  `strikeout`, `walk`, `p_win`, `p_loss`, `p_hold`, `p_save`, `p_earned_run`, `k_percent`, `bb_percent`,
  `fastball_avg_speed`

## Running it
- **Colab:** open the link above and run all cells. When asked, upload `batters2126.csv` and `pitchers2126.csv`.
  The notebook clones this repo to get the two small files.
- **Locally:** put the two Savant files in `data/`, then run the notebook from this folder with
  `pip install -r requirements.txt` first.

## Notes
- Fantasy points use ESPN's head-to-head scoring. A season of 349+ points counts as a success.
- Results are from one backtest window (test seasons 2023-2025), so small differences should not be over-read.
- This is an independent analysis for learning and discussion, not betting or financial advice.
