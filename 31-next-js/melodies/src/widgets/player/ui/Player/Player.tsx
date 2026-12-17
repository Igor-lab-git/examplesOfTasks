'use client';
import {CSSProperties, useRef} from "react";
import usePlayerControls from "../../lib/hooks/usePlayerControls";
import useAudioEvents from "../../lib/hooks/useAudioEvents";
import useAudioSyncTrackControl from "../../lib/hooks/useAudioSyncTrackControl";
import PlayerControls from "../PlayerControls/PlayerControls";
import SoundToggleButton from "../SoundToggleButton/SoundToggleButton";
import useIsMounted from "@/shared/lib/hooks/useIsMounted";
import SoundProgress from "@/widgets/player/ui/SoundProgress/SoundProgress";
import {useHover} from "@/shared/lib/hooks/useHover";
import TrackProgressBar from "@/widgets/player/ui/TrackProgressBar/TrackProgressBar";
import MixQueueButton from "@/widgets/player/ui/MixQueueButton/MixQueueButton";
import RepeatModeButton from "@/widgets/player/ui/RepeatModeButton/RepeatModeButton";
import {useAppSelector} from "@/shared/lib/store/hooks/hooks";
import TrackCard from "@/entities/track-card";
import style from "./Player.module.scss";
import {useDominantColor} from "@/widgets/player/lib/hooks/useDominantColor";
import SkeletonPlayer from "@/widgets/player/ui/SkeletonPlayer/SkeletonPlayer";

const Player = () => {
    const audioRef = useRef<HTMLAudioElement>(null);  //содержать ссылку на DOM-элемент <audio чтобы напрямую управлять воспроизведением (play, pause, менять src) //useRef создает объект, который сохраняется между рендерами.
    const isMounted = useIsMounted();
    const progressHover = useHover();
    const soundHover = useHover();

    // 📌 САМОЕ ГЛАВНОЕ (запомни)
    // Redux хранит состояние → usePlayerControls меняет Redux.
    //     Redux меняется → useAudioSyncTrackControl применяет изменения к <audio>.
    //     Аудио-элемент → useAudioEvents слушает его события и обновляет Redux.
    //     Ошибка AbortError — это просто предупреждение о том, что ты не обработал Promise от play().
    //     Исправление — оберни play() в try/catch или .catch().
    const {
        isPlaying,
        activeTrack,
        volume,
        duration,
        currentTime,
        isMuted,
        isLooping,
        repeatMode
    } = useAppSelector((state) => state.player);

    const trackUrl = activeTrack?.attributes?.attachments[0]?.url ?? "";
    const {
        handleProgressChange,
        handleVolume,
        handleToggleMuted,
        handlePrevTrackSwitch,
        handleNextTrackSwitch
    } = usePlayerControls({audioRef});

    useAudioEvents(audioRef, trackUrl);

    useAudioSyncTrackControl(
        audioRef,
        isPlaying,
        activeTrack,
        volume,
        repeatMode,
        handleNextTrackSwitch,
        isMuted,
        trackUrl,
        isLooping,
    );

    const { color } = useDominantColor(activeTrack?.attributes?.images?.main[0]?.url);
    const bgColor = color?.hex;

    if(!isMounted || !activeTrack || !trackUrl) return <SkeletonPlayer/>;

        return (
            <section
                onMouseEnter={progressHover.onMouseEnter}
                onMouseLeave={progressHover.onMouseLeave}
                className={`${style.player}`}
                style={{'--player-average-color-background': bgColor} as CSSProperties}>

                <TrackProgressBar
                    left={Math.ceil(currentTime)}
                    right={Math.ceil(duration)}
                    isHover={progressHover.isHover}
                    onChange={handleProgressChange}/>

                <div
                    className={style.containerInner}>
                    <TrackCard
                        track={activeTrack}/>
                    <div
                        className={style.containerControls}>
                        <RepeatModeButton/>
                        <PlayerControls
                            key={trackUrl}
                            audioRef={audioRef}
                            isPlaying={isPlaying}
                            activeTrack={activeTrack}
                            trackUrl={trackUrl}
                            handlePrevTrackSwitch={handlePrevTrackSwitch}
                            handleNextTrackSwitch={handleNextTrackSwitch}/>
                            <MixQueueButton/>
                    </div>
                    <div
                        onMouseEnter={soundHover.onMouseEnter}
                        onMouseLeave={soundHover.onMouseLeave}
                        className={style.containerVolume}>
                        <SoundToggleButton
                            isMuted={isMuted}
                            handleToggleMuted={handleToggleMuted}/>
                        <SoundProgress
                            isMuted={isMuted}
                            left={volume}
                            right={100}
                            isHover={soundHover.isHover}
                            onChange={handleVolume}/>
                    </div>
                </div>
            </section>
        )
};

export default Player;

