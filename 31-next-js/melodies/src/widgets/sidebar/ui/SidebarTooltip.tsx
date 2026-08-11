import style from "@/widgets/sidebar/ui/Sidebar.module.scss";

interface ISidebarTooltip {
    isOpen: boolean;
    isHovered: boolean;
    label: string;
}

const SidebarTooltip = ({isOpen, isHovered, label}: ISidebarTooltip) => {
    return (
        <div>
            {!isOpen && isHovered && (<span className={style.hoverToolTip}>{label}</span>)}
        </div>
    );
};

export default SidebarTooltip;