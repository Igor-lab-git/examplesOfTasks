"use client"
import Link from "next/link";
import Image from "next/image";
import {INavLink} from "@/shared/constants/navigation";
import {usePathname} from "next/navigation";
import style from "./Sidebar.module.scss";
import { useAppSelector } from "@/store/hooks/hooks";

interface ISidebarNavigationItem {
    link: INavLink;
};

const SidebarNavigationItem = ({link}: ISidebarNavigationItem) => {
    const pathName = usePathname();
    const isOpen = useAppSelector(state => state.sidebar.isOpen);

    // console.log(pathName, "activePage");
    return (
        <>
            <li
                className={`${style.navigationItem} ${link.href === pathName ? style.activePage : ""}`}
                key={link.href}>
                <Link className={`${style.navigationLink}`} href={link.href}>
                    {link?.icon && (
                    <Image
                        className={`${style.navigationLinkImage} ${!isOpen ? style.open : ""}`}
                        src={link.icon}
                        alt={link.label || "icon"}/>
                    )}
                    {isOpen ? <span className={style.navigationLabel}>{link.label}</span> : null}
                    
                </Link>
            </li>
        </>
    )
};

export default SidebarNavigationItem;
