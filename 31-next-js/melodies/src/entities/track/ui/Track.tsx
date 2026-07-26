import React from 'react'
import TrackCard from "@/entities/track/ui/TrackCard";
import { ITrack } from "@/store/types/tracksPublic";
import TrackReleaseDate from "@/entities/track/ui/TrackReleaseDate";
import TrackTime from "@/entities/track/ui/TrackTime";
// import PlayAndPauseButton from "@/features/player/ui/PlayAndPauseButton";
import useSelectedTrackToPlayer from "@/features/player/lib/hooks/useSelectedTrackToPlayer";
import style from "./Track.module.scss";


interface ITrackComponent {
    track: ITrack;
    queue: ITrack[] | [];
    trackNumber: number;
    currentIndex: number;
    likeButton?: React.ReactNode;
    trackContextMenu?: React.ReactNode;
};

const Track = ({ track, queue, trackNumber, currentIndex, likeButton, trackContextMenu }: ITrackComponent) => {

    const { handlePlayAndPauseTrack, isCurrentTrack } = useSelectedTrackToPlayer(track, queue, currentIndex);

    // console.log(track, "Track");


    // console.log(data, "useGetTrendingSongsQuery");

    // console.log(dataYourPlaylistsQ, "useGetTrendingSongsQuery");
    // console.log(track.attributes.currentUserReaction, "track.attributes.currentUserReaction")
    return (
        <li className={style.trackItem}>
            <span
                className={style.trackIndexNumber}>
                #{trackNumber}
            </span>
            <div className={style.wrapperTrackBody}>
                <TrackCard
                    track={track}
                    togglePlay={handlePlayAndPauseTrack}
                    isPlaying={isCurrentTrack} />
                <TrackReleaseDate
                    releaseDate={track.attributes?.publishedAt}
                    addedAtTrack={track.attributes?.addedAt} />
                <div className={style.commonControlsBar}>
                    <div className={style.likeTrackButton}>
                        {likeButton}
                    </div>
                    <TrackTime duration={track?.attributes?.duration} />
                    <div>
                        {trackContextMenu}
                    </div>
                </div>
            </div>
        </li>
    )
};
export default Track;

