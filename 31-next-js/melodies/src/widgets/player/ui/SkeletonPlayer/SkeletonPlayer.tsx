"use client";
import React from 'react';
import {SkeletonLoader} from "@/shared";
import style from "./SkeletonPlayer.module.scss";

const SkeletonPlayer = () => {
    const width = `${100}%`;
    const height = 90;

    return (
        <>
            <SkeletonLoader skeletonWrapper={style.player}  items={[
                { type: "rect", style: { width, height },  className: style.player },
            ]} />
        </>
    );
};

export default SkeletonPlayer;