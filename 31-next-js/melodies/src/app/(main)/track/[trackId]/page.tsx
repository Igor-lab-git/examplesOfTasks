import type { Metadata } from 'next'
import { ErrorBoundary } from 'react-error-boundary';
import { error } from 'console';
import { TrackDetails } from "@/widgets/track-detaileds";
import { ErrorFallback } from '@/shared';

interface PlaylistPageProps {
    params: {
        trackId: string;
    };
}

export const generateMetadata = async ({ params }: PlaylistPageProps): Promise<Metadata> => {
    const { trackId } = await params;
    return {
        title: {
            default: "TrackRow Details",
            absolute: `Track Details Page, trackId: ${trackId}`,
        },
        description: `Track Details Page, trackId: ${trackId}`,
    }
};

const TrackDetailsPage = async ({ params }: PlaylistPageProps) => {
    const { trackId } = await params;

    // const MyFallback = ({
    //                         error,
    //                         resetErrorBoundary
    //                     }: {
    //     error: unknown;  // ← unknown вместо any
    //     resetErrorBoundary: () => void;
    // }) => {
    //     // Обрабатываем неизвестную ошибку
    //     const errorMessage = error instanceof Error ? error.message : String(error);
    //
    //     return (
    //         <ErrorFallback
    //             resetErrorBoundary={resetErrorBoundary}
    //             title="Something went wrong."
    //             buttonLink="/"
    //             buttonText="Back to the main page"
    //         />
    //     );
    // };

    return (
        <div>
            <h2>{trackId}</h2>
            page
            {/*<ErrorBoundary*/}
            {/*    FallbackComponent={MyFallback}>*/}
            {/*</ErrorBoundary>*/}
            <TrackDetails trackId={trackId} />
        </div>
    )
};

export default TrackDetailsPage;
// const HeavyComponent = lazy(() => import('@/widgets/heavy/HeavyComponent'));


// widgets/trending-songs/ui/TrendingSongs.tsx
// "use client";

// import { useGetTrendingSongsQuery } from '@/store/redusers/melodiesStoreApi';

// const TrendingSongs = () => {
//     // 👇 RTK Query САМ УПРАВЛЯЕТ ЗАГРУЗКОЙ ЧЕРЕЗ SUSPENSE
//     const { data } = useGetTrendingSongsQuery(
//         { pageNumber: 1, pageSize: 10 },
//         { suspense: true }  // 👈 ВКЛЮЧАЕМ SUSPENSE
//     );

//     return (
//         <ul>
//             {data?.data.map(trackEmpty => (
//                 <li key={trackEmpty.id}>{trackEmpty.attributes.title}</li>
//             ))}
//         </ul>
//     );
// };
// // app/page.tsx
// import { Suspense } from 'react';
// import { TrendingSongs } from '@/widgets/trending-songs';
// import { SkeletonWrapper } from '@/widgets/trending-songs/ui/SkeletonWrapper';

// export default function Home() {
//     return (
//         <div>
//             <h1>Главная</h1>
//             <Suspense fallback={<SkeletonWrapper />}>
//                 <TrendingSongs />  // 👈 RTK Query ГРУЗИТ ДАННЫЕ НА КЛИЕНТЕ
//             </Suspense>
//         </div>
//     );
// }