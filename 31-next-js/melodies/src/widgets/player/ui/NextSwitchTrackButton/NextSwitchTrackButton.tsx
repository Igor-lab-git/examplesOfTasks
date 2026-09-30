"use client";
import Image from "next/image";
import iconNextTrack from "@/shared/assets/icons/player/next-track-icon.svg";
import style from "./NextSwitchTrackButton.module.scss";
import {BaseButton} from "@/shared";

interface INextSwitchTrackButton {
    handleNextTrackSwitch: () => void;
}

const NextSwitchTrackButton = ({handleNextTrackSwitch}: INextSwitchTrackButton) => {
    return (
        <>
            <BaseButton
                onClick={handleNextTrackSwitch}
                className={style.buttonNextTrack}
                ariaLabel="Next track"
                type={"button"}>
                <Image
                    src={iconNextTrack}
                    alt="button next track"
                    width={25}
                    height={25}/>
            </BaseButton>
        </>
    )
};
export default NextSwitchTrackButton;

