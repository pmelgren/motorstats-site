// Config for the stats tables on the stats page and entry pages.
// Tab definitions, ID columns, and column hover tooltips.
// Loaded by layouts/_partials/stats_table.html.

const STATS_TABS = {
  Summary:  { columns: ['R','FP','QP','W','Poles','PG','eqLaps','LL','eqLL','ARP','eqARP','DNF','Pts'], defaultSort: { column: 'Pts', direction: 'desc' } },
  Standard: { columns: ['R','Laps','SP','FP','ARP','PG','LL','DNF','W','POD','T10','Pts'], defaultSort: { column: 'Pts', direction: 'desc' } },
  Advanced: { columns: ['eqLaps','ARP','eqARP','LL','eqLL','PG','faPG','DNF','DNFm','DNFc','nGap','Qual+','zPace'], defaultSort: { column: 'eqARP', direction: 'asc' } },
  Qualifying: { columns: ['QP','Poles','F6','F12','vsTeam','nGap','Qual+','zPace'], defaultSort: { column: 'QP', direction: 'asc' } }
};
const STATS_TAB_KEYS = Object.keys(STATS_TABS);

// Columns that lead the table and are never treated as metrics
const STATS_ID_COLUMNS = ['Driver', 'Car', 'Team', 'Eng', 'Season', 'Series'];

const COLUMN_TOOLTIPS = {
  R: 'R: Total Races',
  Laps: 'Laps: Total Laps Completed ',
  LL: 'LL: Total Laps Led',
  SP: 'SP: Average Starting Position',
  QP: 'QP: Average Qualifying Position',
  FP: 'FP: Average Finishing Position',
  Poles: 'Count of Times Ranked First in Qualifying',
  ARP: 'ARP: Average Running Position',
  PG: 'PG: Average Positions Gained',
  DNF: 'DNF: Did Not Finish Count',
  pDNF: 'pDNF: Average position at the time of DNF',
  W: 'W: Race Wins',
  POD: 'POD: Podiums (Top 3 Finishes)',
  T10: 'T10: Top-10 Finishes',
  Pts: 'Pts: Championship Points',
  eqLaps: 'eqLaps: Track-equalized Laps Completed',
  eqLL: 'eqLL: Track-equalized Laps Led',
  eqARP: 'eqARP: Track-equalized Average Running Position',
  faPG: 'faPG: Finisher-adjusted Positions Gained',
  DNFm: 'DNFm: Mechanical DNFs',
  DNFc: 'DNFc: Contact DNFs',
  F6: 'F6: Top 6 Qualifying Performances (Includes Ovals)',
  F12: 'F12: Top 12 Qualifying Performances (Includes Ovals)',
  vsTeam: 'vsTeam: Win % vs Teammates in Qualifying',
  nGap: 'nGap: Average Gap to leader (normalized by session)',
  'Qual+': 'Qual+: Qualifying Performance, 100 is Median',
  zPace: 'Qualifying Pace as a Z score'
};
