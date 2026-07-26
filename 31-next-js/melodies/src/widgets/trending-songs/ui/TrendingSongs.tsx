"use client";
import { ErrorFallback, TOAST_POSITION, WidgetsTitle } from "@/shared";
import { useGetTrendingSongsQuery } from "@/store/reducers/melodiesStoreApi";
import { Track } from "@/entities/track";
import { CategoryWithLink } from "@/features/category-with-link";
import WIDGET_CONFIG from "@/shared/constants/widgets-config";
import { ReactionButtonLikeOrDislike } from "@/features/reaction-button-like-or-dislike";
import { TrackContextMenu } from "@/features/track-context-menu";
import { TRACK_MENU_ITEMS } from "@/shared/constants/menuItems-config";
import "../../../styles/globals.scss";
import style from "./TrendingSongs.module.scss";
import {SkeletonWrapper} from "./SkeletonWrapper"
import { useState } from "react";
import { toast } from "@/shared/ui/HotToast/lib/toast";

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
    // console.log(data, "TrendingSongs");

    return (
        <div >
            <WidgetsTitle
                firstTitle={WIDGET_CONFIG.TRENDING_SONGS.titleWidget.firstTitle}
                lastTitle={WIDGET_CONFIG.TRENDING_SONGS.titleWidget.lastTitle} />
            <ul className={`list-reset ${style.listTrendingSongs}`}>
                {data && data?.data.map((song, index) => {
                    const currentUserReaction = song.attributes.currentUserReaction === 1;
                    return (
                        <Track
                            key={song.id}
                            track={song}
                            queue={tracksQueue}
                            trackNumber={index + 1}
                            currentIndex={index}
                            likeButton={<ReactionButtonLikeOrDislike
                                trackId={song.id}
                                currentUserReaction={currentUserReaction}
                                typeReactionButton={TRACK_MENU_ITEMS.likeTrackPlayer.typeReactionButton}
                                isContextMenu={TRACK_MENU_ITEMS.likeTrackPlayer.isContextMenu}
                                iconLikeOff={TRACK_MENU_ITEMS.likeTrackPlayer.iconLikeOff}
                                iconLikeOn={TRACK_MENU_ITEMS.likeTrackPlayer.iconLikeOn} />}
                            trackContextMenu={<TrackContextMenu
                                trackId={song.id}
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