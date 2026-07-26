import HeroHomeTitle from "@/widgets/hero/ui/HeroHome/HeroHomeTitle";
import HeroHomeSubtitle from "@/widgets/hero/ui/HeroHome/HeroHomeSubtitle";
import { LinkButton } from "@/shared";
import style from "./HeroHome.module.scss";
import { COLLECTION_LIST_NAVIGATION, NAVIGATION_LINKS_SIDEBAR } from "@/shared/constants/navigation";

const HeroHomeContent = () => {
    const formattedLabel = () => {
        return `${NAVIGATION_LINKS_SIDEBAR.discover.label ||= "Discover"} now`;
    };

    return (
        <div
            className={style.heroContainer}>
            <HeroHomeTitle />
            <HeroHomeSubtitle />
            <div className={style.heroContainerButtons}>
                <LinkButton
                    href={NAVIGATION_LINKS_SIDEBAR.discover.href}
                    ariaLabel={"Create Playlist"}
                    classNameLink={style.discoverLink}>
                    <span>{formattedLabel()}</span>
                </LinkButton>

                <LinkButton
                    href={COLLECTION_LIST_NAVIGATION.createPlaylist.href}
                    ariaLabel={"Create Playlist"}
                    classNameLink={style.btnCreatePlaylist}>
                    <span>Create Playlist</span>
                </LinkButton>
            </div>
        </div>
    )
};

export default HeroHomeContent;
