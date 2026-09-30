import {TRepeatMode} from "@/shared/lib/store/reducers/playerSlice";
import repeatIconNone from "@/shared/assets/icons/player/icon-repeat-none.svg";
import repeatIconOne from "@/shared/assets/icons/player/icon-repeat-one.svg";
import repeatIconAll from "@/shared/assets/icons/player/icon-repeat-all.svg";
import originalQueueIcon from "@/shared/assets/icons/player/original-queue-icon.svg";
import shuffleQueueIcon from "@/shared/assets/icons/player/shuffle-queue-icon.svg";

export type TOrderMode = "originalQueue" | "shuffleQueue"

export interface IRepeatConfig {
    icon: string;
    next: TRepeatMode;
    label: string;
}

export interface IOrderConfig {
    icon: string;
    label: string;
}

export const REPEAT_CONFIG_SWITCH_BTN: Record<TRepeatMode, IRepeatConfig> = {
    none: {
        icon: repeatIconNone,
        next: "one",
        label: "The repeat is disabled",
    },
    one: {
        icon: repeatIconOne,
        next: "all",
        label: "Playlist repeat is enabled.",
    },
    all: {
        icon: repeatIconAll,
        next: "none",
        label: "The track-row is repeated.",
    }
}

export const ORDER_CONFIG_SWITCH_BTN: Record<TOrderMode, IOrderConfig> = {
    originalQueue: {
        icon: originalQueueIcon,
        label: "Play in succession",
    },
    shuffleQueue: {
        icon: shuffleQueueIcon,
        label: "Random order",
    },
}

export const PLAYER_FALLBACK_COLORS = [
    "hsl(30, 50.7%, 20%)",
    "hsl(0, 0%, 20%)",
    "hsl(204, 26.3%, 20%)",
    "hsl(210, 14.6%, 20%)",
    "hsl(209, 24.9%, 20%)",
    "hsl(60, 53.7%, 20%)",
    "hsl(264, 61.5%, 20%)",
    "hsl(0, 27%, 20%)",
    "hsl(192, 38.2%, 20%)",
    "hsl(35, 60.6%, 20%)",
    "hsl(187, 60.2%, 20%)",
    "hsl(180, 13.3%, 20%)",
    "hsl(240, 20%, 20%)",
    "hsl(90, 33.3%, 20%)",
    "hsl(0, 60%, 20%)",
    "hsl(0, 53.1%, 20%)",
    "hsl(19, 60.3%, 20%)",
    "hsl(35, 19.1%, 20%)",
    "hsl(38, 60.6%, 20%)",
    "hsl(20, 61%, 20%)",
    "hsl(0, 20%, 20%)",
    "hsl(322, 41.8%, 20%)",
    "hsl(355, 60.5%, 20%)",
    "hsl(60, 15.3%, 20%)"
] as const;

// Если сейчас none → следующий будет one
// Если сейчас one → следующий будет all
// Если сейчас all → следующий будет none