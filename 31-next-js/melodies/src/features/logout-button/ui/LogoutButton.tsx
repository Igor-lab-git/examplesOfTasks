"use client";
import Image from "next/image";
import { useLogout } from "../lib/useLogout";

interface ILogoutButton {
    isVisible?: boolean;
    classNameButton?: string;
    classNameLabel?: string;
    icon?: string;
    label: string;
    isSidebar?: boolean;
}

const LogoutButton = ({isVisible, classNameButton, classNameLabel, icon, label, isSidebar }: ILogoutButton) => {
    const { handleLogout } = useLogout();

    const showLabel = () => {
        if (isSidebar) {
            return  isVisible ? <span className={classNameLabel}>{label}</span> : null;
        } else {
            return <span className={classNameLabel}>{label}</span>;
        }
    }

    return (
        <>
            <button
                onClick={handleLogout}
                className={`${classNameButton}`}>
                {icon && (
                    <>
                        <Image src={icon} alt={label || "icon"} />
                        {showLabel()}
                    </>
                )}
            </button>
        </>
    )
};

export default LogoutButton;
