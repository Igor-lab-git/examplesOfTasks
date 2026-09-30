import { TTypeReaction } from "@/shared/constants/menuItems-config";
import {
    useToggleDislikeToTrackByIdMutation,
    useToggleLikeToTrackByIdMutation
} from "@/shared/lib/store/reducers/melodiesStoreApi";

const useToggleReactionTrack = ( typeReactionButton: Readonly<TTypeReaction>) => {
    const [toggleLike, { isLoading, isSuccess }] = useToggleLikeToTrackByIdMutation();
    const [toggleDislike] = useToggleDislikeToTrackByIdMutation();

    const toggleMap = {
        like: toggleLike,
        dislike: toggleDislike
    };

    const reactionToggle = null;

    return toggleMap[typeReactionButton] ;
};

export default useToggleReactionTrack;