"use client";
import style from "./TrackCoverActions.module.scss";
import {AvatarTrack} from "@/shared/ui/AvatarTrack";

interface ITrackImage {
    imageTrack: string;
    playButtonTrack: React.ReactNode;
}

const TrackCoverActions = ({imageTrack, playButtonTrack}: ITrackImage) => {

    return (
        <div className={style.containerImage}>
            {playButtonTrack}
            <AvatarTrack
                imageTrack={imageTrack}/>
        </div>
    )
};

export default TrackCoverActions;
