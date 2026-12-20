"use client";

import { ReactNode } from "react";

interface ICardUser {
    header: ReactNode;
    footer: ReactNode;
    children: ReactNode;
}

export const CardUser = ({ header, footer, children }: ICardUser) => {
    return (
        <div style={{width: "200px", height: "150px", border: "1px solid black", borderRadius: "5px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
            {header && <div style={{padding: "0", color: "black", backgroundColor: "green"}}>{header}</div>}
            {children}
            {footer && <div>{footer}</div>}
        </div>
    )
}
