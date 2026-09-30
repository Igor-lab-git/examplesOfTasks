import Image from "next/image";
import style from "./CollectionPage.module.scss";
import { YourPlayListLink } from "@/features/yourPlaylistLink";
import plusIconCreatePlaylist from "../../../shared/assets/icons/collection/createPlayList/plus_create_play_list.svg";
import { LinkButton } from "@/shared";
import { COLLECTION_LIST_NAVIGATION } from "@/shared/constants/navigation";

const CollectionPage = () => {
    return (
        <div>
            <div className={style.createPlayList}>
                <LinkButton
                    classNameLink={style.linkCreatePlayList}
                    href={COLLECTION_LIST_NAVIGATION.createPlaylist.href}
                    ariaLabel={"Create Playlist"}>
                    <Image
                        className={style.plusIconCreatePlaylist}
                        src={plusIconCreatePlaylist}
                        alt={"Create playlist"}
                        width={60}
                        height={60} />
                </LinkButton>
                <span className={style.labelCreatePlayList}>Create list</span>
            </div>
            <YourPlayListLink />
        </div>
    )
};

export default CollectionPage;
