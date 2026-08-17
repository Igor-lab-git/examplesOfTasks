"use client";
import Link from "next/link";
import Image from "next/image";
import {INavLink} from "@/shared/constants/navigation";
import {usePathname} from "next/navigation";
import style from "./Sidebar.module.scss";
import SidebarTooltip from "@/widgets/sidebar/ui/SidebarTooltip";
import {useHoverLinkToolTip} from "@/widgets/sidebar/lib/hooks/useHoverLinkToolTip";
import useSidebarProvider from "@/widgets/sidebar/models/hooks/useSidebarProvider";

interface ISidebarNavigationItem {
    link: INavLink;
}

const SidebarNavigationItem = ({link}: ISidebarNavigationItem) => {
    const pathName = usePathname();
    const {isHovered, bind} = useHoverLinkToolTip();
    const {isVisible} = useSidebarProvider();

    // console.log(pathName, "activePage");
    return (
        <>
            <li
                {...bind}
                className={`${style.navigationItem} ${link.href === pathName ? style.activePage : ""}`}>
                <Link className={`${style.navigationLink}`} href={link.href}>
                    {link?.icon && (
                        <Image
                            className={`${style.navigationLinkImage} ${!isVisible ? style.open : ""}`}
                            src={link.icon}
                            alt={link.label || "icon"}/>
                    )}
                    {isVisible ? <span className={style.navigationLabel}>{link.label}</span> : null}
                </Link>
                <SidebarTooltip
                    isHovered={isHovered}
                    label={link.label}/>
            </li>
        </>
    )
};

export default SidebarNavigationItem;
