"use client";
import React from 'react';
import {useApiEntityDetails} from "@/widgets/popup-track-details/lib/hooks/useApiEntityDetails";
import {useAppSelector} from "@/shared/lib/store/hooks/hooks";
import {
    selectModalEntityId,
    selectModalEntityType,
    selectModalIsOpen
} from "@/shared/lib/store/reducers/modalDetailSlice";
import {useTrackFormated} from "@/widgets/popup-track-details/lib/hooks/useTrackFormated";
import TrackLyrics from "@/widgets/popup-track-details/ui/TrackLyrics/TrackLyrics";
import TrackListInformation from "@/widgets/popup-track-details/ui/TrackListInformation/TrackListInformation";
import style from "./TrackDetailsContent.module.scss"

const TrackDetailsContent = () => {
    const entityId = useAppSelector(selectModalEntityId);
    const entityType = useAppSelector(selectModalEntityType);
    const isOpenModal = useAppSelector(selectModalIsOpen);

    const {data, isLoading, error} = useApiEntityDetails(entityId, entityType, isOpenModal);

    const attributes = data?.data?.attributes;
    const trackFormated = useTrackFormated(attributes);
    console.log(data, "TrackDetailsContent")

    if (error) return <h3>Oops some Error :(</h3>;
    if (isLoading) return <h3>Loading...</h3>;
    if (!attributes) return <h3>There is no information available for this track.</h3>;

    return (
        <section
            className={style.sectionTrackDetails}>
            <div className={style.wrapperInfo}>
                <TrackListInformation
                    items={trackFormated}
                    ariaLabel={"Профиль персонажа"}/>
                <TrackLyrics lyrics={attributes.lyrics}/>
            </div>
        </section>
    );
};

export default TrackDetailsContent;