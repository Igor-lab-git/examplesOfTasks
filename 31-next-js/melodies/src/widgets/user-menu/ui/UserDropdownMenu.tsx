"use client";
import "../../../styles/globals.scss";
import MENU_PROFILE_ELEMENTS from "../lib/menuConfig";
import UserMenuItem from "./UserMenuItem";
import UserMenuLink from "./UserMenuLink";
import style from "./UserDropdownMenu.module.scss";import {AvatarUpload} from "@/features/avatar-upload-user-menu";
import {LogoutButton} from "@/features/logout-button";
import {UserDisplayName} from "@/shared";

const UserDropdownMenu = () => {

    return (
        <div className={style.dropdownMenu}>
            <div className={style.dropdownMenuHeader}>
                <AvatarUpload/>
                <UserDisplayName
                    fallback={"User"}
                    className={style.userDisplayName}/>
            </div>
            <nav>
                <ul className={`list-reset ${style.dropdownListNavigation}`}>
                    {MENU_PROFILE_ELEMENTS && MENU_PROFILE_ELEMENTS.map(({key, href, label, icon, danger}) => {
                        if (danger) {
                            return (
                                <UserMenuItem
                                    key={key}
                                    danger={danger}
                                    className={style.userMenuItem}>
                                    <LogoutButton
                                        icon={icon}
                                        label={label}
                                        isSidebar={false}
                                        classNameButton={style.buttonOrLinkItem}/>
                                </UserMenuItem>
                            )
                        } else {
                            return (
                                <UserMenuItem
                                    key={key}
                                    className={style.userMenuItem}>
                                    <UserMenuLink
                                        label={label}
                                        icon={icon}
                                        href={href}
                                        classNameButton={style.buttonOrLinkItem}/>
                                </UserMenuItem>
                            )
                        }
                    })}
                </ul>
            </nav>
        </div>
    )
};

export default UserDropdownMenu;