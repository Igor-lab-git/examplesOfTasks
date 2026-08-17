import Link from "next/link";
import {NAVIGATION_LINKS_SIDEBAR} from "@/shared/constants/navigation";
import Image from "next/image";
import logoMelodies from "../../assets/icons/logo/logo-Melodies.svg";
import logoM from "../../assets/icons/logo/logo-M.svg"
import style from "./LogoSidebar.module.scss";
import useSidebarProvider from "@/widgets/sidebar/models/hooks/useSidebarProvider";

const LogoSidebar = () => {
    const {isVisible} = useSidebarProvider();

    return (
        <div className={style.wrapperIcon}>
            <Link href={NAVIGATION_LINKS_SIDEBAR.home.href} >
                <Image src={isVisible ? logoMelodies : logoM} alt={"logo icon"} />
            </Link>
        </div>
    )
};

export default LogoSidebar;
