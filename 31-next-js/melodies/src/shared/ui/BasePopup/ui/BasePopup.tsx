"use client";
import {ReactNode, useEffect} from "react";
import {ButtonClose, TPositionBtnClose, TPositionOverlay} from "@/shared";
import style from "./BasePopup.module.scss";

interface IBaseOverlay {
    children: ReactNode;
    positionOverlay: TPositionOverlay;
    positionBtnClose: TPositionBtnClose;
    onClose: () => void
    isOpen: boolean;
    className?: string;
}

const BasePopup = (props: IBaseOverlay) => {

    const {children, positionOverlay, positionBtnClose, onClose, isOpen, className} = props;

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if(e.key === "Escape") {
                onClose();
            }
        }

        if(isOpen) {
            document.addEventListener("keydown", handleEsc);
            document.body.style.overflow = "hidden";
        }

        return () => {
            document.removeEventListener("keydown", handleEsc);
            document.body.style.overflow = "unset";
        }
    }, [onClose, isOpen]);

    const handleClose = () => {
        onClose();
    };

    return (
        <div
            className={`${style.popup} ${className} ${isOpen ? style.open : ""} ${style[positionOverlay]}`}>
            <ButtonClose
                className={` ${style.buttonClose} ${style[positionBtnClose]}`}
                onClick={handleClose}/>
            {children}
        </div>
    );
};

export default BasePopup;