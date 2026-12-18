import LineWaves from "../camponent/ui/LineWaves";
import "./Hero.css";
import Link from "next/link";

export default function Hero() {
    return (
        <section className="heroSection">

            <LineWaves
                color1="#8ff0d0"
                color2="#7aa8ff"
                color3="#5fd3e6"
                speed={0.09}
                lineCount={108}
                lineWidth={1.3}
                highlight={1}
                warpIntensity={1.55}
                rotation={-9}
                enableMouseInteraction
                colorCycleSpeed={1}
                glow={1.25}
                brightness={0.7}
                highlightWidth={2.05}
                warpScale={1.4}
                edgeFade={0}
                mouseInfluence={0.15}
                clickRipple={false}
                intro
                lightMode={false}
                opacity={0.20}
            />

            <div className="heroContent">
                <h1>همسود؛ راهی نو برای مشارکت در تولید</h1>

                <p>
                    با هم سرمایه‌گذاری کنیم، با هم تولید کنیم
                    و از سود آن بهره‌مند شویم.
                </p>

                <div className="buttons">
                    <Link href="/TradeZone"><button>شروع سرمایه گزاری!</button></Link>
                    <Link href="/login"><button>ورود به حساب کاربری</button></Link>
                </div>
            </div>

        </section>
    );
}