
"use client";

import Link from "next/link";
import "./footer.css";
import Image from "next/image";
import { useMusicStore } from "../stores/musicStore";

const navigation = [
    { title: "صفحه اصلی", href: "/" },
    { title: "رزرو کالا", href: "/reserve-kala" },
    { title: "درباره همسود", href: "/about-hamsood" },
    { title: "تماس با ما", href: "/contact" },
];

export default function Footer() {

    const isPlaying = useMusicStore((state) => state.isPlaying);
    const playMusic = useMusicStore((state) => state.play);
    const pauseMusic = useMusicStore((state) => state.pause);

    return (
        <footer className="footer">

            <div className="footerContainer">

                <div className="footerColumn">

                    <h3 className="footerTitle">
                        دسترسی سریع
                    </h3>

                    <nav className="footerNav">
                        {navigation.map((item) => (
                            <Link href={item.href} key={item.href}>
                                {item.title}
                            </Link>
                        ))}
                    </nav>

                </div>

                <div className="footerBrand">

                    <Link href="/" className="footerLogo">
                        همسود<span>.</span>
                    </Link>

                    <p>
                        همسود؛ بستری برای مشارکت جمعی،
                        سرمایه‌گذاری هوشمند و خلق فرصت‌های مشترک.
                    </p>

                    <button
                        className="plyuse"
                        onClick={() => isPlaying ? pauseMusic() : playMusic()}
                    >
                        <Image
                            src={
                                isPlaying
                                    ? "/pause-circle-svgrepo-com.svg"
                                    : "/play-circle-svgrepo-com.svg"
                            }
                            alt="Music control"
                            width={40}
                            height={40}
                        />
                    </button>

                </div>

            </div>

        </footer>
    );
}
