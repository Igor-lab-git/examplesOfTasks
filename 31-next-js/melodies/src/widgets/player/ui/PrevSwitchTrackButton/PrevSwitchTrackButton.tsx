"use client";
import Image from "next/image";
import {BaseButton} from "@/shared";
import style from "./PrevSwitchTrackButton.module.scss";
import iconBackTrack from "@/shared/assets/icons/player/back-track-icon.svg";

interface IPrevTrackButton {
    handlePrevTrackSwitch: () => void;
}

const PrevSwitchTrackButton = ({handlePrevTrackSwitch}: IPrevTrackButton) => {
    return (
        <>
            <BaseButton
                onClick={handlePrevTrackSwitch}
                className={style.buttonBackTrack}
                ariaLabel="Previous track"
                type={"button"}>
                <Image
                    src={iconBackTrack}
                    alt="button prev track"
                    width={25}
                    height={25}/>
            </BaseButton>
        </>
    )
};
export default PrevSwitchTrackButton;

