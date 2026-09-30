import {ITrack} from "@/shared/lib/store/types/tracksPublic";
import {TrackInfo} from "@/entities/track-card/ui/TrackInfo/TrackInfo";
import TrackCoverActions from "@/entities/track-card/ui/TrackCoverActions/TrackCoverActions";
import style from "./TrackCard.module.scss";
import {ReactNode} from "react";

interface ITrackCard {
    track: ITrack;
    playButtonTrack?: ReactNode
}

const TrackCard = ({playButtonTrack, track}: ITrackCard) => {

    return (
        <div
            className={style.trackCardContainer}>
            <TrackCoverActions
                imageTrack={track?.attributes?.images?.main[0]?.url}
                playButtonTrack={playButtonTrack}/>
            <TrackInfo
                trackId={track.id}
                executor={track?.relationships?.artists?.data[0]?.type}
                nameTrack={track?.attributes?.title} />
        </div>
    )
};

export default TrackCard;

