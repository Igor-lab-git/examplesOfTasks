"use client";
import LogoSidebar from "@/shared/ui/LogoSidebar/LogoSidebar";
import SidebarNavigation from "@/widgets/sidebar/ui/SidebarNavigation";
import {ToggleButton} from "@/shared";
import useIsMounted from "@/shared/lib/hooks/useIsMounted";
import SkeletonSidebar from "@/widgets/sidebar/ui/SkeletonSidebar";
import useSidebarProvider from "@/widgets/sidebar/models/hooks/useSidebarProvider";
import style from "./Sidebar.module.scss";

const Sidebar = () => {
    const isMount = useIsMounted()
    const {isVisible, isLaptop} = useSidebarProvider();

    if (!isMount) {
        return <SkeletonSidebar className={style.aside}/>
    }

    const renderLogo = () => {
        return isLaptop ? null : <LogoSidebar/>;
    }

    return (<aside className={`${style.aside} ${!isVisible ? style.collapsed : ""}`}>
        <ToggleButton
            ariaLabel={isVisible ? "the sidebar is closed" : "the sidebar is open"}
            type={"button"}
            className={`${style.buttonToggleSidebar}`}>
                    <span className={`${style.arrowIcon}`}>
                    </span>
        </ToggleButton>
        {renderLogo()}
        <SidebarNavigation/>
    </aside>)
};

export default Sidebar;
// RSB ARGB  механическая мембранная