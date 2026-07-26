export const TOAST_TYPES_MESSAGE = {
    SUCCESS: "success",
    ERROR: "error",
    WARNING: "warning",
    INFO: "info",
} as const;

export type TTypeToastMessage = typeof  TOAST_TYPES_MESSAGE[keyof typeof TOAST_TYPES_MESSAGE];

export const TOAST_POSITION = {
    TOP_LEFT: "top-left",
    TOP_CENTER: "top-center",
    TOP_RIGHT: "top-right",
    BOTTOM_LEFT: "bottom-left",
    BOTTOM_CENTER: "bottom-center",
    BOTTOM_RIGHT: "bottom-right",
} as const;

export type TToastPosition = typeof TOAST_POSITION[keyof typeof TOAST_POSITION];