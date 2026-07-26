import Link from "next/link";
import {NAVIGATION_LINKS_SIDEBAR} from "@/shared/constants/navigation";
import Image from "next/image";
import logoMelodies from "../../assets/icons/logo/logo-Melodies.svg";
import logoM from "../../assets/icons/logo/logo-M.svg"
import { useAppSelector } from "@/store/hooks/hooks";
import style from "./LogoSidebar.module.scss";

const LogoSidebar = () => {
    const isOpen = useAppSelector(state => state.sidebar.isOpen);
    return (
        <div className={style.wrapperIcon}>
            <Link href={NAVIGATION_LINKS_SIDEBAR.home.href} >
                <Image src={isOpen ? logoMelodies : logoM} alt={"logo icon"} />
            </Link>
        </div>
    )
};

export default LogoSidebar;
