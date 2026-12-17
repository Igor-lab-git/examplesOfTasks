"use client";
import style from "./ButtonTrackContextMenu.module.scss";
import {BaseButton} from "@/shared";

// interface IButtonTrackContextMenu {
//     trackId: string;
//     openMenu: (button: React.RefObject<HTMLButtonElement | null>, id: string) => void;
// }

const ButtonTrackContextMenu = () => {

    return (
        <BaseButton
            ariaLabel={"Лайкнуть трек"}
            aria-hidden="true"
            aria-live="off"
            type="button"
            className={`btn-reset ${style.buttonContextUi}`}>
            <span className={style.buttonLine}></span>
            <span className={style.buttonLine}></span>
            <span className={style.buttonLine}></span>
        </BaseButton>
    )
};

export default ButtonTrackContextMenu;
