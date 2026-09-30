"use client";
import {RefObject} from 'react';
import {PlayPauseButton} from "@/features";
import {ITrack} from "@/shared/lib/store/types/tracksPublic";
import PrevSwitchTrackButton from "@/widgets/player/ui/PrevSwitchTrackButton/PrevSwitchTrackButton";
import style from "./PlayerControls.module.scss";
import NextSwitchTrackButton from "@/widgets/player/ui/NextSwitchTrackButton/NextSwitchTrackButton";

interface IPlayerControls {
    audioRef: RefObject<HTMLAudioElement | null>;
    activeTrack: ITrack;
    isPlaying: boolean;
    trackUrl?: string;
    handlePrevTrackSwitch: () => void;
    handleNextTrackSwitch: () => void;
}

const PlayerControls = (props: IPlayerControls) => {
    const {
        audioRef,
        activeTrack,
        isPlaying,
        trackUrl,
        handlePrevTrackSwitch,
        handleNextTrackSwitch
    } = props;

    return (
        <div className={style.containerPlayerControls}>
            <audio
                ref={audioRef}
                src={trackUrl}>
            </audio>
            <PrevSwitchTrackButton
                handlePrevTrackSwitch={handlePrevTrackSwitch}/>
            <PlayPauseButton
                isPlaying={isPlaying}
                track={activeTrack}/>
            <NextSwitchTrackButton
                handleNextTrackSwitch={handleNextTrackSwitch}/>
        </div>
    )
};

export default PlayerControls;
