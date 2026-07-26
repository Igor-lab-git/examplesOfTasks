"use client"
import style from "./DiscoverPage.module.scss";
import icon from "../../../shared/assets/icons/user-profile/icon-logout-profile.svg"
import Image from "next/image";
import "../../../styles/globals.scss"
import { useState } from "react";

const DiscoverPage = () => {
    const [isOpen, setIsOpen] = useState<boolean>(() => {
        if(typeof window !== undefined) {
            const getValue = localStorage.getItem("sidebarOpen");
            return getValue ? JSON.parse(getValue) : true;
        };
        return true;
    });

    const items = [
        { id: 1, label: "home", icon: icon },
        { id: 2, label: "Discover", icon: icon },
        { id: 3, label: "Recently Added", icon: icon },
        { id: 4, label: "Most played", icon: icon },
    ];

    const handleToggleSideBar = () => {
        setIsOpen(prev => {
            const newPrev = !prev;
            localStorage.setItem("sidebarOpen", JSON.stringify(newPrev));
            return newPrev
        })
    };

    return (
        <div className={style.page}>
            <div className={`${style.aside} ${!isOpen ? style.collapsed : ""}`}>

                <button onClick={handleToggleSideBar} className={style.asideButton}>{isOpen ? "◀" : "▶"}</button>

                <ul style={{ display: "flex", flexDirection: "column", rowGap: "30px" }} className={`list-reset ${style.items} `}>
                    {items.map((item) => (
                        <li style={{ display: "flex", alignItems: "center", columnGap: "10px" }} key={item.id}>
                            <Image src={item.icon} width={50} height={50} alt="" />
                            <span className={style.itemSpan}>{item.label}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <div className={style.contentWrapper}>

                <main className={style.content}>

                    <h1>DiscoverPage</h1>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus, nobis inventore! Inventore perferendis, deserunt minima labore veritatis omnis soluta beatae quia velit fuga illum quibusdam, cumque esse et voluptatibus eveniet.</p>
                </main>
                <footer className={style.player}>
                    <div className={style.playerControls}>
                        <span>▶ Слушаем трек</span>
                        <span>00:00 / 03:45</span>
                    </div>
                </footer>
            </div>
        </div>
    )
};

export default DiscoverPage;
