import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import {getValueLocalStorage, setValueLocalStorage} from "@/shared/lib";
import {ITrack} from "@/shared/lib/store/types/tracksPublic";

export type TRepeatMode = "none" | "one" | "all";

interface IPlayTrackWithQueuePayload {
    track: null | ITrack;
    queue: ITrack[] | [];
}

interface IInitialState {
    activeTrack: ITrack | null;
    queue: ITrack[] | [];
    mixedQueue: ITrack[] | [];
    originalQueue: ITrack[] | [];
    currentIndexTrack: number;
    volume: number;
    duration: number;
    currentTime: number;
    isPlaying: boolean;
    isLooping: boolean;
    repeatMode: TRepeatMode;
    isMuted: boolean;
    isMixed: boolean;
}

const getStateToLocalStorage = (): Partial<IInitialState> => {
   try {
       const getValue =  getValueLocalStorage("playerState");

       if(getValue) return  getValue;
   }catch (e) {
       console.log(e)
   }
    return {};
};

const savedState = getStateToLocalStorage()

const initialState: IInitialState = {
    activeTrack: savedState.activeTrack ?? null,
    queue: savedState.queue ?? [],
    mixedQueue: savedState.mixedQueue ?? [],
    originalQueue: savedState.originalQueue ?? [],
    currentIndexTrack: savedState.currentIndexTrack ??  -1,
    volume: savedState.volume ??  30, //громкость | объем
    duration: savedState.duration ??  0, //продолжительность
    currentTime: savedState.currentTime ?? 0,
    isPlaying: savedState.isPlaying ?? false,
    isLooping: savedState.isLooping ?? false,
    repeatMode: savedState.repeatMode ?? "none",
    isMuted: savedState.isMuted ?? false, //отключен
    isMixed: savedState.isMixed ?? false,
};

const saveStateToLocalStorage = (state: IInitialState) => {
    try {
        const toSave = {
            activeTrack: state.activeTrack,
            queue: state.queue,
            mixedQueue: state.mixedQueue,
            originalQueue: state.originalQueue,
            currentIndexTrack: state.currentIndexTrack,
            volume: state.volume,
            duration: state.duration,
            currentTime: state.currentTime,
            isPlaying: state.isPlaying,
            isLooping: state.isLooping,
            repeatMode: state.repeatMode ?? "none",
            isMuted: state.isMuted,
            isMixed: state.isMixed,
        }
        setValueLocalStorage("playerState", toSave)
    } catch (e) {
        console.log(e)
    }
}

const playerSlice = createSlice({
    name: "player",
    initialState: initialState,
    reducers: {
        playTrack: (state, action: PayloadAction<ITrack>) => {
            state.activeTrack = action.payload;
            state.isPlaying = true;
            saveStateToLocalStorage(state);
        },
        toggleIsPlaying: (state) => {
            state.isPlaying = !state.isPlaying;
            saveStateToLocalStorage(state);
        },
        toggleRepeatMode: (state, action:PayloadAction<TRepeatMode>) => {
            if(action.payload === "one") {
                state.repeatMode = "one";
            } else if(action.payload === "all") {
                state.repeatMode = "all";
            } else {
                state.repeatMode = "none";
            }
            saveStateToLocalStorage(state);
        },
        mixOrderQueueTracks: (state) => {
            if(state.queue.length === 0) return;

            state.isMixed = !state.isMixed;

            const currentActiveTrack = state.activeTrack;

            const updateIndexInQueue = (queueTracks: ITrack[]) => {
                if(state.activeTrack) {
                    const fountNewIndex = queueTracks.findIndex((track) => track.id === currentActiveTrack?.id);
                    state.currentIndexTrack = fountNewIndex !== -1 ? fountNewIndex : 0;
                }
            }

            if(state.isMixed) {
                state.originalQueue = [...state.queue];
                const mixedTracks = [...state.queue];

                for(let i = mixedTracks.length -1; i > 0; i--) {
                    const randomIndex = Math.floor(Math.random() * (i + 1));

                    const temp = mixedTracks[i];
                    mixedTracks[i] = mixedTracks[randomIndex];
                    mixedTracks[randomIndex] = temp;
                }
                state.mixedQueue = mixedTracks;
                state.queue = state.mixedQueue;

                updateIndexInQueue(state.mixedQueue);
                // console.log('mixOrderQueueTracks called', state.isMixed,
                //     state.originalQueue, state.mixedQueue, state.queue);
            } else {
                state.queue = state.originalQueue;
                state.mixedQueue = [];
                state.originalQueue = [];

                updateIndexInQueue(state.queue);
                // console.log('mixOrderQueueTracks called', state.isMixed,
                //     state.originalQueue, state.mixedQueue, state.queue);
            }
            saveStateToLocalStorage(state);
        },
        setVolume: (state, action: PayloadAction<number>) => {
            state.volume = action.payload;
            saveStateToLocalStorage(state);
        },
        setDuration: (state, action: PayloadAction<number>) => {
            state.duration = action.payload;
            saveStateToLocalStorage(state);
        },
        setCurrentTimes: (state, action: PayloadAction<number>) => {
            state.currentTime = action.payload;
            saveStateToLocalStorage(state);
        },
        setToggleMute: (state) => {
            state.isMuted = !state.isMuted;
            saveStateToLocalStorage(state);
        },
        playTrackWithQueue: (state, action: PayloadAction<IPlayTrackWithQueuePayload>) => {
            const {track, queue} = action.payload;

            const targetQueue = state.isMixed ? state.queue : queue;

            const findCurrentIndexTrack = targetQueue.findIndex(t => t.id === track?.id);

            state.activeTrack = track;
            state.queue = targetQueue;
            state.currentIndexTrack = findCurrentIndexTrack;
            state.isPlaying = true;
            state.currentTime = 0;
            if(!state.isMixed) {

                state.mixedQueue = [];
                state.originalQueue = [];
            }
            saveStateToLocalStorage(state);
        },
        prevTrackSwitch: (state) => {
            if(state.queue.length === 0) return;
            if(state.currentIndexTrack > 0) {
                state.currentIndexTrack--;
                state.activeTrack = state.queue[state.currentIndexTrack];
                state.currentTime = 0;
                state.isPlaying = true;
            }
            saveStateToLocalStorage(state);
        },
        nextTrackSwitch: (state) => {
            const reset = () => {
                state.currentTime = 0;
                state.isPlaying = true;
            }

            if(state.queue.length === 0) return;

            if(state.currentIndexTrack < state.queue.length - 1) {
                state.currentIndexTrack++;
                state.activeTrack = state.queue[state.currentIndexTrack];
                reset();
            } else if(state.currentIndexTrack === state.queue.length - 1 && state.repeatMode === "all") {
                state.currentIndexTrack = 0;
                state.activeTrack = state.queue[0];
                reset();
            }
            saveStateToLocalStorage(state);
        }
    }
});

export const {
    playTrack,
    toggleIsPlaying,
    setVolume,
    setCurrentTimes,
    setToggleMute,
    setDuration,
    playTrackWithQueue,
    prevTrackSwitch,
    nextTrackSwitch,
    toggleRepeatMode,
    mixOrderQueueTracks,
} = playerSlice.actions;
export default playerSlice.reducer;