"use client";
import { TrackRow} from "@/widgets";
import { useState } from "react";
import style from "./TrendingSongs.module.scss";
import {SkeletonWrapper} from "./SkeletonWrapper"
import { CategoryWithLink } from "@/features/category-with-link";
import { ReactionButtonLikeOrDislike } from "@/features/reaction-button-like-or-dislike";
import { ErrorFallback, WidgetsTitle } from "@/shared";
import WIDGET_CONFIG from "@/shared/constants/widgets-config";
import { TRACK_MENU_ITEMS } from "@/shared/constants/menuItems-config";
import {useGetTrendingSongsQuery} from "@/shared/lib/store/reducers/melodiesStoreApi";
import "@/styles/globals.scss";
import {TrackContextMenu} from "@/features/track-context-menu";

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

            <ul className={`list-reset ${style.listTrendingSongs}`}>
                {data && data?.data.map((track, index) => {
                    const currentUserReaction = track.attributes.currentUserReaction === 1;
                    return (
                        <TrackRow
                            key={track.id}
                            track={track}
                            queue={tracksQueue}
                            trackNumber={index + 1}
                            likeButton={<ReactionButtonLikeOrDislike
                                trackId={track.id}
                                currentUserReaction={currentUserReaction}
                                typeReactionButton={TRACK_MENU_ITEMS.likeTrackPlayer.typeReactionButton}
                                isContextMenu={TRACK_MENU_ITEMS.likeTrackPlayer.isContextMenu}
                                iconLikeOff={TRACK_MENU_ITEMS.likeTrackPlayer.iconLikeOff}
                                iconLikeOn={TRACK_MENU_ITEMS.likeTrackPlayer.iconLikeOn} />}
                            trackContextMenu={<TrackContextMenu
                                trackId={track.id}
                                currentUserReaction={currentUserReaction} />}
                        />
                    )
                })}
            </ul>

            <CategoryWithLink
                title={WIDGET_CONFIG.TRENDING_SONGS.titleWidget}
                link={`/${WIDGET_CONFIG.TRENDING_SONGS.slug}`}
                nameLink={"+ View All"} />
        </div>
    )
};

export default TrendingSongs;