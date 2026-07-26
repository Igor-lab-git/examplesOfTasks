"use client"
import LogoSidebar from "@/shared/ui/LogoSidebar/LogoSidebar";
import SidebarNavigation from "@/widgets/sidebar/ui/SidebarNavigation";
import style from "./Sidebar.module.scss";
import { toggleSidebar } from "@/store/reducers/sidebarSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks/hooks";
import { ToggleButton } from "@/shared";

const Sidebar = () => {
    const dispatch = useAppDispatch();
    const isOpen = useAppSelector(state => state.sidebar.isOpen);

    const handleToggleSideBar = () => {
        dispatch(toggleSidebar())
    };

    return (
        <aside className={`${style.aside} ${!isOpen ? style.collapsed : ""}`}>
                <ToggleButton
                    ariaLabel={isOpen ? "the sidebar is closed" : "the sidebar is open"}
                    type={"button"}
                    onClick={handleToggleSideBar}
                    className={style.buttonToggleSidebar}>
                    <span className={`${style.arrowIcon} ${!isOpen ? style.open : ""}`}>
                    </span>
                </ToggleButton>
                <LogoSidebar />
                <SidebarNavigation />
        </aside>
    )
};

export default Sidebar;
