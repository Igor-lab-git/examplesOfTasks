"use client";
import {BaseButton} from "@/shared";
import style from "./ButtonClose.module.scss";

interface IButtonClose {
    onClick: () => void;
    className: string;
}

const ButtonClose = ({onClick, className}: IButtonClose) => {

    return (
        <BaseButton
            onClick={onClick}
            type={"button"}
            className={`${style.buttonClose} ${className}`}>
            <span></span>
        </BaseButton>
    );
};

export default ButtonClose;