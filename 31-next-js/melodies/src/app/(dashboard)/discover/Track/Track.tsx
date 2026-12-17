"use client";
import style from "@/app/(dashboard)/discover/DiscoverPage.module.scss";
import React from "react";


const Track = () => {
    return (
        <div className={style.container}>
            <div
                className={style.line}>
                <div className={style.circle}></div>
            </div>
        </div>
    );
};

export default Track;