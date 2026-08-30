// MOCK DATA — placeholder reviews tied to src/data/pros.js by `proId`. Not
// real customers or real reviews. Uses `daysAgo` instead of a fixed date, per
// the fix documented in spec/composition-map.md (a fixed 2024 date next to a
// "top pro" badge would visibly contradict recent activity as today's date
// moves forward). Every entry is flagged `mock: true`.
export const reviews = [
  { id: 1, proId: 1, author: "Grace P.",   initials: "GP", stars: 5, daysAgo: 6,  text: "Sofia's crew is fast and thorough. Same two people every week, so I never have to explain the house again.", mock: true },
  { id: 2, proId: 1, author: "Ibrahim K.", initials: "IK", stars: 5, daysAgo: 19, text: "Move-out clean got us our full deposit back. Worth every dollar.", mock: true },
  { id: 3, proId: 2, author: "Wendy S.",   initials: "WS", stars: 5, daysAgo: 9,  text: "Windows haven't looked this good since we moved in. Marcus was on time and left zero streaks.", mock: true },
  { id: 4, proId: 2, author: "Noah T.",    initials: "NT", stars: 4, daysAgo: 27, text: "Good gutter cleaning, took a little longer than quoted but the work was solid.", mock: true },
  { id: 5, proId: 3, author: "Diane R.",   initials: "DR", stars: 5, daysAgo: 14, text: "Ana's team handles our office every night. Never had a complaint from staff.", mock: true },
  { id: 6, proId: 4, author: "Felix M.",   initials: "FM", stars: 5, daysAgo: 22, text: "Solar output jumped noticeably after the clean. Should have done this a year ago.", mock: true },
  { id: 7, proId: 5, author: "Renee A.",   initials: "RA", stars: 4, daysAgo: 4,  text: "Fast turnover between guests. One small miss on the kitchen but she fixed it same day.", mock: true },
  { id: 8, proId: 6, author: "Oscar D.",   initials: "OD", stars: 5, daysAgo: 31, text: "Carlos showed up within the hour after a pipe burst. Dried everything out before mold set in.", mock: true },
  { id: 9, proId: 7, author: "Ivy N.",     initials: "IN", stars: 5, daysAgo: 11, text: "Turned our garage from storage nightmare to actually usable in one afternoon.", mock: true },
  { id: 10, proId: 8, author: "Property mgr. L.", initials: "PL", stars: 5, daysAgo: 40, text: "One invoice for three buildings and it's never late. Easiest vendor relationship we have.", mock: true },
];
