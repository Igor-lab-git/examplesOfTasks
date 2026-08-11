import {useDispatch, useSelector} from "react-redux";
import {RootState} from "@/store/store";
import {playTrackWithQueue, toggleIsPlaying} from "@/store/reducers/playerSlice";
import {ITrack} from "@/store/types/tracksPublic";
import {useCallback, useMemo} from "react";

const useSelectTrackFromTheList = (track: ITrack, queue: ITrack[] | []) => {
    const dispatch = useDispatch();

    const {isPlaying, activeTrack} = useSelector((state: RootState) => state.player);

    const isQueueEmpty = queue.length === 0;

    const handlePlayAndPauseTrack = useCallback(() => {
        const isThisPlayingTrack = activeTrack?.id === track.id;

        if(isQueueEmpty) return;

        if(isThisPlayingTrack) {
            dispatch(toggleIsPlaying());
        } else {
            dispatch(playTrackWithQueue({track, queue}));
        }
    }, [activeTrack?.id , track.id, queue,  isQueueEmpty])

    const isCurrentTrack = useMemo(() => {
        return activeTrack?.id === track.id && isPlaying;
    }, [activeTrack?.id, track.id, isPlaying]);

    return {
        handlePlayAndPauseTrack,
        isCurrentTrack
    };
};

export default useSelectTrackFromTheList;