"use client";
import {NAVIGATION_LINKS_SIDEBAR} from "@/shared/constants/navigation";
import SidebarNavigationItem from "@/widgets/sidebar/ui/SidebarNavigationItem";
import SidebarLogoutButton from "@/widgets/sidebar/ui/SidebarLogoutButton";
import style from "./Sidebar.module.scss";
import { useAppSelector } from "@/store/hooks/hooks";


const SidebarNavigation = () => {
    const isOpen = useAppSelector(state => state.sidebar.isOpen);
    const linksInArray = Object.values(NAVIGATION_LINKS_SIDEBAR);

    return (
        <>
            <nav className={style.navigation}>
                <ul className={`list-reset ${style.navigationList} ${!isOpen ? style.collapsed : ""}`}>
                    {linksInArray.map((link) => (
                        <SidebarNavigationItem key={link.href} link={link} />
                    ))}
                    <SidebarLogoutButton />
                </ul>
            </nav>
        </>
    )
};

export default SidebarNavigation;
