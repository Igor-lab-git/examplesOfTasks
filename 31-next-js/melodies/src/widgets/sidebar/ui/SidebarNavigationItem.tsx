"use client";
import Link from "next/link";
import Image from "next/image";
import {INavLink} from "@/shared/constants/navigation";
import {usePathname} from "next/navigation";
import { useAppSelector } from "@/store/hooks/hooks";
import style from "./Sidebar.module.scss";
import SidebarTooltip from "@/widgets/sidebar/ui/SidebarTooltip";
import {useHoverLinkToolTip} from "@/widgets/sidebar/lib/hooks/useHoverLinkToolTip";

interface ISidebarNavigationItem {
    link: INavLink;
}

const SidebarNavigationItem = ({link}: ISidebarNavigationItem) => {
    const pathName = usePathname();
    const {isHovered, bind} = useHoverLinkToolTip();
    const isOpen = useAppSelector(state => state.sidebar.isOpen);

    // console.log(pathName, "activePage");
    return (
        <>
            <li
                {...bind}
                className={`${style.navigationItem} ${link.href === pathName ? style.activePage : ""}`}>
                <Link className={`${style.navigationLink}`} href={link.href}>
                    {link?.icon && (
                    <Image
                        className={`${style.navigationLinkImage} ${!isOpen ? style.open : ""}`}
                        src={link.icon}
                        alt={link.label || "icon"}/>
                    )}
                    {isOpen ? <span className={style.navigationLabel}>{link.label}</span> : null}
                    
                </Link>
                <SidebarTooltip
                    isOpen={isOpen}
                    isHovered={isHovered}
                    label={link.label} />
            </li>
        </>
    )
};

export default SidebarNavigationItem;
