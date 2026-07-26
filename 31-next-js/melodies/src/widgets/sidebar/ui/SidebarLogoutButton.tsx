"use client";
import { LogoutButton } from "@/features";
import { LOGOUT_LINK } from "@/shared/constants/navigation";
import style from "./SidebarLogoutButton.module.scss";

const SidebarLogoutButton = () => {

    return (
        <>
            <LogoutButton 
                icon={LOGOUT_LINK.icon}
                label={LOGOUT_LINK.label}
                classNameButton={style.sidebarLogoutButton}
                classNameLabel={style.sidebarLogoutButtonLabel}/>
        </>
    )
};

export default SidebarLogoutButton;
