"use client";
import {ReactNode} from "react";import {BaseButton} from "@/shared";

interface IButtonToggle {
    children: ReactNode;
    title: string;
    ariaLabel: string;
    className: string;
    onToggle: () => void;
}

const ButtonToggle = (props: IButtonToggle) => {
    const {children, title, ariaLabel, className, onToggle} = props;

    return (
        <BaseButton
            type={"button"}
            className={className}
            ariaLabel={ariaLabel}
            title={title}
            onClick={onToggle}>
            {children}
        </BaseButton>
    );
};

export default ButtonToggle;