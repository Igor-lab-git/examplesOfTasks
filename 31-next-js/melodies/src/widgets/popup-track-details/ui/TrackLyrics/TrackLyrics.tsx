"use client";
import React, {useState} from 'react';
import style from "./TrackLyrics.module.scss";
import {BaseButton} from "@/shared";

interface ITrackLyrics {
    lyrics: string
}

const TrackLyrics = ({lyrics}: ITrackLyrics) => {
    const [isExpanded, setIsExpanded] = useState<boolean>(false);

    const handlerClick = () => {
        setIsExpanded((prev) => !prev)
    }

    if(!lyrics) return null;

    return (
        <article
            className={style.sectionLyrics}>
            <header className={style.header}>
                <span>Text</span>
            </header>
            <div>
                <p
                    className={`${style.contentLyrics} ${isExpanded ? style.expanded : ""}`}>
                    {lyrics}
                </p>
                <BaseButton
                    className={style.buttonOpenText}
                    aria-expanded={isExpanded}
                    aria-controls="lyrics-content"
                    type={"button"}
                    onClick={handlerClick}>
                    <span>{isExpanded ? "Collapse text" : "Read the full"}</span>
                </BaseButton>
            </div>
        </article>
    );
};

export default TrackLyrics;