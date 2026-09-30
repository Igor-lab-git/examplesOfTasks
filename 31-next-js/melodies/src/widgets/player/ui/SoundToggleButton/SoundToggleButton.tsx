"use client";
import React from 'react';
import Image from 'next/image';
import volumeIconOn from "@/shared/assets/icons/player/volume-icon-on.svg";
import volumeIconOff from "@/shared/assets/icons/player/volume-icon-off.svg";
import style from "./SoundToggleButton.module.scss";
import {BaseButton} from "@/shared";

interface ITrackVolumeButton {
    isMuted: boolean;
    handleToggleMuted: () => void;
}

const SoundToggleButton = ({ isMuted, handleToggleMuted}: ITrackVolumeButton) => {
    const label = isMuted ? "sound is off" : "sound is on";

    return (
        <>
            <BaseButton
                onClick={handleToggleMuted}
                className={style.buttonTrackVolumeButton}
                ariaLabel={label}
                type={"button"}>
                <Image
                    src={isMuted ? volumeIconOff : volumeIconOn}
                    alt={label}
                    width={25}
                    height={25}/>
            </BaseButton>
        </>
    )
};

export default SoundToggleButton;
