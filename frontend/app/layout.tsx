import type { Metadata } from "next";
import React from "react";
import Header from "./headerandfooter/header";
import Footer from "./headerandfooter/footer";
import "./globals.css";
import BackgroundMusic from "./sounds/ambient";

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
                <BackgroundMusic/>
                {children}
                <Footer/>
            </body>
        </html>
    )
}