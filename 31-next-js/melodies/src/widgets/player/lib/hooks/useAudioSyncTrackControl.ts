import React, {useEffect} from "react";
import {ITrack} from "@/shared/lib/store/types/tracksPublic";
import {TRepeatMode} from "@/shared/lib/store/reducers/playerSlice";

const useAudioSyncTrackControl = (
    audioRef: React.RefObject<HTMLAudioElement | null>,
    isPlaying: boolean,
    activeTrack: null | ITrack,
    volume: number,
    repeatMode: TRepeatMode,
    handleNextTrackSwitch: () => void,
    isMuted: boolean,
    trackUrl?: string,
    isLooping?: boolean,
    ) => {

    // Этот эффект запускается каждый раз, когда меняется переменная `isPlaying`.
    useEffect(() => {
        const playAudio = async () => {
            if (!audioRef.current) return;
            try {
                if (isPlaying&& activeTrack) {
                    // Если isPlaying = true и трек выбран, вызываем метод .play()
                   await audioRef.current.play();
                } else {
                    // В противном случае ставим на паузу.
                     audioRef.current.pause();
                }
            } catch (error) {
                if (error instanceof Error && error.name === 'AbortError') {
                    console.log('Playback was interrupted, ignoring...');
                } else {
                    console.error('Play error:', error);
                }
            }
        };
        playAudio().catch((error) => console.error('PlayAudio failed:', error));
    }, [isPlaying, activeTrack, audioRef]); // ← когда isPlaying меняется, запускаем или останавливаем аудио ← срабатывает при каждом изменении isPlaying

    // 🔥 ОБНОВЛЯЕМ SRC АУДИО ПРИ СМЕНЕ ТРЕКА
    useEffect(() => {
        if (!audioRef.current || !trackUrl) return;

        const wasPlayingTrack = isPlaying; // Запоминаем, играла ли музыка ДО того, как мы начали менять трек.

        audioRef.current.src = trackUrl;  // Меняем источник аудио на новый URL. src
        audioRef.current.load(); // .load() перезагружает аудио-элемент с новым источником.
        audioRef.current.muted = isMuted;

        if (wasPlayingTrack && activeTrack) {
            const playNewTrack = async () => {
                if (!audioRef.current) return;
                try {
                   await audioRef.current.play();  // Если музыка играла до смены трека, запускаем новый трек.
                } catch (error) {
                    if (error instanceof Error && error.name === 'AbortError') {
                        console.log('TrackRow change interrupted, ignoring...');
                    }
                }
            }
            playNewTrack().catch((error) => console.error('PlayAudio failed:', error));
        }
    }, [trackUrl, activeTrack, audioRef, isPlaying, isMuted]); // ← зависит от URL трека

    // Синхронизация громкости (Redux → аудио)
    useEffect(() => {
        // Устанавливаем громкость HTML-элемента.
        // `volume` в Redux хранится в диапазоне 0-100, а HTML5 Audio использует 0-1.
        // Поэтому мы делим на 200? Это странно. Должно быть `/ 100`.
        if (!audioRef.current) return;
        audioRef.current.volume = volume / 100;
    }, [volume, audioRef]);

    useEffect(() => {
        if (!audioRef.current) return;
        audioRef.current.muted = isMuted;
    }, [isMuted, audioRef]);

    useEffect(() => {
        if (audioRef.current) {
            // const wasPlayingTrack = isPlaying;

            audioRef.current.loop = repeatMode === "one";
            // audioRef.current.load();
            //
            // if (wasPlayingTrack) {
            //     const playNewTrack = async () => {
            //         if (!audioRef.current) return;
            //         try {
            //             await audioRef.current.play();
            //         } catch (error) {
            //             if (error instanceof Error && error.name === 'AbortError') {
            //                 console.log('TrackRow change interrupted, ignoring...');
            //             }
            //         }
            //     }
            //     playNewTrack().catch((error) => console.error('PlayAudio failed:', error));
            // }
        }
    }, [audioRef, isLooping, repeatMode]);
    
    useEffect(() => {
        if(!audioRef.current) return;

        const handleEnded = () => {
            if(repeatMode === "all") {
                handleNextTrackSwitch()
            } if(repeatMode === "none" && audioRef.current) {
                audioRef.current.loop = false
            }
        };

        const audio = audioRef.current;
        audio.addEventListener("ended", handleEnded);

        return () => audio?.removeEventListener("ended", handleEnded);
    }, [audioRef, repeatMode, handleNextTrackSwitch])

};

export default useAudioSyncTrackControl;