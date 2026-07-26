"use client";
import Link from "next/link";
import { AnchorHTMLAttributes, ReactNode } from "react";
import style from "./LinkButton.module.scss";

type TVariant = "primary" | "secondary" | "ghost" | "outline";
type TSize = "small" | "middle" | "large";

interface ILinkButton extends AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string;
    children?: ReactNode;
    icon?: ReactNode | string;
    size?: TSize;
    variant?: TVariant;
    classNameLink: string;
    ariaLabel?: string;
};

const LinkButton = ({ href, children, icon, ariaLabel, classNameLink, size, variant }: ILinkButton) => {
    const getClassName = (argument?: string) => {
        return argument ? style[argument] : "";
    };

    return (
        <>
            <Link
                href={href}
                aria-label={ariaLabel || (typeof children === "string" ? children : undefined)}
                className={`${getClassName(size)} ${getClassName(variant)} ${classNameLink}`}>
                {icon && icon}
                {children && children}
            </Link>
        </>
    )
};

export default LinkButton;
