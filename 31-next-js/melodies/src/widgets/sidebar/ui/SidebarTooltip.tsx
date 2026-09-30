import useSidebarProvider from "@/widgets/sidebar/models/hooks/useSidebarProvider";
import style from "@/widgets/sidebar/ui/Sidebar.module.scss";
import {Tooltip} from "@/shared";

interface ISidebarTooltip {
    isHovered: boolean;
    label: string;
}

const SidebarTooltip = ({isHovered, label}: ISidebarTooltip) => {
    const {isVisible, isLaptop} = useSidebarProvider();

    if(isLaptop) return null;

    return (
        <Tooltip >
            {!isVisible && isHovered && (<span className={style.hoverToolTip}>{label}</span>)}
        </Tooltip>
    );
};

export default SidebarTooltip;