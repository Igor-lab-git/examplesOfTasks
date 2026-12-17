"use client";
import TrackList from "@/widgets";
import { useState } from "react";
import {SkeletonWrapper} from "./SkeletonWrapper"
import { CategoryWithLink } from "@/features/category-with-link";
import { ErrorFallback, WidgetsTitle } from "@/shared";
import WIDGET_CONFIG from "@/shared/constants/widgets-config";
import {useGetTrendingSongsQuery} from "@/shared/lib/store/reducers/melodiesStoreApi";
import "@/styles/globals.scss";

const TrendingSongs = () => {
    const [countTrack, setCountTrack] = useState<number>(10)
    const { data, isLoading, isError, error } = useGetTrendingSongsQuery({ pageNumber: 1, pageSize: countTrack });
    const tracksQueue = data?.data || [];

    if (isLoading) return <SkeletonWrapper countTrack={countTrack}/>;
    if(isError) return <h3>Opps! :( What is wrong</h3>;
    if (isError || !data) {
    return (
        <ErrorFallback
            title="Не удалось загрузить треки"
            buttonText="Вернуться на главную"
            buttonLink="/"
        />
    );
}
    // console.log(data, "TrendingSongs");\

    return (
        <div >
            <WidgetsTitle
                firstTitle={WIDGET_CONFIG.TRENDING_SONGS.titleWidget.firstTitle}
                lastTitle={WIDGET_CONFIG.TRENDING_SONGS.titleWidget.lastTitle} />

            <TrackList
                listTrack={data?.data}
                queue={tracksQueue}/>

            <CategoryWithLink
                title={WIDGET_CONFIG.TRENDING_SONGS.titleWidget}
                link={`/${WIDGET_CONFIG.TRENDING_SONGS.slug}`}
                nameLink={"+ View All"} />
        </div>
    )
};

export default TrendingSongs;