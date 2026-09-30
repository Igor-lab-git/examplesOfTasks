"use client";
import {ReactNode} from "react";
import HeaderMenu from "@/widgets/header/ui/HeaderMenu/HeaderMenu";
import style from "./HeaderContent.module.scss";
import {useIsLaptop} from "@/shared/lib/hooks/useMediaQuery";

interface IHeaderContent {
    children: ReactNode;
}

const HeaderContent = ({children}: IHeaderContent) => {
    const isLaptop = useIsLaptop();

    if (!isLaptop) {
        return (
            <>
                {children}
            </>
        );
    }

    return (
        <HeaderMenu
            isLaptop={isLaptop}>
            <div className={style.headerMenuWrapper}>
                {children}
            </div>
        </HeaderMenu>
    );
};

export default HeaderContent;