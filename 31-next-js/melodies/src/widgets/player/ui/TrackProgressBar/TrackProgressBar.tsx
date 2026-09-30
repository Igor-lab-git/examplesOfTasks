"use client";
import React, {useCallback, useRef, useState} from 'react';
import style from "./TrackProgressBar.module.scss";

interface ITrackProgress {
    left?: number;
    right?: number;
    isHover: boolean;
    onChange: (newThumb: number) => void;
}

const TrackProgressBar = ({left = 0, right = 100, isHover, onChange}: ITrackProgress) => {
    const [isShowTime, setIsShowTime] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const barRef = useRef<HTMLDivElement | null>(null);

    const progressPercent = right ? (left / right) * 100 : 0;

    // 👇 считаем значение из X
    const getValueFromEvent = useCallback((clientX: number) => {
        if (!barRef.current || !right) return 0;
        const rect = barRef.current.getBoundingClientRect();
        const clickX = clientX - rect.left;
        const percent = Math.max(0, Math.min(1, clickX / rect.width));
        return percent * right;
    }, [right]);

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        setIsDragging(true);
        barRef.current?.setPointerCapture(e.pointerId);
        onChange(getValueFromEvent(e.clientX));
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!isDragging) return;
        onChange(getValueFromEvent(e.clientX));
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
        setIsDragging(false);
        barRef.current?.releasePointerCapture(e.pointerId);
    };

    return (
        <div className={style.containerProgress}>
            {isHover && (
                <div
                    ref={barRef}
                    className={style.progressBar}
                    onMouseEnter={() => setIsShowTime(true)}
                    onMouseLeave={() => setIsShowTime(false)}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                >
                    <div
                        className={style.progressBarFill}
                        style={{width: `${progressPercent}%`}}
                    >
                        <div className={style.thumb}>
                            {isShowTime && (
                                <span className={style.toolTip}>
                                    {Math.trunc(progressPercent)}
                                </span>
                            )}
                        </div>
                    </div>

                    {isShowTime && (
                        <span className={style.toolTipRight}>{right}</span>
                    )}
                </div>
            )}
        </div>
    );
};

export default TrackProgressBar;