"use client";
import style from "./AuthControlsLink.module.scss"
import {BaseButton} from "@/shared";

interface IAuthControlsLink {
    to: string;
    title?: string;
    label: string;
}

const AuthControlsLink = ({to, label, title}: IAuthControlsLink) => {

    return (
        <li
            className={style.navigationItem}>
            <BaseButton
                className={style.navigationLink}
                to={to}
                title={title}
                ariaLabel={title || label}>
                <span>
                    {label}
                </span>
            </BaseButton>
        </li>
    )
};


export default AuthControlsLink;
