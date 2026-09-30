"use client";
import React from 'react';
import {Provider} from "react-redux";
import store from "@/shared/lib/store/store";

interface IStoreProvider {
    children: React.ReactNode;
}

const StoreProvider = ({children}: IStoreProvider) => {
    return (
        <Provider store={store}>{children}</Provider>
    )
};

export default StoreProvider;
