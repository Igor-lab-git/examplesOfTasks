import React from 'react';
import style from "./BaseLayout.module.scss";
import {Player} from "@/widgets";

interface IBaseLayout {
    children?: React.ReactNode;
}

const BaseLayout = ({children}: IBaseLayout) => {
    return (
        <>
            <div className={`${style.containerChildren} custom-scroll`}>
                {children}
            </div>
            <Player/>
        </>
    );
};

export default BaseLayout;