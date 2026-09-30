"use client";
import { PopupMenu } from '@codeshumon/popup-menu';
import  { useState } from "react";
import { AddTrackToYourPlaylist } from "@/features/add-track-to-your-playlist";
import { ReactionButtonLikeOrDislike } from "@/features/reaction-button-like-or-dislike";
import { ButtonTrackContextMenu } from '@/features/button-track-context-menu';
import useBodyScrollLock from "../lib/useBodyScrollLock";
// import { ButtonOpenDetailsModal } from "../../button-open-popup-track";
import { TRACK_MENU_ITEMS } from "@/shared/constants/menuItems-config";
import { OverlayContextMenu } from "@/shared";
import "@/styles/base/_globals.scss";
import style from "./TrackContextMenu.module.scss";
import {ButtonOpenTrackPopup} from "@/features";

interface ITrackContextMenu {
    trackId: string;
    currentUserReaction: boolean;
}

const TrackContextMenu = ({ trackId, currentUserReaction }: ITrackContextMenu) => {
    const [isOpenMenu, setIsOpenMenu] = useState(false);
    const [menuKey, setMenuKey] = useState(0);

    useBodyScrollLock(isOpenMenu, "no-scroll");

    const handleCloseOverlay = () => {
        setIsOpenMenu(false);
        setMenuKey(prev => prev + 1);
    };

    const playlistProps = {
        trackId: trackId,
        ...TRACK_MENU_ITEMS.addToPlayList,
        stylePopupButton: style.contextPopupButton,
        stylePopupMenu: style.popupMenu,
    };

    const reactionLikeButtonProps = {
        trackId,
        ...TRACK_MENU_ITEMS.likeTrack,
        currentUserReaction: currentUserReaction,
        stylePopupButton: style.contextPopupButton,
        stylePopupMenu: style.popupMenu,
    };

    const reactionDislikeButtonProps = {
        trackId,
        ...TRACK_MENU_ITEMS.dislikeTrack,
        currentUserReaction: currentUserReaction,
        stylePopupButton: style.contextPopupButton,
        stylePopupMenu: style.popupMenu,
    };

     const openModalTrackDetailsProps = {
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
                key={menuKey}
                menuClassName={style.popupMenu}
                noDefaultStyle={true}
                position="top-center"
                aria-label="Context menu"
                onOpenChange={(open: boolean) => setIsOpenMenu(open)}
                viewportPadding={10}
                trigger={
                    <ButtonTrackContextMenu />
                }>
                <ReactionButtonLikeOrDislike {...reactionLikeButtonProps} />
                <ReactionButtonLikeOrDislike {...reactionDislikeButtonProps} />
                <AddTrackToYourPlaylist {...playlistProps} />
                <ButtonOpenTrackPopup {...openModalTrackDetailsProps}/>
            </PopupMenu>
        </div>
    )
};

export default TrackContextMenu;
