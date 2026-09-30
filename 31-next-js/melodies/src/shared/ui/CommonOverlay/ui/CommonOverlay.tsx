"use client";
import {ReactNode, useEffect} from "react";
import style from "./CommonOverlay.module.scss";
import {useClickOutside} from "@/shared/lib/hooks/useClickOutside";

interface ICommonOverlay {
    isOpen: boolean;
    children: ReactNode;
    onClick: () => void
}

const CommonOverlay = ({isOpen, children, onClick}: ICommonOverlay) => {

    const ref = useClickOutside(onClick)

    useEffect(() => {
        document.body.style.overflowY = isOpen ? 'hidden' : 'unset';

        return () => {
            document.body.style.overflowY = 'unset';
        }
    }, [isOpen]);

    return (
        <div
            className={`${style.overlayWrapper} ${isOpen ? style.open : ""}`}>
            <div ref={ref}>
                {children}
            </div>
        </div>
    );
};

export default CommonOverlay;