import {ReactNode} from "react";
import style from "./PopupMobileManu.module.scss";
import {BasePopup} from "@/shared";

interface IOverlayHeaderManu {
    children: ReactNode;
    onClose: () => void;
    isOpen: boolean;
}

const PopupMobileManu = (props: IOverlayHeaderManu) => {
    const {
        children,
        onClose,
        isOpen,
    } = props;

    return (
        <BasePopup
            positionBtnClose={"top"}
            positionOverlay={"center"}
            onClose={onClose}
            isOpen={isOpen}
            className={style.popupMobileManu}>
            <div
                style={{position: "absolute", display: 'flex', flexDirection: 'column'}}>
                {children}
            </div>
        </BasePopup>);
};

export default PopupMobileManu;