'use client';
import TrackImage from "@/entities/track/ui/TrackImage";
import {TrackInfo} from "@/entities/track/ui/TrackInfo";
import { useDispatch, useSelector} from "react-redux";
import {RootState} from "@/store/store";
import { useRef } from "react";
import style from "./Player.module.scss";
import useIsMounted from "@/shared/lib/hooks/useIsMounted";
import usePlayerControls from "../lib/hooks/usePlayerControls";
import useAudioEvents from "../lib/hooks/useAudioEvents";
import useAudioSyncTrackControl from "../lib/hooks/useAudioSyncTrackControl";
import TrackProgress from "./TrackProgress";
import PlayerControls from "./PlayerControls";
import SoundToggleButton from "./SoundToggleButton";
import {mixOrderQueueTracks, toggleRepeatMode} from "@/store/reducers/playerSlice";

const Player = () => {
    // useRef создает объект, который сохраняется между рендерами.
    // audioRef.current будет содержать ссылку на DOM-элемент <audio>.
    // Это нужно, чтобы напрямую управлять воспроизведением (play, pause, менять src).
    const audioRef = useRef<HTMLAudioElement>(null);
    const isMounted = useIsMounted();
    const dispatch = useDispatch()

    // 📌 САМОЕ ГЛАВНОЕ (запомни)
    // Redux хранит состояние → usePlayerControls меняет Redux.
    //     Redux меняется → useAudioSyncTrackControl применяет изменения к <audio>.
    //     Аудио-элемент → useAudioEvents слушает его события и обновляет Redux.
    //     Ошибка AbortError — это просто предупреждение о том, что ты не обработал Promise от play().
    //     Исправление — оберни play() в try/catch или .catch().

    const { isPlaying, activeTrack, volume, duration, currentTime, isMuted, isLooping, repeatMode, isMixed } = useSelector((state: RootState) => state.player);
    const trackUrl = activeTrack?.attributes?.attachments[0]?.url ?? "";
    const {
        togglePlay,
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
        trackUrl,
        isLooping,
    );

    const handleToggleMode = () => {
        if (repeatMode === 'none') {
            dispatch(toggleRepeatMode('one'));
        } else if (repeatMode === 'one') {
            dispatch(toggleRepeatMode('all'));
        } else if (repeatMode === 'all') {
            dispatch(toggleRepeatMode('none'));
        }
    }

    const handleMixQueueTacks = () => {
        dispatch(mixOrderQueueTracks());
    }

    if(!isMounted || !activeTrack || !trackUrl) return <div className={style.player}></div>;

        return (
        <div className={`${style.player}`}>
            <div className={style.playerContainerInner}>
                <div className={style.containerInfo}>
                    <TrackImage
                        image={activeTrack?.attributes?.images?.main[0]?.url}/>
                    <TrackInfo
                        trackId={activeTrack?.id}
                        executor={activeTrack?.relationships?.artists?.data[0]?.type}
                        nameTrack={activeTrack.attributes.title}/>
                </div>

                <div className={style.containerControls}>
                    <TrackProgress
                        left={Math.ceil(currentTime)}
                        right={Math.ceil(duration)}
                        onChange={handleProgressChange}/>
                    <PlayerControls
                        key={trackUrl}
                        audioRef={audioRef}
                        togglePlay={togglePlay}
                        isPlaying={isPlaying}
                        trackUrl={trackUrl}
                        handlePrevTrackSwitch={handlePrevTrackSwitch}
                        handleNextTrackSwitch={handleNextTrackSwitch}/>
                </div>
                <button onClick={handleToggleMode}>
                       {repeatMode === 'none' && '🔁 Нет повтора'}
    {repeatMode === 'one' && '🔂 Повтор одного'}
    {repeatMode === 'all' && '🔁 Повтор всех'}
                </button>
                <button onClick={handleMixQueueTacks}>
                    {isMixed ? "random order" : "reproduce the order"}
                </button>

                <div className={style.containerVolume}>
                    <SoundToggleButton
                        isMuted={isMuted}
                        handleToggleMuted={handleToggleMuted}/>
                    <TrackProgress
                        left={volume}
                        right={100}
                        onChange={handleVolume}/>
                </div>
            </div>
        </div>
        )
        };

        export default Player;
