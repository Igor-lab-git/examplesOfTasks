"use client";
import UserDropdownMenu from "./UserDropdownMenu";
import style from "./UserProfileControls.module.scss";import { POPUP_AVATAR_BUTTON } from "@/shared/constants/popupAvatarButoon";
import { PopupUserProfile } from "@/shared";

const UserProfileControls = () => {

    return (
        <>
            <PopupUserProfile
                position="bottom-start"
                menuClassName={style.buttonTriggerMenu}
                triggerProps={POPUP_AVATAR_BUTTON.PROFILE_MENU}>
                <UserDropdownMenu />
            </PopupUserProfile>
        </>
    )
};

export default UserProfileControls;
