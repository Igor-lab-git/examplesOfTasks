"use client";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createPortal } from "react-dom";
import { RootState } from "@/store/store";
import { hideToast } from "@/store/reducers/hotToastSlice";
import style from "./HotToast.module.scss";

const ICONS: Record<string, string> = {
    success: "✅",
    error: "❌",
    warning: "⚠️",
    info: "ℹ️",
};

const HotToast = () => {
    const [isMounted, setIsMounted] = useState<boolean>(false);
    const [showClass, setShowClass] = useState(false);
    const dispatch = useDispatch();
    const { message, isVisible, typeToast, position, duration } = useSelector((state: RootState) => state.hotToast)

    useEffect(() => {
        requestAnimationFrame(() => setIsMounted(true))
    }, []);

    const removeShowClass = useCallback(() => {
        setShowClass(false);
        setTimeout(() => {
            dispatch(hideToast());
        }, 100);
    }, [dispatch]);

    useEffect(() => {
        if (isVisible) {
            const timer = setTimeout(() => {
                setShowClass(true);
            }, 100);

            const idTimer = setTimeout(() => {
                removeShowClass();
            }, 5000000);

            return () => {
                if (idTimer) {
                    clearTimeout(timer);
                    clearTimeout(idTimer);
                };
            }
        };
    }, [duration, isVisible, removeShowClass]);

    const handleForcedToast = () => {
        removeShowClass();
    };

    if (!isMounted || !isVisible || !message || !typeToast) return null;

    const conditionalClassName = () => {
        return showClass ? style.show : style.hide;
    };

    return createPortal(
        <div
            className={`${style.toast} ${style[typeToast]} ${style[position]} ${conditionalClassName()}`}
            aria-atomic="true"
            aria-label={typeToast}>
            <button
                type="button"
                aria-label="close the notification"
                className={style.closeBtn}
                onClick={handleForcedToast}>
                    <span aria-label="close the notification"></span>
                </button>
            {message} {typeToast && ICONS[typeToast]}
        </div>,
        document.body
    )
};

export default HotToast;
