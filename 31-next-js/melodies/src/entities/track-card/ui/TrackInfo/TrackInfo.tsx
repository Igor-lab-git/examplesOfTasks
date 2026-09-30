"use client";
import Link from 'next/link';import style from "./TrackInfo.module.scss";

interface ITrackInfo {
    trackId: string;
    executor: string;
    nameTrack: string;
}

export const TrackInfo = ({ trackId, executor, nameTrack }: ITrackInfo) => {
    let displayName = "";

    if(nameTrack.length > 20) {
        displayName = nameTrack.slice(0, 20) + "..."
    }
    // console.log("TrackInfo", trackId)

    return (
        <div className={style.containerInfo}>
            <span className={style.infoExecutor}>{executor ?? "Unknown artist"}</span>
            <Link href={`track/${trackId}`}>
                <span className={style.infoNameTrack}>{displayName ? displayName : "trackEmpty name"}</span>
            </Link>
        </div>
    )
}
