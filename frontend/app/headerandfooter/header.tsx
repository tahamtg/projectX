"use client";

import Link from "next/link";
import "./header.css";
import { useState } from "react";
import { useMediaQuery } from "react-responsive";
import { storeZustand } from "../stores/StoreZustand";

const navigation = [
    { id: 1, path: "/", title: "صفحه اصلی" },
    { id: 2, class: "nav-link", path: "/TradeZone", title: "رزرو کالا" },
    { id: 3, path: "/about-hamsood", title: "درباره همسود" },
    { id: 4, path: "/contact-us", title: "ارتباط" },
];

export default function Header() {

    const [menuOpen, setMenuOpen] = useState(false);
    const openPopUp = storeZustand((state)=> state.showPopUp)
    const clodePopUp = storeZustand((state)=> state.closePopUp)
    const isMobile = useMediaQuery({ maxWidth: 600 });
    const isTablet = useMediaQuery({ minWidth: 601, maxWidth: 1024 });

    const isSmallScreen = isMobile || isTablet;

    return (
        <header className="header">

            <div className="sec0">
                <button className="partnership">
                    مشارکت در تولید
                </button>
            </div>

            <div className={`sec1 ${menuOpen ? "active" : ""}`}>
                <nav>
                    <ul>
                        {navigation.map((item) => (
                            <li key={item.id} className={item.class}>
                                <Link
                                    href={item.path}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {item.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            {isSmallScreen && (
                <button
                    className="menuButton"
                    onClick= {openPopUp}
                    aria-label="باز کردن منو"
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            )}

            <div className="sec2">
                <Link href="/">
                    <h1>همسود</h1>
                </Link>
            </div>

        </header>
    );
}