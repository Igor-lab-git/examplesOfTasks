"use client";
import style from "./HeaderNavigationItem.module.scss"
import {BaseButton} from "@/shared";

interface IHeaderNavItem {
    to: string;
    title?: string;
    label: string;
}

const HeaderNavigationItem = (props: IHeaderNavItem) => {
    const {label, title,  to} = props;
    
    return (
        <li 
            className={style.navigationItem}>
            <BaseButton
                to={to}
                title={title}
                ariaLabel={title || label}
                className={style.navigationLink}>
                <span>
                    {label}
                </span>
            </BaseButton>
        </li>
    )
};

export default HeaderNavigationItem;
