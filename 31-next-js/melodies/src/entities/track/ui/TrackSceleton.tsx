// entities/trackEmpty/ui/TrackSkeleton.tsx
"use client";
import Skeleton, { SkeletonTheme }  from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import style from "./TrackSkeleton.module.scss";

//className="flex items-center gap-4 p-2 border-b border-gray-200"
const TrackSkeleton = () => {
    return (
        <SkeletonTheme baseColor="#B5B0B0" highlightColor="#E0DCDC">

            <li className={`${style.trackItemTrackSkeleton} `}  >
                {/* НОМЕР ТРЕКА */}
                <div style={{display: "flex", alignItems: "center", columnGap: "10px"}} >
                    <Skeleton width={25} height={25} style={{backgroundColor: "#B5B0B0"}} />

                {/* ОБЛОЖКА */}

                {/* НАЗВАНИЕ И АРТИСТ */}
                <div style={{display: "flex", alignItems: "center", columnGap: "10px"}}>
                <Skeleton width={45} height={45} borderRadius={4} />

                <div style={{display: "flex", flexDirection: "column"}}>
                    <Skeleton width={50} height={10} />
                    <Skeleton width={80} height={10} />
                </div>
                </div>
                </div>
                {/* <div className="flex-1">
                    <Skeleton width="100%" height={20} />
                    <Skeleton width="100%" height={20} className="mt-1" />
                </div> */}


                    <Skeleton width={90} height={10} />
                {/* ЛАЙК */}
                <div style={{display: "flex"}}>

                <Skeleton width={30} height={30} circle />

                {/* КНОПКА МЕНЮ */}
                <Skeleton width={24} height={24} circle />
                </div>

                {/* ДЛИТЕЛЬНОСТЬ */}
            </li>
        </SkeletonTheme>
    );
};

export default TrackSkeleton;