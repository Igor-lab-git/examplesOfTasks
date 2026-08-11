import iconLikeOff from "../assets/icons/track-context-menu/icon-like-off.svg";
import iconLikeOn from "../assets/icons/track-context-menu/icon-like-on.svg";
import iconDislikeOn from "../assets/icons/track-context-menu/icon-dislike-on.svg";
import iconDislikeOff from "../assets/icons/track-context-menu/icon-dislike-off.svg";
import iconTrackLikeOff from "../assets/icons/like-buttons-tracck/icon-track-like-off.svg";
import icontrackLikeOn from "../assets/icons/like-buttons-tracck/icon-track-like-on.svg";
import iconAddToPlayList from "../assets/icons/track-context-menu/icon-add-playlist.svg";
import iconArrowSubpopup from "../assets/icons/track-context-menu/icon-arrow-subpopup.svg";
import iconInfo from "../assets/icons/track-context-menu/icon-info.svg";
import iconGoToPerformer from "../assets/icons/track-context-menu/icon-performer.svg";

export type TTypeReaction = "like" | "dislike";

export interface IMenuItemConfig {
    icon?: string;
    iconLikeOff?: string;
    iconLikeOn?: string;
    label: string;
    isContextMenu: boolean;
    iconSubpopup?: string;
    typeReactionButton?: TTypeReaction;
};

export const TRACK_MENU_ITEMS = {
    likeTrack: {
        iconLikeOff: iconLikeOff,
        iconLikeOn: iconLikeOn,
        label: "Like",
        isContextMenu: true,
        typeReactionButton: "like"
    },
    dislikeTrack: {
        iconLikeOff: iconDislikeOff,
        iconLikeOn: iconDislikeOn,
        label: "Don't like",
        isContextMenu: true,
        typeReactionButton: "dislike"
    },
    likeTrackPlayer: {
        iconLikeOff: iconTrackLikeOff,
        iconLikeOn: icontrackLikeOn,
        label: "",
        isContextMenu: false,
        typeReactionButton: "like"
    },
    dislikeTrackPlayer: {
        iconLikeOff: iconLikeOff,
        iconLikeOn: iconLikeOn,
        label: "",
        isContextMenu: false,
        typeReactionButton: "dislike"
    },
    infoTrack: {
        icon: iconInfo,
        label: "About the trackEmpty",
        isContextMenu: true
    },
    goToPerformer: {
        icon: iconGoToPerformer,
        label: "Go to the perfomer",
        isContextMenu: true
    },
    addToPlayList: {
        icon: iconAddToPlayList,
        label: "Add to playlist",
        isContextMenu: true,
        iconSubpopup: iconArrowSubpopup
    }
} satisfies Record<string, IMenuItemConfig>;

