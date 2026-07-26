export const POPUP_AVATAR_BUTTON = {
    PROFILE_MENU: {
        size: 40,
        showArrow: true,
        ariaLabel: "opening the user's menu",
        title: "opening the user's menu"
    },
    AVATAR_UPLOAD: {
        size: 55,
        showArrow: false,
        ariaLabel: "Change avatar",
        title: "Change avatar"
    },
    HEADER: {
        size: 40,
        showArrow: false,
        ariaLabel: "Profile",
        title: "Profile",
    }
} as const;

export type TPopupTrigger = typeof POPUP_AVATAR_BUTTON[keyof typeof POPUP_AVATAR_BUTTON];
