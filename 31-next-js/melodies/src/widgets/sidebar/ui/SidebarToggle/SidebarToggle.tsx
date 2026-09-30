"use client";
import style from "./SidebarToggle.module.scss";
import useSidebarProvider from "@/widgets/sidebar/models/hooks/useSidebarProvider";
import {ButtonToggle} from "@/shared";

interface ISidebarToggle {
    isVisible: boolean;
    isLaptop: boolean;
}

const SidebarToggle = ({isVisible, isLaptop}: ISidebarToggle) => {
    const { toggleSidebar } = useSidebarProvider();

    return (
        <>
            <ButtonToggle
                title="the sidebar of the toggle button"
                ariaLabel={isVisible ? "the sidebar is closed" : "the sidebar is open"}
                className={`${style.buttonToggleSidebar} ${isLaptop ? style.hide : ""}`}
                onToggle={toggleSidebar}>
                <span className={`${style.arrowIcon} ${!isVisible ? style.open : ""}`}>
                </span>
            </ButtonToggle>
        </>
    );
};

export default SidebarToggle;