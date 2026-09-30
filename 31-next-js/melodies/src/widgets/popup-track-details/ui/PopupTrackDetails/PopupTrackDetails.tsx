"use client";
import {useAppDispatch, useAppSelector} from "@/shared/lib/store/hooks/hooks";
import {
    clearModal,
    closeModal,
    selectModalEntityType,
    selectModalIsOpen,
} from "@/shared/lib/store/reducers/modalDetailSlice";
import {BasePopup, CommonOverlay} from "@/shared";
import TrackDetailsContent from "@/widgets/popup-track-details/ui/TrackDetailsContent/TrackDetailsContent";
import style from "./PopupTrackDetails.module.scss";

const PopupTrackDetails = () => {
    const dispatch = useAppDispatch();
    const entityType = useAppSelector(selectModalEntityType);
    const isOpenModal = useAppSelector(selectModalIsOpen);

    const handleCloseModal = () => {
        dispatch(closeModal());
        dispatch(clearModal());
    };

    return (
        <section>
            <CommonOverlay
                onClick={handleCloseModal}
                isOpen={isOpenModal}>
                <BasePopup
                    className={`${style.modal}`}
                    positionOverlay={"right"}
                    positionBtnClose={"right"}
                    onClose={handleCloseModal}
                    isOpen={isOpenModal}>
                    {entityType === "track" && <TrackDetailsContent/>}
                </BasePopup>
            </CommonOverlay>
        </section>
    )
};


export default PopupTrackDetails;

//
// addedAt	Когда трек добавлен в систему	2026-07-01T13:00:32.147Z
// publishedAt	Когда трек опубликован (стал публичным)	2026-07-01T13:00:32.949Z
// updatedAt	Когда последний раз изменён	2026-09-24T20:57:28.776Z
// releaseDate	Официальная дата релиза (когда вышел у артиста)	null