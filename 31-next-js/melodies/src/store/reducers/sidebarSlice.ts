import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {getValueLocalStorage, setValueLocalStorage} from "@/shared/lib";

interface IInitialState {
    isOpen: boolean
}

const getStateLocalStorage = (): boolean => {
    try {
        const getValue = getValueLocalStorage("sidebar");

        return getValue !== null && getValue !== undefined && typeof getValue === "boolean" ? getValue : true;
    } catch (e) {
        console.log(e);
        return true;
    }
}

const savedState = getStateLocalStorage()

const initialState: IInitialState = {
    isOpen: savedState
}

const sidebarSlice = createSlice({
    name: "sidebar",
    initialState: initialState,
    reducers: {
        toggleSidebar: (state) => {
            state.isOpen = !state.isOpen
            setValueLocalStorage("sidebar", state.isOpen )
        },
        setOpen: (state, action: PayloadAction<boolean>) => {
            state.isOpen = action.payload;
            setValueLocalStorage("sidebar", state.isOpen )
        }
    }
});

export const {toggleSidebar, setOpen} = sidebarSlice.actions;
export default sidebarSlice.reducer;