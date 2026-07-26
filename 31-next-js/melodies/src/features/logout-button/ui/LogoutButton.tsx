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
};

const LogoutButton = ({ classNameButton, classNameLabel, icon, label }: ILogoutButton) => {
    const { handleLogout } = useLogout();
    const isOpen = useSelector((state: RootState) => state.sidebar.isOpen);

    return (
        <>
            <button
                onClick={handleLogout}
                className={`${classNameButton}`}>
                {icon && (
                    <>
                        <Image src={icon} alt={label || "icon"} />
                        {isOpen ? <span className={classNameLabel}>{label}</span> : null}
                        
                    </>
                )}
            </button>
        </>
    )
};

export default LogoutButton;
