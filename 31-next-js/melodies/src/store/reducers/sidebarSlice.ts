import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface IInitialState {
    isOpen: boolean
}

const initialState: IInitialState = {
    isOpen: true
}

const sidebarSlice = createSlice({
    name: "sidebar",
    initialState: initialState,
    reducers: {
        toggleSidebar: (state) => {
            state.isOpen = !state.isOpen
        },
        setOpen: (state, action: PayloadAction<boolean>) => {
            state.isOpen = action.payload
        }
    }
});

export const {toggleSidebar, setOpen} = sidebarSlice.actions;
export default sidebarSlice.reducer;