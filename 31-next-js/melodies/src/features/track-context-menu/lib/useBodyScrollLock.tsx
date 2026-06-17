import { useEffect } from "react";

const useBodyScrollLock = ( isOpenMenu: boolean, className: string ) => {
    useEffect(() => {
        if (isOpenMenu) {
            const scrollBarWindow = window.innerWidth - document.documentElement.clientWidth;
            document.body.classList.add(className);
            document.body.style.paddingRight = `${scrollBarWindow}px`;
        } else {
            document.body.classList.remove(className);
            document.body.style.paddingRight = ``;
        }
        return () => {
            document.body.classList.remove(className);
            document.body.style.paddingRight = ``;
        };
    }, [isOpenMenu]);
};

export default useBodyScrollLock;