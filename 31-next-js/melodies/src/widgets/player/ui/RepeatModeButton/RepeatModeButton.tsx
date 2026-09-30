"use client";
import Image from "next/image";
import {REPEAT_CONFIG_SWITCH_BTN} from "@/widgets/player/config/costants";
import {useAppDispatch, useAppSelector} from "@/shared/lib/store/hooks/hooks";
import {toggleRepeatMode} from "@/shared/lib/store/reducers/playerSlice";
import {BaseButton} from "@/shared";
import style from "./RepeatModeButton.module.scss";

const RepeatModeButton = () => {
    const dispatch = useAppDispatch();
    const repeatMode = useAppSelector((state) => state.player.repeatMode);
    const config = REPEAT_CONFIG_SWITCH_BTN[repeatMode];

    const handleToggleMode = () => {
        dispatch(toggleRepeatMode(config.next))
    }

    return (
        <>
            <BaseButton
                type={'button'}
                title={config.label}
                aria-label={config.label}
                onClick={handleToggleMode}
                className={style.repeatModeButton}>
                <Image
                    src={config.icon}
                    alt={"icon repeat button"}
                    width={30}
                    height={30}/>
            </BaseButton>
        </>
    );
};

export default RepeatModeButton;