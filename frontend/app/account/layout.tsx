import type { Metadata } from "next";
import Footer from "../headerandfooter/footer";
import HeaderTrade from "../TradeZone/header";
import React from "react";

export const metadata: Metadata = {
    title: "حساب کاربری"
};

export default function Trade_Layout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="fa" dir="rtl">
            <body>
                <HeaderTrade />
                {children}
                <Footer />
            </body>
        </html>
    );
}