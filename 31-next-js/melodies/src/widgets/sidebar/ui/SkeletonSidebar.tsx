import React from 'react';
import style from "./SkeletonSidebar.module.scss";
import {SkeletonWrapper} from "@/shared";

interface ISkeletonSidebar {
    className: string;
}

const SkeletonSidebar = ({className}: ISkeletonSidebar) => {
    return (
        <>
            <SkeletonWrapper className={className} items={[
                { type: "rect", width: 120, height: 30, className: style.skeletonLogo },
                { type: "rect", count: 9, width: 120, height: 30, className: style.skeletonLogo },
            ]} />
        </>
    );
};

export default SkeletonSidebar;