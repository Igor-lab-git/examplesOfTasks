"use client";

interface ISidebarTooltip {
    children: React.ReactNode;
}

const Tooltip = ({ children}: ISidebarTooltip) => {

    return (
        <>
            {children}
        </>

    );
};

export default Tooltip;

