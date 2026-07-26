"use client";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import style from "./TrendingSongs.module.scss";

interface ISkeletonWrapper {
    countTrack: number;
};

const SkeletonPage = () => {

    return (
        <SkeletonTheme baseColor="#B5B0B0" highlightColor="#E0DCDC">
            <h2 className="text-2xl font-bold mb-4">
                <Skeleton width={700} height={1500} />
            </h2>
            <div className="mt-4">
                <Skeleton width={700} height={1500} />
            </div>
        </SkeletonTheme>
    );
};

export default SkeletonPage;