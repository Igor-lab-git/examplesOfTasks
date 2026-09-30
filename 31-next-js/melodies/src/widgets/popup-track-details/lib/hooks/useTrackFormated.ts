import {IAttributesTrackDetails} from "@/shared/lib/store/types/trackDetails";
import {formatDate, formatDurationTrack} from "@/shared";
import {useMemo} from "react";

export const useTrackFormated = (attributes: IAttributesTrackDetails | undefined) => {
    return useMemo(() => {
        if(!attributes) return [];

        const artistName = attributes?.artists.length
            ? attributes?.artists.map((artist) => artist.name).join(', ')
            : "Unknown Artists";

        const attachment = attributes?.attachments?.[0];
        const contentType = attributes?.attachments[0]?.contentType.split("/")[0] || "";
        const originalName = attachment?.originalName.split(".")[0];

        return [
            {label: "Executors", value: artistName},
            {label: "Title", value: attributes?.title || "-"},
            {label: "Label", value: artistName},
            {label: "Content format", value: contentType},
            {label: "Original name", value: originalName || "-"},
            {label: "Duration", value: formatDurationTrack(attributes?.duration)},
            {label: "Added", value: formatDate(attributes?.addedAt)},
            {label: "Like", value: attributes?.likesCount ?? 0},
        ]
    }, [attributes])
}