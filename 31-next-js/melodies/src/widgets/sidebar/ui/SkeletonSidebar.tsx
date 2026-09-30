import React from 'react';
import style from "./SkeletonSidebar.module.scss";
import {SkeletonLoader} from "@/shared";

interface ISkeletonSidebar {
    classNameAside: string;
    isVisible: boolean;
}

const SkeletonSidebar = ({classNameAside, isVisible}: ISkeletonSidebar) => {
    const width = !isVisible ? 30 : 120;
    const height = 30;

    const getCollapsedClassName = () => {
        const className = `${style.skeletonLink} ${!isVisible ? style.collapsed : ""}`;
        return className;
    };

    return (
        <>
            skeletonList: string;
            <SkeletonLoader skeletonWrapper={classNameAside} skeletonList={style.skeletonWrapperList}  items={[
                { type: "rect", style: { width, height },  className: getCollapsedClassName() },
                {type: "rect" as const, style: { width, height }, className: getCollapsedClassName(), count: 9
                },
            ]} />
        </>
    );
};

export default SkeletonSidebar;