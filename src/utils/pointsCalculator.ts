/**
 * Calculates daily points based on the current day of the season
 * 
 * Rules:
 * - Day 1 of season: 2 points
 * - Day 2 of season: 3 points
 * - Day 3+: 100% of day before previous + 60% of previous day
 * - Round the total points
 * - If > 1000, display in "K" format
 */

interface SeasonInfo {
  name: string;
  startMonth: number;
  startDay: number;
}

const SEASONS: SeasonInfo[] = [
  { name: 'spring', startMonth: 3, startDay: 1 }, // March 1
  { name: 'summer', startMonth: 6, startDay: 1 }, // June 1
  { name: 'autumn', startMonth: 9, startDay: 1 }, // September 1
  { name: 'winter', startMonth: 12, startDay: 1 }, // December 1
];

/**
 * Gets the current season and day of season
 */
function getCurrentSeasonInfo(): { season: string; dayOfSeason: number } {
  const now = new Date();
  const currentMonth = now.getMonth() + 1; // 1-12
  const currentDay = now.getDate();
  const currentYear = now.getFullYear();

  // Find current season (handle year transitions)
  let currentSeason = SEASONS[SEASONS.length - 1]; // Default to winter
  let seasonYear = currentYear;

  // Check if we're in Jan/Feb (winter from previous year)
  if (currentMonth < 3) {
    currentSeason = SEASONS[SEASONS.length - 1]; // Winter
    seasonYear = currentYear - 1; // Winter started in previous year
  } else {
    // Find the most recent season start
    for (let i = SEASONS.length - 1; i >= 0; i--) {
      const season = SEASONS[i];
      if (
        currentMonth > season.startMonth ||
        (currentMonth === season.startMonth && currentDay >= season.startDay)
      ) {
        currentSeason = season;
        break;
      }
    }
  }

  // Calculate day of season
  const seasonStart = new Date(seasonYear, currentSeason.startMonth - 1, currentSeason.startDay);
  const daysDiff = Math.floor((now.getTime() - seasonStart.getTime()) / (1000 * 60 * 60 * 24));
  const dayOfSeason = daysDiff + 1; // Day 1 is the first day

  return {
    season: currentSeason.name,
    dayOfSeason,
  };
}

/**
 * Calculates points for a given day of season
 */
function calculatePointsForDay(day: number): number {
  if (day === 1) {
    return 2;
  }
  if (day === 2) {
    return 3;
  }

  // Day 3+: 100% of day before previous + 60% of previous day
  const dayBeforePrevious = calculatePointsForDay(day - 2);
  const previousDay = calculatePointsForDay(day - 1);

  return Math.round(dayBeforePrevious + 0.6 * previousDay);
}

/**
 * Gets today's points and formats them
 */
export function getTodayPoints(): string {
  const { dayOfSeason } = getCurrentSeasonInfo();
  const points = calculatePointsForDay(dayOfSeason);

  if (points > 1000) {
    const pointsInK = Math.round(points / 1000);
    return `${pointsInK}K`;
  }

  return points.toString();
}

