"use client";
import { TTypeReaction } from "@/shared/constants/menuItems-config";
import Image from "next/image";

interface IButtonLikeOrDislike {
    istActiveButton: boolean;
    iconLikeOff?: string;
    iconLikeOn?: string;
    isContextMenu?: boolean;
    typeReactionButton?: TTypeReaction
};

const ButtonLikeOrDislike = ({ istActiveButton, isContextMenu, iconLikeOff, iconLikeOn, typeReactionButton }: IButtonLikeOrDislike) => {

    if (isContextMenu && iconLikeOff && iconLikeOn && typeReactionButton === "like") {
        return (
            <div>
                <Image
                    src={istActiveButton ? iconLikeOn : iconLikeOff}
                    alt={"icon-like"}
                    width={20}
                    height={20} />
            </div>
        )
    } else if (isContextMenu && iconLikeOff && iconLikeOn && typeReactionButton === "dislike") {
        return (
            <div>
                <Image
                    src={!istActiveButton ? iconLikeOn : iconLikeOff}
                    alt={"icon-like"}
                    width={20}
                    height={20} />
            </div>
        )
    };

    return (
        <div>
            {!isContextMenu && iconLikeOff && iconLikeOn && (
                <Image
                    src={istActiveButton ? iconLikeOn : iconLikeOff}
                    alt={"icon-like"}
                    width={25}
                    height={25} />
            )}
        </div>
    )
};

export default ButtonLikeOrDislike;
