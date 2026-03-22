export const rulesSections = [
  {
    id: 'scoring',
    title: 'Scoring',
    summary: 'Balanced half-PPR format with strong bonuses for high-yardage games.',
    items: [
      'Passing touchdowns are worth 4 points and interceptions are minus 2.',
      'Rushing and receiving touchdowns are worth 6 points.',
      'Receptions are worth 0.5 points each.',
      '100 rushing or receiving yards earns a 3-point bonus.',
      '300 passing yards earns a 3-point bonus.',
      'Field goals under 40 yards are worth 3, while 40-plus are worth 4.',
    ],
  },
  {
    id: 'roster',
    title: 'Roster Setup',
    summary: 'Starting lineups stay shallow enough for strong waivers but deep enough to reward roster building.',
    items: [
      'Starting lineup: 1 QB, 2 RB, 2 WR, 1 TE, 1 FLEX, 1 D/ST, 1 K.',
      'Bench: 6 spots.',
      'IR: 1 spot reserved for league-host eligible injured players.',
      'Waivers process daily with free agency opening after the weekly run clears.',
    ],
  },
  {
    id: 'keepers',
    title: 'Keeper Rules',
    summary: 'Managers can retain a small core but must manage their player windows carefully.',
    items: [
      'Each team may keep up to 3 players per season.',
      'A player can only be kept if they were rostered at the end of the previous season.',
      'Each retained player loses one keeper year at the start of a new season.',
      'When a player reaches 0 years remaining, they must re-enter the draft pool.',
      'Players traded midseason carry their keeper status and remaining years to the acquiring team.',
      'Keeper declarations are due 7 days before the draft.',
    ],
  },
  {
    id: 'trade-deadline',
    title: 'Trade Deadline',
    summary: 'The deadline is early enough to prevent playoff rental behavior but late enough for contenders to buy.',
    items: [
      'Trades lock at the conclusion of Week 11 games.',
      'All trades are subject to standard league review but vetoes require clear evidence of collusion.',
      'Future keeper value can be discussed in trades, but draft pick trading is not used in this format.',
    ],
  },
  {
    id: 'playoffs',
    title: 'Playoffs',
    summary: 'The regular season matters, but four teams still get a path to the title.',
    items: [
      'Top 4 teams by record qualify for the playoffs.',
      'The regular-season champion receives the first seed and chooses draft position first the next year.',
      'Semifinals are single elimination in Week 15.',
      'The title game is played in Week 16.',
      'Total points serve as the first tiebreaker for seeding.',
    ],
  },
  {
    id: 'payouts',
    title: 'Payouts',
    summary: 'Simple payout structure that rewards both dominance and reaching the final.',
    items: [
      'League champion: 70% of the prize pool.',
      'Runner-up: 20% of the prize pool.',
      'Regular-season points leader: 10% of the prize pool.',
      'Buy-in is due before kickoff of Week 1.',
    ],
  },
];
