import useSidebarProvider from "@/widgets/sidebar/models/hooks/useSidebarProvider";
import {Tooltip} from "@/shared";
import style from "@/widgets/sidebar/ui/Sidebar.module.scss";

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