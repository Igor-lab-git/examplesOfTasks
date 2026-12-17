
import React from 'react';
import {TrackRow} from "@/widgets";
import {ReactionButtonLikeOrDislike} from "@/features/reaction-button-like-or-dislike";
import {TRACK_MENU_ITEMS} from "@/shared/constants/menuItems-config";
import {TrackContextMenu} from "@/features/track-context-menu";
import {ITrack} from "@/shared/lib/store/types/tracksPublic";
import style from "./TrackList.module.scss";

interface ITrackList {
    listTrack: ITrack[];
    queue: ITrack[] | [];
}

const TrackList = ({listTrack, queue}: ITrackList) => {
    return (
        <ul className={`list-reset ${style.listTrendingSongs}`}>
            {listTrack && listTrack.map((track, index) => {
                const currentUserReaction = track.attributes.currentUserReaction === 1;
                return (
                    <TrackRow
                        key={track.id}
                        track={track}
                        queue={queue}
                        trackNumber={index + 1}
                        likeButton={<ReactionButtonLikeOrDislike
                            trackId={track.id}
                            currentUserReaction={currentUserReaction}
                            typeReactionButton={TRACK_MENU_ITEMS.likeTrackPlayer.typeReactionButton}
                            isContextMenu={TRACK_MENU_ITEMS.likeTrackPlayer.isContextMenu}
                            iconLikeOff={TRACK_MENU_ITEMS.likeTrackPlayer.iconLikeOff}
                            iconLikeOn={TRACK_MENU_ITEMS.likeTrackPlayer.iconLikeOn}/>}
                        trackContextMenu={<TrackContextMenu
                            trackId={track.id}
                            currentUserReaction={currentUserReaction}/>}
                    />
                )
            })}
        </ul>
    );
};

export default TrackList;