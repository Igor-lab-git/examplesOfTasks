"use client";
import React from 'react';
import style from "./DiscoverPage.module.scss"
import {BaseLayoutPage} from "@/widgets";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Track from "@/app/(dashboard)/discover/Track/Track";

const PageDiscover = () => {
    const [isOpen, setIsOpen] = React.useState(false);
    const [isLoading, setIsLoading] = React.useState(true);

    const handleOpen = ()  => {
        setIsLoading(prev => !prev);
    }

    return (
        <BaseLayoutPage showHero={false}>
            <div className={style.page}>

                {isLoading ? <Skeleton count={1}/> : <Track />}

                <button
                    onClick={handleOpen}
                    className={style.btn}>
                    toggle
                </button>

                <div className={`${style.popup} ${isOpen ? style.open : ""}`}>
                    <h3>I Love You Jenna!!!</h3>
                </div>
            </div>
        </BaseLayoutPage>
    );
};

export default PageDiscover;