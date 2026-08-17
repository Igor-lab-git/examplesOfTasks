import type {Metadata, Viewport} from "next";
import StoreProvider from "@/storeProvider/StoreProvider";
import "../styles/globals.scss";
import {HotToast} from "@/shared";
import style from "./app.module.scss";
import {Sidebar} from "@/widgets/sidebar";
import {Player} from "@/widgets";
import SidebarProvider from "@/widgets/sidebar/models/context/SidebarProvider";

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

export default function RootLayout({children,}: Readonly<{ children: React.ReactNode; }>) {
    return (<html lang="en">
        <body>
        <StoreProvider>
            <HotToast/>
            <main className={style.mainPage}>
                <SidebarProvider>
                    <Sidebar/>
                </SidebarProvider>
                <div className={`${style.containerChildren}`}>
                    {children}
                </div>
                <Player/>
            </main>
        </StoreProvider>
        </body>
        </html>
    );
}

