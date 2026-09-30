"use client";
import SidebarNavigationItem from "@/widgets/sidebar/ui/SidebarNavigationItem";
import SidebarLogoutButton from "@/widgets/sidebar/ui/SidebarLogoutButton";
import style from "./Sidebar.module.scss";
import useSidebarProvider from "@/widgets/sidebar/models/hooks/useSidebarProvider";import {NAVIGATION_LINKS_SIDEBAR} from "@/shared/constants/navigation";

const SidebarNavigation = () => {
    const { isVisible } = useSidebarProvider();
    const linksInArray = Object.values(NAVIGATION_LINKS_SIDEBAR);

    return (
        <>
            <nav className={style.navigation}>
                <ul className={`list-reset ${style.navigationList} ${!isVisible ? style.collapsed : ""}`}>
                    {linksInArray.map((link) => (
                        <SidebarNavigationItem
                            key={link.href}
                            link={link} />
                    ))}
                    <SidebarLogoutButton />
                </ul>
            </nav>
        </>
    )
};

export default SidebarNavigation;
