"use client";
import { useDispatch, useSelector } from "react-redux";
import style from "./ModalTrackDetails.module.scss";
import { RootState } from "@/store/store";
import { SlidePanel } from "@/shared/ui/SlidePanel";
import { clearModal, closeModal, setModalData } from "@/store/reducers/modalDetailSslice";
import { useGetDetailsTrackQuery } from "@/store/reducers/melodiesStoreApi";
import { useEffect } from "react";

interface IModalTrackDetails {
    isOpenSelect: boolean;
};

const DetailsModal = () => {
    const dispatch = useDispatch();
    const entityId = useSelector((state: RootState) => state.modalTrackDetail.entityId);
    const isOpenModal = useSelector((state: RootState) => state.modalTrackDetail.isOpenModal);
    const { data } = useGetDetailsTrackQuery(
        { trackId: entityId || "" },
        { skip: !entityId || !isOpenModal }
    );
    const entityData = useSelector((state: RootState) => state.modalTrackDetail.entityData);
    const entityType = useSelector((state: RootState) => state.modalTrackDetail.entityType);
    const isLoadingSelestor = useSelector((state: RootState) => state.modalTrackDetail.isLoading);
    console.log(entityData, "entityData");

    const trackDetails = {
        id: data?.data?.id || "",
        title: data?.data?.attributes?.title || "",
        lyrics: data?.data?.attributes?.lyrics || "",
        likesCount: data?.data?.attributes?.likesCount || 0,
        addedAt: data?.data?.attributes?.addedAt || "",
    }

    useEffect(() => {
        if (trackDetails && isOpenModal && !entityData) {
            dispatch(setModalData(trackDetails))
        }
    }, [data, isOpenModal]);

    const handleCloseModal = () => {
        dispatch(closeModal());
        dispatch(clearModal());
    };

    // console.log(data, "DetailsModal");
    

    return (
        <div className={`${isOpenModal ? style.show : ""} ${style.modal}`}>
            <SlidePanel />
            <button
                style={{ color: "white" }}
                onClick={(handleCloseModal)}>close</button>
            <h2>ModalTrackDetails</h2>
            {isLoadingSelestor ? (
                <h3>Loading...</h3>
            ) : (
                <>
                    <h1>name Track: {entityData?.title || "name  Track"}</h1>
                    {/* {entityType === "trackEmpty" && (
                <h1>name Track: {entityData. || "name  Track"}</h1>
                )} */}
                    <h3>lyrics: {entityData?.lyrics || "lyrics  Track"}</h3>
                    <h4>likes count: {entityData?.likesCount || "0"}</h4>
                    <h4>add data: {entityData?.addedAt || "---"}</h4>
                </>
            )}
        </div>
    )
};


export default DetailsModal;
