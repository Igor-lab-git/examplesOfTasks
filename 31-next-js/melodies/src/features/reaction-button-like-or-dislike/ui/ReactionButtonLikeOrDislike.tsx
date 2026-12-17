"use client";
import {useState} from 'react'
import useToggleReactionTrack from '../model/useToggleReactionTrack';
import {TTypeReaction} from '@/shared/constants/menuItems-config';
import {BaseButton} from "@/shared";
import IconLikeOrDislike from "@/shared/ui";
import style from "./ReactionButtonLikeOrDislike.module.scss";

export interface IReactionButtonLike {
    trackId: string;
    currentUserReaction: boolean;
    isContextMenu?: boolean;
    label?: string;
    iconLikeOff?: string;
    iconLikeOn?: string;
    stylePopupButton?: string;
    typeReactionButton: TTypeReaction;
}

const ReactionButtonLikeOrDislike = ({
    trackId,
    currentUserReaction,
    isContextMenu,
    label,
    iconLikeOff,
    iconLikeOn,
    stylePopupButton,
    typeReactionButton }: IReactionButtonLike) => {

    const reactionToggle = useToggleReactionTrack(typeReactionButton);
    const [istActiveButton, setIsActiveButton] = useState<boolean>(currentUserReaction);

    const handleToggleLike = async () => {
        const wasLiked = istActiveButton;
        setIsActiveButton(prev => !prev);
        let res = null;
        try {
            res = await reactionToggle({ trackId }).unwrap();
        } catch (e) {
            console.log(e);
            // console.log(res, "istActiveButton");
            setIsActiveButton(wasLiked);
        }
    };

    // console.log(isLoading, isSuccess, "ReactionButtonLike")
    return (
        <>
            <BaseButton
                className={`${stylePopupButton} ${style.reactionButton}`}
                type={"button"}
                title={"like or dislike"}
                aria-label="like a track"
                onClick={handleToggleLike}>
                <IconLikeOrDislike
                    istActiveButton={istActiveButton}
                    iconLikeOff={iconLikeOff}
                    iconLikeOn={iconLikeOn}
                    typeReactionButton={typeReactionButton}
                    isContextMenu={isContextMenu}/>
                {isContextMenu && (
                    <span>{label}</span>
                )}
            </BaseButton>
        </>

    )
};

export default ReactionButtonLikeOrDislike;

