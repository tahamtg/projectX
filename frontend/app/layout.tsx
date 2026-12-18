import type { Metadata } from "next";
import React from "react";
import "./globals.css"
import BackgroundMusic from "./sounds/ambient";
import NextTopLoader from "nextjs-toploader";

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
                <BackgroundMusic/>
                <NextTopLoader
                    color="#00FF9D"
                    height={2}
                    showSpinner={false}
                />
                {children}
            </body>
        </html>
    )
}