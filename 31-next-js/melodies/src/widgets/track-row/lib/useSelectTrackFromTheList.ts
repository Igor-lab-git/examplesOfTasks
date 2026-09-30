import {useCallback, useMemo} from "react";
import {ITrack} from "@/shared/lib/store/types/tracksPublic";
import {useAppDispatch, useAppSelector} from "@/shared/lib/store/hooks/hooks";
import {playTrackWithQueue, toggleIsPlaying} from "@/shared/lib/store/reducers/playerSlice";

const useSelectTrackFromTheList = (track: ITrack, queue: ITrack[] = []) => {
    const dispatch = useAppDispatch();
    const {isPlaying, activeTrack} = useAppSelector((state) => state.player);

    const handlePlayAndPauseTrack = useCallback(() => {
        const isThisPlayingTrack = activeTrack?.id === track.id;

        // if(isQueueEmpty) return;

        if(isThisPlayingTrack) {
            dispatch(toggleIsPlaying());
        } else if(queue.length > 0){
            dispatch(playTrackWithQueue({track, queue}));
        }
    }, [activeTrack?.id , track, queue, dispatch])

    const isCurrentTrack = useMemo(() => {
        return activeTrack?.id === track.id && isPlaying;
    }, [activeTrack?.id, track.id, isPlaying]);

    return {
        handlePlayAndPauseTrack,
        isCurrentTrack
    };
};

export default useSelectTrackFromTheList;