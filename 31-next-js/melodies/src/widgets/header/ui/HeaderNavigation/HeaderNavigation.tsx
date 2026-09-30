"use client";
import style from "./HeaderNavigation.module.scss"
import HeaderNavigationItem from "@/widgets/header/ui/HeaderNavigationItem/HeaderNavigationItem";import {NAVIGATION_HEADER_LINKS} from "@/shared/constants/navigation";

const HeaderNavigation = () => {

    const linksArray = Object.values(NAVIGATION_HEADER_LINKS);

    return (
        <>
            <nav className={style.navigation}>
                <ul className={`list-reset ${style.navigationList}`}>
                    {linksArray.map((link) => (
                        <HeaderNavigationItem
                            key={link.href}
                            to={link.href}
                            title={link.title}
                            label={link.label}/>
                    ))}
                </ul>
            </nav>
        </>
    )
};
export default HeaderNavigation;
