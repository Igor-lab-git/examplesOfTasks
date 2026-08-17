"use client";
import { ReactNode } from "react";
import useSidebarProvider from "@/widgets/sidebar/models/hooks/useSidebarProvider";
import useMediaQuery from "@/shared/lib/hooks/useMediaQuery";
import style from "./ToggleButton.module.scss";

interface IToggleButton {
    children: ReactNode;
    className?: string;
    disabled?: boolean;
    isActive?: boolean;
    type: "button" | "submit" | "reset";
    ariaLabel?: string;
}

const ToggleButton = ({ children, className, type = "button", ariaLabel }: IToggleButton) => {
    const {toggleSidebar} = useSidebarProvider();
    const isLaptop = useMediaQuery('(max-width: 1024.98px)');

    return (
        <button
            title="the sidebar of the toggle button"
            aria-label={ariaLabel}
            type={type}
            onClick={toggleSidebar}
            className={`${className} ${isLaptop ? style.hide : ""}`}>
            {children}
        </button>
    )
};

export default ToggleButton;
