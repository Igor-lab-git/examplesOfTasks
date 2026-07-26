import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface IArtist {
    id: string;
    name?: string;
};

export interface ITrackDetailes extends IArtist {
    id: string;
    title: string;
    lyrics: string;
    likesCount: number;
    addedAt: string;
};

export type IEntityData = ITrackDetailes;
export type IEntityType = "track" | "artist";

interface IInitialState {
    entityId: string | null;
    entityType: IEntityType | null;
    entityData: IEntityData | null;
    isOpenModal: boolean;
    isLoading: boolean;
    isError: boolean;
};

interface IOpenModalPayload {
    entityId: string;
    entityType: IEntityType;
};

const initialState: IInitialState = {
    entityId: null,
    entityType: null,
    entityData: null,
    isOpenModal: false,
    isLoading: false,
    isError: false,
};

const modalDetailSslice = createSlice({
    name: "modalTrackDetails",
    initialState: initialState,
    reducers: {
        openModal: (state, action: PayloadAction<IOpenModalPayload>) => {
            state.entityId = action.payload.entityId;
            state.entityType = action.payload.entityType;
            state.entityData = null;
            state.isOpenModal = true;
            state.isLoading = true;
            state.isError = false;
        },

        setModalData: (state: IInitialState, action: PayloadAction<IEntityData>) => {
            state.entityData = action.payload;
            state.isLoading = false;
            state.isError = false;
        },
        closeModal: (state) => {
            state.isOpenModal = false;
        },
        clearModal: (state) => {
            state.entityId = null;
            state.entityType = null;
            state.entityData = null;
            state.isOpenModal = false;
            state.isLoading = false;
            state.isError = false;
        },
        setModalError: (state, action: PayloadAction<boolean>) => {
            state.isError = action.payload;
            state.isLoading = false;
        }
    }
});

export const {
    openModal,
    setModalData,
    closeModal,
    clearModal,
    setModalError } = modalDetailSslice.actions;
export default modalDetailSslice.reducer