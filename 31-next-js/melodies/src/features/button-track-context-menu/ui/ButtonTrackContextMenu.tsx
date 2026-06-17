"use client";
import React, { useRef } from 'react'
import style from "./ButtonTrackContextMenu.module.scss";

// interface IButtonTrackContextMenu {
//     trackId: string;
//     openMenu: (button: React.RefObject<HTMLButtonElement | null>, id: string) => void;
// }

const ButtonTrackContextMenu = () => {

    return (
        <button
            style={{}}
            aria-label="Лайкнуть трек"
            aria-hidden="true"
            aria-live="off"
            type="button"
            className={`btn-reset ${style.buttonContextUi}`}>
            <span className={style.buttonLine}></span>
            <span className={style.buttonLine}></span>
            <span className={style.buttonLine}></span>
        </button>
    )
};

export default ButtonTrackContextMenu;
