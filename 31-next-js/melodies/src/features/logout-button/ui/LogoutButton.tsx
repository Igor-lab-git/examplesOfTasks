"use client";
import Image from "next/image";
import { useLogout } from "../lib/useLogout";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";

interface ILogoutButton {
    classNameButton?: string;
    classNameLabel?: string;
    icon?: string;
    label: string;
    isSidebar?: boolean
}

const LogoutButton = ({ classNameButton, classNameLabel, icon, label, isSidebar }: ILogoutButton) => {
    const { handleLogout } = useLogout();
    const isOpen = useSelector((state: RootState) => state.sidebar.isOpen);

    const showLabel = () => {
        if (isSidebar) {
            return  isOpen ? <span className={classNameLabel}>{label}</span> : null;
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
