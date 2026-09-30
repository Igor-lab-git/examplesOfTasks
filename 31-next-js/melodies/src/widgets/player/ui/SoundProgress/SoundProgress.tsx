"use client";
import React, { useRef, useState, useCallback } from 'react';
import style from "./SoundProgress.module.scss";

interface ISoundProgress {
    isMuted: boolean;
    left?: number;
    right?: number;
    isHover: boolean;
    onChange: (newThumb: number) => void;
}

const SoundProgress = ({ isMuted, left = 0, right = 100, isHover, onChange }: ISoundProgress) => {
    const [isShowTime, setIsShowTime] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const barRef = useRef<HTMLDivElement | null>(null);

    const progressPercent = right ? (left / right) * 100 : 0;

    // 👇 вычисляем значение из координаты Y
    const getValueFromEvent = useCallback((clientY: number) => {
        if (!barRef.current || !right) return 0;
        const rect = barRef.current.getBoundingClientRect();
        const clickY = rect.bottom - clientY;
        const percent = Math.max(0, Math.min(1, clickY / rect.height));
        return percent * right;
    }, [right]);

    // 👇 клик по полосе
    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        setIsDragging(true);
        barRef.current?.setPointerCapture(e.pointerId);
        onChange(getValueFromEvent(e.clientY));
    };

    // 👇 тянем
    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!isDragging) return;
        onChange(getValueFromEvent(e.clientY));
    };

    // 👇 отпустили
    const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
        setIsDragging(false);
        barRef.current?.releasePointerCapture(e.pointerId);
    };

    return (
        <>
            {isHover && (
                <div className={style.containerProgress}>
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
                            style={{ height: `${isMuted ? 0 :progressPercent}%` }}
                        >
                            <div className={style.thumb}>
                                {isShowTime && (
                                    <span className={style.toolTip}>
                                        {Math.trunc(progressPercent)}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default SoundProgress;