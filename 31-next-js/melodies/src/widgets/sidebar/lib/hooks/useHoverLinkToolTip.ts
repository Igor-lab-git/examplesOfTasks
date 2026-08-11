import {useState} from "react";

export const useHoverLinkToolTip = () => {
    const [isHovered, setIsHovered] = useState<boolean>(false);

    const bind = {
        onPointerEnter: () => setIsHovered(true),
        onPointerLeave: () => setIsHovered(false),
    };
    return {isHovered, bind};
};