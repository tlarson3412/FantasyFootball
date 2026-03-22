export const leagueMeta = {
  currentSeason: 2026,
  leagueName: 'League 2026',
  shortName: 'The League',
  tagline: 'Keeper windows stay open, title windows do not.',
  description:
    'A lightweight home base for league rules, keeper tracking, championship history, and commissioner notes.',
  commissioner: 'Commissioner Tyler',
  commissionerUpdate: {
    title: 'Pre-draft calendar is locked in',
    date: 'March 22, 2026',
    body:
      'Trade talks are live, keeper declarations are due one week before the draft, and the league vote passed on keeping the same payout structure for 2026.',
  },
  stats: [
    { label: 'Teams', value: '4', detail: 'Core league members returning' },
    { label: 'Keepers', value: '3', detail: 'Maximum players retained' },
    { label: 'Buy-In', value: '$100', detail: 'Winner-take-most format' },
    { label: 'Draft Date', value: 'Aug 29', detail: 'Saturday evening draft room' },
  ],
  quickLinks: [
    {
      title: 'Keepers',
      description: 'Track eligibility, remaining years, and roster carryovers for each team.',
      to: '/keepers',
    },
    {
      title: 'Rules',
      description: 'Reference scoring, roster, playoffs, trade deadline, and payout rules.',
      to: '/rules',
    },
    {
      title: 'History',
      description: 'Review prior champions, finalists, and season-defining players.',
      to: '/history',
    },
  ],
};
