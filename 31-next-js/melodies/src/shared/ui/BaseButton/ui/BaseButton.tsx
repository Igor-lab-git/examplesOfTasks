"use client";
import {MouseEvent as ReactMouseEvent, ReactNode} from "react";
import Link from "next/link";
import style from "./BaseButton.module.scss";

type TButtonVariant = "primary" | "secondary" | "success" | "warning" | "danger";
type TButtonType = "button" | "submit" | "reset";
type TButtonSize = "sm" | "md" | "lg" | "xl";
type TButtonIcon = ReactNode | string;

interface IBaseButtonProps {
    className: string;
    children: ReactNode;
    variant: TButtonVariant;
    title: string;
    ariaLabel: string;
    size: TButtonSize;
    type: TButtonType;
    icon: TButtonIcon;
    iconRight: TButtonIcon;
    disabled: boolean;
    isLoading: boolean;
    onClick: () => void;
}

type TPartialButton = Partial<IBaseButtonProps>;

type TButtonAsLink = TPartialButton & {
    to: string;
    href?: never;
    type?: never;
}

type TButtonAsHref = TPartialButton & {
    to?: never;
    href: string;
    type?: never;
}

type TButtonAsButton = TPartialButton & {
    to?: never;
    href?: never;
    type: TButtonType;
}

type TButtonProps = TButtonAsLink | TButtonAsHref | TButtonAsButton;

const BaseButton = (props: TButtonProps & { target?: "_blank" | "_self" }) => {
    const {
        className = "",
        children,
        variant = "primary",
        size = "md",
        type = "button",
        title,
        ariaLabel,
        icon,
        iconRight,
        disabled = false,
        isLoading = false,
        onClick,
        to,
        href,
        ...args
    } = props;

    const isNotActive = disabled || isLoading;

    const buttonClassName = () => {
        return [className, isNotActive ? style.disabledButton : ""].filter(Boolean).join(" ");
    };

    const handleClick = (e: ReactMouseEvent<HTMLButtonElement>) => {
        if (isNotActive) {
            e.preventDefault();
            return;
        }
        if (onClick) {
            onClick()
        }
    }

    const content = (
        <>
            {icon && <span>{icon}</span>}
            {children}
            {iconRight && <span>{iconRight}</span>}
        </>
    );

    if (to) {
        return (
            <Link
                href={to}
                className={buttonClassName()}
                {...args}>
                {content}
            </Link>
        )
    }

    if (href) {
        return (
            <a
                href={href}
                className={buttonClassName()}
                {...args}
                rel={args.target === "_blank" ? 'noopener noreferrer' : undefined}>
                {content}
            </a>
        )
    }

    return (
        <button
            type={type}
            className={buttonClassName()}
            onClick={handleClick}
            disabled={isNotActive}
            title={title}
            aria-label={ariaLabel}
            {...args}>
        {content}
        </button>
    );
};

export default BaseButton;