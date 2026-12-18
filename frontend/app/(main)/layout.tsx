import type { Metadata } from "next";
import React from "react";
import Header from "../headerandfooter/header";
import Footer from "../headerandfooter/footer";
import "../globals.css"
import BackgroundMusic from "../sounds/ambient";
import NextTopLoader from "nextjs-toploader";
import PopUp from "../popup";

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
                <PopUp/>
                <NextTopLoader
                    color="#00FF9D"
                    height={2}
                    showSpinner={false}
                />
                {children}
                <Footer/>
            </body>
        </html>
    )
}