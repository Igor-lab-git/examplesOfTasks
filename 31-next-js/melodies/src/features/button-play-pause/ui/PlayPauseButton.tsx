"use client";
import {BaseButton} from "@/shared";
import Image from "next/image";
import {ITrack} from "@/shared/lib/store/types/tracksPublic";
import iconStopTrack from "@/shared/assets/icons/player/icon-stop-icon.svg";
import iconPlayTrack from "@/shared/assets/icons/player/icon-play-track.svg";
import style from "./PlayPauseButton.module.scss";
import useSelectTrackFromTheList from "@/features/button-play-pause/model/hooks/useSelectTrackFromTheList";

interface IPlayPauseButton {
    track: ITrack;
    isPlaying?: boolean;
    queue?: ITrack[] | [];
}

const PlayPauseButton = ({track, isPlaying, queue}: IPlayPauseButton) => {
    const { handlePlayAndPauseTrack, isCurrentTrack } = useSelectTrackFromTheList(track, queue);

    return (
        <>
            <BaseButton
                className={style.playPauseButton}
                type="button"
                ariaLabel={isPlaying ? "playing" : "pause"}
                onClick={handlePlayAndPauseTrack}>
                <Image
                    src={isCurrentTrack ? iconStopTrack : iconPlayTrack}
                    alt="button track"
                    width={30}
                    height={30}/>
            </BaseButton>
        </>
    );
};

export default PlayPauseButton;