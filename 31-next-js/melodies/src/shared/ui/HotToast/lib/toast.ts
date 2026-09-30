import { TOAST_TYPES } from "./types";
import { TToastPosition, TTypeToastMessage } from "@/shared/constants/toastConstants";
import store from "@/shared/lib/store/store";
import {showToast} from "@/shared/lib/store/reducers/hotToastSlice";

const show = (
    message: string,
    typeToast: TTypeToastMessage,
    position: TToastPosition,
    duration: number,
) => {
    store.dispatch(showToast({ message, typeToast, position, duration }))
};

export const toast = {
    success: (message: string, position: TToastPosition, duration: number) => {
        show(message, TOAST_TYPES.SUCCESS, position, duration)
    },
    error: (message: string, position: TToastPosition, duration: number) => {
        show(message, TOAST_TYPES.ERROR, position, duration)
    },
    info: (message: string, position: TToastPosition, duration: number) => {
        show(message, TOAST_TYPES.INFO, position, duration)
    },
    warning: (message: string, position: TToastPosition, duration: number) => {
        show(message, TOAST_TYPES.WARNING, position, duration)
    }
};

