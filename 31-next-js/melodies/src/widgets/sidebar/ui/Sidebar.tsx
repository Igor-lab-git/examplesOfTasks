"use client";
import SidebarNavigation from "@/widgets/sidebar/ui/SidebarNavigation";
import SkeletonSidebar from "@/widgets/sidebar/ui/SkeletonSidebar";
import useSidebarProvider from "@/widgets/sidebar/models/hooks/useSidebarProvider";
import style from "./Sidebar.module.scss";
import SidebarToggle from "@/widgets/sidebar/ui/SidebarToggle/SidebarToggle";import LogoSidebar from "@/shared/ui/LogoSidebar/LogoSidebar";
import useIsMounted from "@/shared/lib/hooks/useIsMounted";

const Sidebar = () => {
    const isMount = useIsMounted();
    const {isVisible, isLaptop} = useSidebarProvider();

    if (!isMount) {
        return <SkeletonSidebar classNameAside={style.aside} isVisible={isVisible} />
    }

    const renderLogo = () => {
        return isLaptop ? null : <LogoSidebar/>;
    }

    return (
            <aside className={`${style.aside} ${!isVisible ? style.collapsed : ""}`}>
                <SidebarToggle
                    isLaptop={isLaptop}
                    isVisible={isVisible}/>
                {renderLogo()}
                <SidebarNavigation />
            </aside>
    )
};

export default Sidebar;
