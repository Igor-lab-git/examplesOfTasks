"use client";
import React from 'react';
import {formatDurationTrack} from "@/shared";
import style from "./TrackTime.module.scss";

interface  ITrackTime {
    duration: number;
}

const TrackDuration = ({duration}: ITrackTime) => {

    const formatDuration = formatDurationTrack(duration);

    return (
        <div className={`${style.trackTimeWrapper}`}>
            <time dateTime="PT42S">{formatDuration}</time>
        </div>
    )
};
export default TrackDuration;

