import Link from "next/link";
import "./header.css";

const navigation = [
    { id: 1, path: "/", title: "صفحه اصلی" },
    { id: 2, path: "/reserve-kala", title: "رزرو کالا" },
    { id: 3, path: "/about-hamsood", title: "درباره همسود" },
    { id: 4, path: "/contact-us", title: "ارتباط" },
];

export default function Header() {
    return (
        <header className="header">
            <div className="sec1">
                <nav>
                    <ul>
                        {navigation.map((item) => (
                            <li key={item.id}>
                                <Link href={item.path}>
                                    {item.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            <div className="sec2">
                <Link href="/">
                    <h1>همسود</h1>
                </Link>
            </div>
        </header>
    );
}