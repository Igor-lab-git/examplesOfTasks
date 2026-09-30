"use client";
import React from 'react';
import style from "./DiscoverPage.module.scss"
import {BaseLayoutPage} from "@/widgets";

const PageDiscover = () => {
    const [isOpen, setIsOpen] = React.useState(false);

    const handleOpen = ()  => {
        setIsOpen(prev => !prev);
    }

    return (
        <BaseLayoutPage showHero={false}>
            <div className={style.page}>
                <div className={style.container}>
                    <div
                        className={style.line}>
                        <div className={style.circle}></div>
                    </div>
                </div>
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