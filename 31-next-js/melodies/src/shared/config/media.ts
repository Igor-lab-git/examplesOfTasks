export const BREAKPOINTS = {
    DESKTOP: '(min-width: 1024.98px)',
    LAPTOP: '(max-width: 1024.98px)',
    TABLET: '(max-width: 769.98px)',
    MOBILE: '(max-width: 640.98px)',
    MOBILE_S: '(max-width: 390.98px)',
} as const;

export type TBreakpointKey = keyof typeof BREAKPOINTS;