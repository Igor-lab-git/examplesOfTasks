"use client";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import style from "./HotToast.module.scss";
import {hideToast} from "@/shared/lib/store/reducers/hotToastSlice";
import {useAppDispatch, useAppSelector} from "@/shared/lib/store/hooks/hooks";

const ICONS: Record<string, string> = {
    success: "✅",
    error: "❌",
    warning: "⚠️",
    info: "ℹ️",
};

const HotToast = () => {
    const [isMounted, setIsMounted] = useState<boolean>(false);
    const [showClass, setShowClass] = useState(false);
    const dispatch = useAppDispatch();
    const { message, isVisible, typeToast, position, duration } = useAppSelector((state) => state.hotToast);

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
                }
            }
        }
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
