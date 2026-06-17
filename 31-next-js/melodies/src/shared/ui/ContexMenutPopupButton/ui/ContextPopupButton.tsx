"use client";
import Image from 'next/image';

interface IContextPopupButton {
    icon?: string;
    iconSubpopup?: string;
    className: string;
    ariaLabel: string;
    label?: string;
    title: string; 
    onPointerEnter: () => void; 
    onPointerLeave: () => void;
};

const ContextPopupButton = ({ icon, iconSubpopup, className, ariaLabel, label, title, onPointerEnter, onPointerLeave }: IContextPopupButton) => {
    return (
        <button
            onPointerEnter={onPointerEnter}
            onPointerLeave={onPointerLeave}
            aria-label={ariaLabel}
            className={`${className}`}
            title={title}>
            <Image src={icon ? icon : ""}
                alt={"icon-like"}
                width={20}
                height={20} />
            {label}
            {iconSubpopup && (
                <Image src={iconSubpopup}
                    style={{ marginLeft: "auto" }}
                    alt={"icon-like"}
                    width={20}
                    height={20} />
            )}
        </button>
    )
};

export default ContextPopupButton;
