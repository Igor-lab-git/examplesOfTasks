"use client";
import {AvatarTrack} from "@/shared/ui/AvatarTrack";
import style from "./TrackImage.module.scss";
import PlayAndPauseButton from "@/widgets/player/ui/PlayAndPauseButton";


interface ITrackImage {
    image: string;
    togglePlay?: () => void;
    isPlaying?: boolean;
}

const TrackImage = ({image , togglePlay, isPlaying}: ITrackImage) => {

    return (
        <div className={style.containerImage}>
            <PlayAndPauseButton
                className={style.classPlayAndPauseButton}
                togglePlay={togglePlay}
                isPlaying={isPlaying} />
            <AvatarTrack image={image}/>
        </div>
    )
};

export default TrackImage;
