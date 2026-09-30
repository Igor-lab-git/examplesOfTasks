"use client";
import { useState } from 'react'
import { PopupMenu } from '@codeshumon/popup-menu';
import style from "./AddTrackToYourPlaylist.module.scss"
import { ContextPopupButton } from '@/shared/ui/ContexMenutPopupButton';
import {
    useAddTrackToMyPlaylistMutation,
    useGetAllYourPlaylistsQuery
} from "@/shared/lib/store/reducers/melodiesStoreApi";

export interface IAddTrackToYourPlaylist {
    trackId: string;
    label: string;
    icon?: string;
    iconSubpopup?: string;
    stylePopupButton: string;
    stylePopupMenu: string;
}

const AddTrackToYourPlaylist = ({ trackId, label, icon, iconSubpopup, stylePopupButton, stylePopupMenu }: IAddTrackToYourPlaylist) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const { data: dataYourPlaylistsQ } = useGetAllYourPlaylistsQuery();
    const [addTrack, { isLoading }] = useAddTrackToMyPlaylistMutation()

    const handleAddTrackToYourPlaylist = async (trackId: string, playlistId: string) => {
        try {
            const res = await addTrack({ playlistId, trackId });
            // console.log(res, "handleAddTrackToYourPlaylist")
        } catch (e) {
            console.error(e);
        }
    };

    // console.log(trackId);
    
    return (
        <PopupMenu
            isOpenMenu={isOpen}
            onOpenChange={setIsOpen}
            menuClassName={stylePopupMenu}
            header={<h4>menu</h4>}
            animationDuration={100}
            // theme="dark"
            position="left-center"
            viewportPadding={10}
            aria-label="Контекстное меню"
            noDefaultStyle={true}
            hoverTrigger={true}
            animation="in"
            trigger={
                <ContextPopupButton
                    icon={icon}
                    iconSubpopup={iconSubpopup}
                    className={stylePopupButton}
                    ariaLabel={"playlist"}
                    label={label}
                    title={"playlist"}
                    onPointerEnter={() => setIsOpen(true)}
                    onPointerLeave={() => setIsOpen(false)} />
            }>
            {dataYourPlaylistsQ && dataYourPlaylistsQ?.data.map((playlist) => {
                // console.log(playlist, "AddTrackToYourPlaylist");
                return (
                    <button
                        key={playlist.id}
                        onClick={() => handleAddTrackToYourPlaylist(trackId, playlist.id)}
                        disabled={isLoading}
                        className={stylePopupButton}
                    >
                        {playlist.attributes.title}
                    </button>
                )
            })}
        </PopupMenu>
    )
};

export default AddTrackToYourPlaylist;
