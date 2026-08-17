// shared/ui/SkeletonWrapper/SkeletonWrapper.tsx
"use client";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

type TSkeletonItem = {
    type: "circle" | "rect" | "text";
    width?: number | string;
    height?: number | string;
    count?: number;
    className?: string;
    style?: React.CSSProperties;
};

interface ISkeletonWrapperProps {
    items: TSkeletonItem[];
    className?: string;
    baseColor?: string;
    highlightColor?: string;
}

const SkeletonWrapper = ({items, className, baseColor = "#B5B0B0", highlightColor = "#E0DCDC"}: ISkeletonWrapperProps) => {
    return (
        <SkeletonTheme baseColor={baseColor} highlightColor={highlightColor}>
            <div className={className}>
                {items.map((item, index) => {
                    const count = item.count || 1;
                    if (item.type === "circle") {
                        return (
                            <Skeleton
                                key={index}
                                circle
                                width={item.width || 40}
                                height={item.height || 40}
                                className={item.className}
                                style={item.style}
                            />
                        );
                    }
                    if (item.type === "text") {
                        return (
                            <Skeleton
                                key={index}
                                count={item.count || 1}
                                height={item.height || 20}
                                width={item.width || "100%"}
                                className={item.className}
                                style={item.style}
                            />
                        );
                    }
                    if (item.type === "rect") {
                        return (
                            <Skeleton
                                key={index}
                                count={count}
                                height={item.height || 40}
                                width={item.width || "100%"}
                                className={item.className}
                                style={item.style}
                            />
                        );
                    }
                    return null;
                })}
            </div>
        </SkeletonTheme>
    );
};

export default SkeletonWrapper;