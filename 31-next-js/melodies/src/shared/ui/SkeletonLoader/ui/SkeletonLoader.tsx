'use client';
import React from 'react';
import style from "./SkeletonLoader.module.scss";

const SKELETON_TYPES = {
    circle: {
        defaultWidth: "40px",
        defaultHeight: "40px",
        className: style.circle,
    },
    text: {
        defaultWidth: "100%",
        defaultHeight: "16px",
        className: style.text,
    },
    rect: {
        defaultWidth: "120px",
        defaultHeight: "30px",
        className: "",
    },
} as const;

type TType = keyof typeof SKELETON_TYPES;

interface IItem {
    type: TType;
    width?: number | string;
    height?: number | string;
    className?: string;
    count?: number;
    style?: React.CSSProperties;
}

interface ISkeletonLoader {
    items: IItem[];
    baseColor?: string;
    skeletonWrapper?: string;
    skeletonList?: string;
}

const SkeletonLoader = (props: ISkeletonLoader) => {
    const {
        items,
        baseColor = "#B5B0B0",
        skeletonWrapper = "",
        skeletonList = "",
    } = props;

    const getSize = (size?: string | number) => {
        if (size === undefined) return undefined;
        return typeof size === "number" ? `${size}px` : size;
    };

    const renderSkeleton = (item: IItem, index: number, type: TType) => {
        const count = item.count || 1;

        const config = SKELETON_TYPES[type];

        return Array.from({length: count}).map((_, i) => (
            <div
                suppressHydrationWarning
                key={`${index}-${i}`}
                className={`${style.skeleton} ${config.className} ${item.className || ""}`}
                style={{
                    width: getSize(item.width) || config.defaultWidth,
                    height: getSize(item.height) || config.defaultHeight,
                    backgroundColor: baseColor,
                    ...item.style,
                }}
            />
        ));
    }

    return (
        <div className={skeletonWrapper || ""}>
            <div className={skeletonList || ""}>
                {items?.map((item, index) => {

                    if (item.type === "circle") {
                        return renderSkeleton(item, index, "circle")
                    }
                    if (item.type === "text") {
                        return renderSkeleton(item, index, "text")
                    }
                    if (item.type === "rect") {
                        return renderSkeleton(item, index, "rect")
                    }
                    return null;
                })}
            </div>
        </div>
    );
};

export default SkeletonLoader;