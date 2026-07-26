"use client"
import { NotFound } from "@/features/not-fuond-resource";
import { useGetDetailsTrackQuery } from "@/store/reducers/melodiesStoreApi";
import Image from "next/image";

interface ITrackDetails {
    trackId: string;
}

const TrackDetails = ({trackId}: ITrackDetails) => {
    const { data  } = useGetDetailsTrackQuery(
            { trackId: trackId || "" },
            { skip: !trackId}
        );

        console.log(data, "TrackDetails");

        if(trackId !== data?.data?.id) return <NotFound />

        
  return (
    <div>TrackDetails
      {data && (
       <>
       <h2>{data.data.attributes.title}</h2>
       <h2>{data.data.attributes.likesCount}</h2>
       <Image src={data?.data?.attributes?.images?.main[0]?.url} height={60} width={60} alt="avatar"/>
       </>
       )}
    </div>
  )
};

export default TrackDetails;
