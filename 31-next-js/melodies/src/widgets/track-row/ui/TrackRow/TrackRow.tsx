"use client";
import {ReactNode, useEffect, useState} from "react";
import TrackCard from "@/entities/track-card";
import {ITrack} from "@/shared/lib/store/types/tracksPublic";
import TrackReleaseDate from "@/widgets/track-row/ui/TrackReleaseDate/TrackReleaseDate";
import TrackDuration from "@/widgets/track-row/ui/TrackDuration/TrackDuration";
import {PlayPauseButton} from "@/features";
import style from "./Track.module.scss";
import {useAppSelector} from "@/shared/lib/store/hooks/hooks";
import {selectModalIsOpen} from "@/shared/lib/store/reducers/modalDetailSlice";

interface ITrackComponent {
    track: ITrack;
    queue: ITrack[] | [];
    trackNumber: number;
    likeButton?: ReactNode;
    trackContextMenu?: ReactNode;
}

const TrackRow = ({track, queue, trackNumber, likeButton, trackContextMenu}: ITrackComponent) => {
    const [isHove, setHover] = useState(false);
    const isOpenModal = useAppSelector(selectModalIsOpen);

    useEffect(() => {
        if (isOpenModal) {
            setHover(false)
        }
    }, [isOpenModal]);

    return (
        <li
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            className={style.trackItem}>
            <span
                className={style.trackIndexNumber}>
                #{trackNumber}
            </span>
            <div className={style.wrapperTrackBody}>
                <TrackCard
                    playButtonTrack={
                        <PlayPauseButton
                            track={track}
                            queue={queue}/>}
                    track={track}/>
                <TrackReleaseDate
                    releaseDate={track.attributes?.publishedAt}
                    addedAtTrack={track.attributes?.addedAt} />
                <div className={style.commonControlsBar}>
                    <div className={style.likeTrackButton}>
                        {likeButton}
                    </div>
                    {isHove ? (
                        <div className={style.trackContextMenuWrapper}>
                            {trackContextMenu}
                        </div>
                    ) : (
                        <TrackDuration
                            duration={track.attributes?.duration}/>
                    )}
                </div>
            </div>
        </li>
    )
};
export default TrackRow;

