"use client";
import { UserAvatar } from "../../UserAvatar";
import style from "./AvatarButton.module.scss"
import { TPopupTrigger } from "@/shared/constants/popupAvatarButoon";
import iconCamera from "../../../assets/icons/user-profile/icon-camera.svg";
import Image from "next/image";

interface IAvatarButton {
    className?: string;
    isOpenDropdown?: boolean;
    triggerProps: TPopupTrigger
    onClick: () => void;
};

const AvatarButton = (props: IAvatarButton) => {
    const {
        isOpenDropdown,
        onClick,
        triggerProps,
    } = props;

    return (
        <div className={`${style.avatarWrapper}  `}>
            <button
                className={`${style.buttonTriggerMenu}`}
                onClick={onClick}
                type="button"
                aria-label={triggerProps.ariaLabel}
                aria-haspopup="true"
                aria-expanded={isOpenDropdown}
                title={triggerProps.title}
                style={{ color: "white" }}>
                <UserAvatar
                    width={triggerProps.size}
                    height={triggerProps.size} />
                {!triggerProps.showArrow && (
                    <div className={style.overlayIcon}>
                        <Image src={iconCamera} width={20} height={20} alt="icon camera" />
                    </div>
                )}
                {triggerProps.showArrow && (
                    <span
                        className={style.buttonTriggerMenuIcon}>
                    </span>
                )}
            </button>
        </div>
    )
};

export default AvatarButton;
