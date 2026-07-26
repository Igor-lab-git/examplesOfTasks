"use client";
import { AddTrackToYourPlaylist } from "@/features/add-track-to-your-playlist";
import { ReactionButtonLikeOrDislike } from "@/features/reaction-button-like-or-dislike";
import { PopupMenu } from '@codeshumon/popup-menu';
import { ButtonTrackContextMenu } from '@/features/button-track-context-menu';
import { TRACK_MENU_ITEMS } from "@/shared/constants/menuItems-config";
import  { useState } from "react";
import useBodyScrollLock from "../lib/useBodyScrollLock";
import { OverlayContextMenu } from "@/shared";
import { ButtonOpenDetailsModal } from "@/features/button-open-details-modal";
import "../../../styles/base/_globals.scss";
import style from "./TrackContextMenu.module.scss";

interface ITrackContextMenu {
    trackId: string;
    currentUserReaction: boolean;
};

const TrackContextMenu = ({ trackId, currentUserReaction }: ITrackContextMenu) => {
    const [isOpenMenu, setIsOpenMenu] = useState(false);

     useBodyScrollLock(isOpenMenu, "no-scroll");

    const handleCloseOverlay = () => {
        setIsOpenMenu(false);
    };

    const addToPlaylistProps = {
        trackId: trackId,
        ...TRACK_MENU_ITEMS.addToPlayList,
        stylePopupButton: style.contextPopupButton,
        stylePopupMenu: style.popupMenu,
    };

    const addToReactionLikeButton = {
        trackId,
        ...TRACK_MENU_ITEMS.likeTrack,
        currentUserReaction: currentUserReaction,
        stylePopupButton: style.contextPopupButton,
        stylePopupMenu: style.popupMenu,
    };

    const addToReactionDislikeButton = {
        trackId,
        ...TRACK_MENU_ITEMS.dislikeTrack,
        currentUserReaction: currentUserReaction,
        stylePopupButton: style.contextPopupButton,
        stylePopupMenu: style.popupMenu,
    };

     const addOpenModalTrackDetailsProps = {
        trackId,
        ...TRACK_MENU_ITEMS.infoTrack,
        currentUserReaction: currentUserReaction,
        stylePopupButton: style.contextPopupButton,
        stylePopupMenu: style.popupMenu,
        handleCloseOverlay: handleCloseOverlay,
    };

    // const {handleShowModal} = useOpenModal()

    return (
        <div>
            <OverlayContextMenu
                isOpenMenu={isOpenMenu}
                className={style.overlay}
                onClose={handleCloseOverlay} />
            <PopupMenu
                menuClassName={style.popupMenu}
                noDefaultStyle={true}
                position="top-center"
                aria-label="Context menu"
                onOpenChange={(open: boolean) => setIsOpenMenu(open)}
                viewportPadding={10}
                trigger={
                    <ButtonTrackContextMenu />
                }>
                <ReactionButtonLikeOrDislike {...addToReactionLikeButton} />
                <ReactionButtonLikeOrDislike {...addToReactionDislikeButton} />
                <AddTrackToYourPlaylist {...addToPlaylistProps} />
                <ButtonOpenDetailsModal {...addOpenModalTrackDetailsProps}/>
            </PopupMenu>
        </div>
    )
};

export default TrackContextMenu;
