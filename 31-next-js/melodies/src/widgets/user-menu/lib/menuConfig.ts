import iconUserProfile from "../../../shared/assets/icons/user-profile/icon-user-profile.svg";
import iconSettingsProfile from "../../../shared/assets/icons/user-profile/icon-user-profile.svg";
import iconLogoutProfile from "../../../shared/assets/icons/user-profile/icon-logout-profile.svg";
import iconCreatePlaylistProfile from "../../../shared/assets/icons/user-profile/icon-create-playlist-profile.svg";
import { IMenuProfileElements } from "./types";
import { COLLECTION_LIST_NAVIGATION } from "@/shared/constants/navigation";

const MENU_PROFILE_ELEMENTS: IMenuProfileElements[] = [
    {
        key: "profile",
        label: "Profile",
        icon: iconUserProfile,
        href: "/profile",
    },
    {
        key: "settings",
        label: "Settings",
        icon: iconSettingsProfile,
        href: "/settings",
    },
    {
        key: "logout",
        label: "Log out",
        icon: iconLogoutProfile,
        danger: true,
    },
    {
        key: "createPlaylist",
        label: "Create Playlist",
        icon: iconCreatePlaylistProfile,
        href: COLLECTION_LIST_NAVIGATION.createPlaylist.href,
    },
] as const;

export default MENU_PROFILE_ELEMENTS