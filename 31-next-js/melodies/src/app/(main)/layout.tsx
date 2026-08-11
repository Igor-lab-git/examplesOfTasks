"use client";
import { Sidebar } from "@/widgets/sidebar";
import style from "./main.module.scss";
import { Player } from "@/widgets";
// import { useEffect, useState } from "react";

export default function MainLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
    // const [isMount, setIsMount] = useState(true);
    // const [isOpen, setIsOpen] = useState<boolean>(true);

    // useEffect(() => {
    //     try {
    //         if (typeof window !== undefined) {
    //             const value = localStorage.get("sidebar");

    //             if (value) {
    //                 setIsOpen(JSON.parse(value))
    //             }
    //         };
    //     } catch (error) {
    //         console.log(error);

    //     }
    // });

    // const handleToggleSideBar = () => {
    //     setIsOpen((prev) => {
    //         const newPrev = !prev;
    //         localStorage.setItem("sidebar", JSON.stringify(newPrev));
    //         return newPrev
    //     });
    // };


    return (
        <main className={style.mainPage}>
            <Sidebar />
            <div className={style.wrapperChildren}>
                <div className={style.containerChildren}>
                    {children}
                </div>
                <Player/>
            </div>
        </main>
    );
};