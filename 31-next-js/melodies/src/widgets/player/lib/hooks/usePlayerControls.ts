import {RefObject} from "react";
import {useAppDispatch, useAppSelector} from "@/shared/lib/store/hooks/hooks";
import {
    nextTrackSwitch,
    prevTrackSwitch,
    setCurrentTimes,
    setToggleMute,
    setVolume,
} from "@/shared/lib/store/reducers/playerSlice";
// import {RootState} from "@/store/store";

interface IUsePlayerControlsProps {
    audioRef: RefObject<HTMLAudioElement | null>;
}

const usePlayerControls = ({ audioRef }: IUsePlayerControlsProps) => {
    const dispatch = useAppDispatch();
    const { isMuted } = useAppSelector((state) => state.player);

    // Вызывается при изменении ползунка прогресса (перемотка).
    const handleProgressChange  = (newTime: number) => {
        // const newTime = Number(e.target.value);
        if (audioRef.current) {
            // Обновляем время в самом аудио-элементе.
            audioRef.current.currentTime = newTime;
        }
        // Обновляем время в Redux
        dispatch(setCurrentTimes(Number(newTime)));
    };

    // Вызывается при изменении ползунка громкости.
    const handleVolume = (newTime: number) => {
        // Сохраняем новое значение громкости в Redux.
        dispatch(setVolume(Number(newTime)));
    };

    // Вызывается при клике по кнопке mute/unmute.
    const handleToggleMuted = () => {
        if(!audioRef.current) return;
        // Меняем состояние `isMuted` в Redux.
        dispatch(setToggleMute());
        // Применяем состояние `muted` к аудио-элементу.
        audioRef.current.muted = !isMuted;
    };

    const handlePrevTrackSwitch = () => {
        if(!audioRef.current) return;
        dispatch(prevTrackSwitch());
    };

    const handleNextTrackSwitch = () => {
        if(!audioRef.current) return;
        dispatch(nextTrackSwitch())
    };

    return {
        handleProgressChange,
        handleVolume,
        handleToggleMuted,
        handlePrevTrackSwitch,
        handleNextTrackSwitch
    };
};

export default usePlayerControls;