"use client";
import {BaseButton} from "@/shared";
import style from "./BurgerButton.module.scss";

type TBurgerVariant = "lines" | "dots" | "cross";

interface IBurgerButton {
    variant: TBurgerVariant;
    onClick: () => void;
    title: string;
    ariaLabel: string;
}

const BurgerButton = (props: IBurgerButton) => {

    const {variant, onClick, title, ariaLabel} = props;

    return (
        <BaseButton
            type="button"
            className={`${style.burgerButton} ${style[variant]}`}
            onClick={onClick}
            title={title}
            ariaLabel={ariaLabel}>
            <span></span>
            <span></span>
            <span></span>
        </BaseButton>
    );
};

export default BurgerButton;