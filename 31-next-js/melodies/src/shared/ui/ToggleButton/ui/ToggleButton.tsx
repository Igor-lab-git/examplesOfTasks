"use client";
import { ReactNode } from "react";

interface IToggleButton {
    children: ReactNode;
    className?: string;
    onClick: () => void;
    disabled?: boolean;
    isActive?: boolean;
    type: "button" | "submit" | "reset";
    ariaLabel?: string;
};

const ToggleButton = ({ children, className, onClick, type = "button", ariaLabel }: IToggleButton) => {
    return (
        <button
            title="the sidebar of the toggle button"
            aria-label={ariaLabel}
            type={type}
            onClick={onClick}
            className={className}>
            {children}
        </button>
    )
};

export default ToggleButton;
