import {useEffect, useRef} from "react";

export const useClickOutside = <T extends HTMLElement = HTMLDivElement>(handleClick: () => void) => {
    const ref = useRef<T | null>(null);
    const isShouldCanceled = useRef<boolean>(false);

    useEffect(() => {
        const handlePointerDown = (e: PointerEvent) => {
            isShouldCanceled.current= false;

            if(ref.current && !ref.current.contains(e.target as Node)) {
                if(!isShouldCanceled.current) {
                    handleClick()
                }
            }
        }

        const handlePointerCancel = () => {
            isShouldCanceled.current = true;
        }

        window.addEventListener("pointerdown", handlePointerDown);
        window.addEventListener("pointercancel", handlePointerCancel);

        return () => {
            window.removeEventListener("pointerdown", handlePointerDown);
            window.removeEventListener("pointercancel", handlePointerCancel);
        }
    }, [handleClick]);

    return ref;
}