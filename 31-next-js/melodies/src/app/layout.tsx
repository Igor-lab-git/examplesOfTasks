import type { Metadata } from "next";
import StoreProvider from "@/storeProvider/StoreProvider";
import "../styles/globals.scss";
import { HotToast } from "@/shared";
// import { ColorModeScript } from '@chakra-ui/react';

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
    viewport: {
        width: "device-width",
        initialScale: 1,
    },
    themeColor: "#000000",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" >
        <body>
        {/* <ColorModeScript initialColorMode="light" /> */}
        <StoreProvider>
            <HotToast />
            {children}
        </StoreProvider>
        </body>
        </html>
    );
}