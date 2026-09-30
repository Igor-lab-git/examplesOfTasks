"use client";
import Image from "next/image";
import {ORDER_CONFIG_SWITCH_BTN} from "@/widgets/player/config/costants";
import {useAppDispatch, useAppSelector} from "@/shared/lib/store/hooks/hooks";
import {mixOrderQueueTracks} from "@/shared/lib/store/reducers/playerSlice";
import {BaseButton} from "@/shared";
import style from "./MixQueueButton.module.scss";

const MixQueueButton = () => {
    const dispatch = useAppDispatch();
    const isMixed = useAppSelector((state) => state.player.isMixed);
    const config = isMixed ? "shuffleQueue" : "originalQueue";

    const handleMixQueueTacks = () => {
        dispatch(mixOrderQueueTracks());
    }

    return (
        <>
            <BaseButton
                className={style.mixQueueButton}
                title={ORDER_CONFIG_SWITCH_BTN[config].label}
                aria-label={ORDER_CONFIG_SWITCH_BTN[config].label}
                type={'button'}
                onClick={handleMixQueueTacks}>
                <Image
                    src={ORDER_CONFIG_SWITCH_BTN[config].icon}
                    alt={""}
                    width={25}
                    height={25}/>
            </BaseButton>
        </>
    );
};

export default MixQueueButton;