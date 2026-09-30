// widgets/trending-songs/ui/TrendingSongsSkeleton.tsx
"use client";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import style from "./TrendingSongs.module.scss";
import TrackSkeleton from "@/widgets/track-row/ui/TrackSceleton/TrackSceleton";

interface ISkeletonWrapper {
    countTrack: number;
}

export const SkeletonWrapper = ({ countTrack }: ISkeletonWrapper) => {

    return (
        <SkeletonTheme baseColor="#B5B0B0" highlightColor="#E0DCDC">
            <h2 className="text-2xl font-bold mb-4">
                <Skeleton width={200} height={30} />
            </h2>
            <ul className={`list-reset ${style.listTrendingSongs}`}>
                {Array.from({ length: countTrack }).map((_, i) => (
                    <TrackSkeleton key={i}/>
                ))}
            </ul>
            <div className="mt-4">
                <Skeleton width={120} height={30} />
            </div>
        </SkeletonTheme>
    );
};
