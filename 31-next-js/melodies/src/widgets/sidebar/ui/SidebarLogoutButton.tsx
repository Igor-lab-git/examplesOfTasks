"use client";
import { LogoutButton } from "@/features";
import { LOGOUT_LINK } from "@/shared/constants/navigation";
// import style from "./SidebarLogoutButton.module.scss";
import style from "./Sidebar.module.scss";
import {useHoverLinkToolTip} from "@/widgets/sidebar/lib/hooks/useHoverLinkToolTip";
import SidebarTooltip from "@/widgets/sidebar/ui/SidebarTooltip";
import useSidebarProvider from "@/widgets/sidebar/models/hooks/useSidebarProvider";

const SidebarLogoutButton = () => {
    const {isHovered, bind} = useHoverLinkToolTip();
    const {isVisible} = useSidebarProvider();

    return (
        <li className={style.navigationItem} {...bind}>
            <LogoutButton
                isVisible={isVisible}
                icon={LOGOUT_LINK.icon}
                label={LOGOUT_LINK.label}
                isSidebar={true}
                classNameButton={style.sidebarLogoutButton}
                classNameLabel={style.sidebarLogoutButtonLabel}/>
            <SidebarTooltip
                isHovered={isHovered}
                label={LOGOUT_LINK.label} />
        </li>
    )
};

export default SidebarLogoutButton;
