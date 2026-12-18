import Link from "next/link";
import "./headertrade.css";

export default function HeaderTrade() {
    return (
        <header className="header-trade" dir="rtl">
            <div className="header-trade-logo">
                <h2>ناحیه معامله</h2>
                <p>PRODUCT TRADING PLATFORM</p>
            </div>

            <nav className="header-trade-nav">
                <Link href="/TradeZone">بازار محصولات</Link>
                <Link href="/TradeZone/categories">دسته‌بندی‌ها</Link>
                <Link href="/TradeZone/trades">معاملات</Link>
                <Link href="/">صفحه اصلی</Link>
            </nav>

            <div className="header-trade-actions">
                <Link href="/account"><button className="header-trade-login">ورود به اکانت</button></Link>
                <button className="header-trade-register">
                    ثبت محصول <span>+</span>
                </button>
            </div>
        </header>
    );
}