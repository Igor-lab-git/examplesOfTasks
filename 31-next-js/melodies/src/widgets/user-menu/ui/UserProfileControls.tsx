"use client";
import { POPUP_AVATAR_BUTTON } from "@/shared/constants/popupAvatarButoon";
import UserDropdownMenu from "./UserDropdownMenu";
import { PopupUserProfile } from "@/shared";
import style from "./UserProfileControls.module.scss";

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
