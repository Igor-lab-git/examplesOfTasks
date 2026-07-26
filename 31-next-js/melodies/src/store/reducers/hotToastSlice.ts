import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TOAST_POSITION, TOAST_TYPES_MESSAGE, TToastPosition, TTypeToastMessage } from "@/shared";

const DEFAULT_DURATION: number = 300;

interface IInitialState {
    message: string | null;
    typeToast: TTypeToastMessage | null;
    isVisible: boolean;
    position: TToastPosition | "";
    duration: number;
};

type TShowToastPayload = Omit<IInitialState, "isVisible">;

const initialState: IInitialState = {
    message: null,
    typeToast: null,
    isVisible: false,
    position: TOAST_POSITION.BOTTOM_RIGHT,
    duration: DEFAULT_DURATION,
};

export const hotToastSlice = createSlice({
    name: "hotToast",
    initialState: initialState,
    reducers: {
        showToast: (state, action: PayloadAction<TShowToastPayload>) => {
            state.message = action.payload.message || "";
            state.typeToast = action.payload.typeToast || TOAST_TYPES_MESSAGE.SUCCESS;
            state.position = action.payload.position || TOAST_POSITION.BOTTOM_RIGHT;
            state.duration = action.payload.duration || DEFAULT_DURATION;
            state.isVisible = true;
        },
        hideToast: (state) => {
            state.message = null;
            state.typeToast = null;
            state.position = TOAST_POSITION.BOTTOM_RIGHT;
            state.isVisible = false;
        },
        resetToast: () => initialState,
    }
});

export const { showToast, hideToast, resetToast } = hotToastSlice.actions;
export default hotToastSlice.reducer;