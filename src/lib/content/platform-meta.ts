export const MECHANISM_COUNT = 60;
export const CASE_COUNT = 36;
export const PRACTICE_MODE_COUNT = 6;
export const LEARNING_PATH_COUNT = 6;
export const LEARNING_LEVEL_COUNT = 4;

export function platformStatLine(mechanismCount: number, caseCount: number) {
  return `${mechanismCount} mechanisms · ${caseCount} fictional cases · ${PRACTICE_MODE_COUNT} practice modes · ${LEARNING_PATH_COUNT} learning paths`;
}

export const PLATFORM_STAT_LINE = platformStatLine(MECHANISM_COUNT, CASE_COUNT);
