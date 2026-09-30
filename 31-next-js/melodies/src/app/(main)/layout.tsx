import type {Metadata, Viewport} from "next";
import "../../styles/globals.scss";
import BaseLayout from "@/app/layouts/BaseLayout";

export const metadata: Metadata = {
    title: "App Melodies",
    icons: {
        icon: "/favicon.ico"
    },
    description: "App Melodies music - listen to music, create playlists",
    keywords: ["music", "playlist", "tracks", "melodies"],
    twitter: {
        card: "summary_large_image",
        title: "App Melodies",
        description: "Listen to music online",
        images: ["/og-image.png"],
    },
};

export const viewport: Viewport = {
    width: "device-width", initialScale: 1,
    themeColor: "#000000",
};

export default function MainLayout({children,}: Readonly<{ children: React.ReactNode; }>) {
    return (
            <BaseLayout>
                {children}
            </BaseLayout>
    );
}

