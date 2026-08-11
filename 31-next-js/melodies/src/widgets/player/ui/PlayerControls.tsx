"use client";
import {RefObject} from 'react';
import style from "./PlayerControls.module.scss";
import PrevSwitchTrackButton from './PrevSwitchTrackButton';
import PlayAndPauseButton from './PlayAndPauseButton';
import NextSwitchTrackButton from './NextSwitchTrackButton';

interface IPlayerControls {
    audioRef: RefObject<HTMLAudioElement | null>;
    togglePlay: () => void;
    isPlaying: boolean;
    trackUrl?: string;
    handlePrevTrackSwitch: () => void;
    handleNextTrackSwitch: () => void;
};

const PlayerControls = ({audioRef, togglePlay, isPlaying, trackUrl, handlePrevTrackSwitch, handleNextTrackSwitch}: IPlayerControls) => {

    return (
        <div className={style.containerPlayerControls}>
            <audio
                ref={audioRef}
                src={trackUrl}>
            </audio>
            <PrevSwitchTrackButton
                handlePrevTrackSwitch={handlePrevTrackSwitch}/>
            <PlayAndPauseButton
                isPlaying={isPlaying}
                togglePlay={togglePlay}/>
            <NextSwitchTrackButton
                handleNextTrackSwitch={handleNextTrackSwitch}/>
        </div>
    )
};

export default PlayerControls;
