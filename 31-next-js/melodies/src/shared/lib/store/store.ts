import {configureStore} from "@reduxjs/toolkit";
import { setupListeners } from '@reduxjs/toolkit/query'
import playerReducer from "./reducers/playerSlice";
import authReducer from "./reducers/authSlice";
import modalTrackDetailsReducer from "./reducers/modalDetailSlice";
import hotToastReducer from "./reducers/hotToastSlice";
import sidebarReducer from "./reducers/sidebarSlice";
import melodiesStoreApi from "@/shared/lib/store/reducers/melodiesStoreApi";

export const store = configureStore({
    reducer: {
        [melodiesStoreApi.reducerPath]: melodiesStoreApi.reducer,
        player: playerReducer,
        auth: authReducer,
        modalTrackDetail: modalTrackDetailsReducer,
        hotToast: hotToastReducer,
        sidebar: sidebarReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(melodiesStoreApi.middleware),
});

export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
setupListeners(store.dispatch);