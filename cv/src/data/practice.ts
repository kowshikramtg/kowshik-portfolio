/**
 * Problem-solving statistics, read from the platforms' public APIs on
 * 25 Dec 2026. A dated snapshot, not live, so the site has no runtime
 * dependency on third-party services. Profile links are intentionally absent.
 * Codeforces "solved" is the count of distinct problems with an accepted
 * submission in the public submission list.
 */
export const PRACTICE_CHECKED = "2026-12-25";

export const LEETCODE = {
  solved: 445,
  difficulty: [
    { label: "Easy", count: 152 },
    { label: "Medium", count: 235 },
    { label: "Hard", count: 58 },
  ],
  contestRating: 1393,
  contests: 21,
} as const;

export const CODEFORCES = {
  rating: 1048,
  maxRating: 1048,
  rank: "Newbie",
  solved: 27,
  contests: 5,
} as const;
