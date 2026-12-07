import type { Metadata } from "next";
import React from "react";
import Header from "./headerandfooter/header";
import "./globals.css";

export const metadata:Metadata = {
    title: "همسود"
}

export default function Root_layout({
    children
}:Readonly<{
    children: React.ReactNode;
}>){
    return(
        <html lang="fa" dir="rtl">
            <body>
                <Header/>
                {children}
            </body>
        </html>
    )
}