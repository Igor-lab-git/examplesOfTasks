// ✅ modalDetailSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {RootState} from "@/shared/lib/store/store";

export type IEntityType = "track" | "artist";

interface IInitialState {
    entityId: string | null;
    entityType: IEntityType | null;
    isOpenModal: boolean;
}

interface IOpenModalPayload {
    entityId: string;
    entityType: IEntityType;
}

const initialState: IInitialState = {
    entityId: null,
    entityType: null,
    isOpenModal: false,
};

const modalDetailSlice = createSlice({
    name: "modalTrackDetails",
    initialState,
    reducers: {
        openModal: (state, action: PayloadAction<IOpenModalPayload>) => {
            state.entityId = action.payload.entityId;
            state.entityType = action.payload.entityType;
            state.isOpenModal = true;
        },
        closeModal: (state) => {
            state.isOpenModal = false;
        },
        clearModal: (state) => {
            state.entityId = null;
            state.entityType = null;
            state.isOpenModal = false;
        },
    },
});

// 👇 Селекторы — ТУТ ЖЕ, в конце файла
export const selectModalEntityId = (state: RootState) => state.modalTrackDetail.entityId;
export const selectModalEntityType = (state: RootState) => state.modalTrackDetail.entityType;
export const selectModalIsOpen = (state: RootState) => state.modalTrackDetail.isOpenModal;

export const { openModal, closeModal, clearModal } = modalDetailSlice.actions;
export default modalDetailSlice.reducer;