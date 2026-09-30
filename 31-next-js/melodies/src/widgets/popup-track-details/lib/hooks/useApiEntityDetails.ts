import {useGetDetailsTrackQuery} from "@/shared/lib/store/reducers/melodiesStoreApi";
import {IEntityType} from "@/shared/lib/store/reducers/modalDetailSlice";

export const useApiEntityDetails = (entityId: string | null, entityType: IEntityType | null, isOpen: boolean) => {
    const isEnabled = !isOpen || !entityId;

    const trackQuery = useGetDetailsTrackQuery(
        {trackId: entityId || ""},
        {skip: isEnabled || entityType !== "track"}
    );

    const artistQuery = useGetDetailsTrackQuery(
        {trackId: entityId || ""},
        {skip: isEnabled || entityType !== "artist"}
    );

    return (
        entityType === "track"
            ? {data: trackQuery.data, isLoading: trackQuery.isLoading, error: trackQuery.error}
            : entityType === "artist"
            ? {data: artistQuery.data, isLoading: artistQuery.isLoading, error: artistQuery.error}
            : {data: null, isLoading: null, error: null}
    )

}