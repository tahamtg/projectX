import "./tradezone.css";

export default function TradeZone() {
    const products = Array.from({ length: 8 });

    const categories = [
        "همه محصولات",
        "تجهیزات صنعتی",
        "ماشین آلات",
        "قطعات",
        "الکترونیکی",
        "سایر محصولات"
    ];

    return (
        <main className="tradezone" dir="rtl">

            <section className="trade-hero">
                <div className="trade-hero-content">
                    <span className="trade-label">THE NEW WAY OF TRADING</span>

                    <h2>
                        بازار هوشمند
                        <br />
                        <span>معامله محصولات</span>
                    </h2>

                    <p>
                        بستری برای عرضه، کشف و معامله محصولات؛
                        ارتباط مستقیم میان خریداران و عرضه کنندگان در یک فضای یکپارچه.
                    </p>

                    <div className="trade-hero-buttons">
                        <button>ورود به بازار</button>
                        <button>آشنایی با پلتفرم</button>
                    </div>
                </div>

                <div className="trade-hero-visual">
                    <div className="trade-circle trade-circle-one">
                        <div className="trade-circle trade-circle-two">
                            <div className="trade-circle-center">
                                T
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="trade-content">

                <div className="trade-stats">
                    <div>
                        <span>01</span>
                        <h3>عرضه محصولات</h3>
                        <p>PRODUCT LISTING</p>
                    </div>

                    <div>
                        <span>02</span>
                        <h3>کشف فرصت ها</h3>
                        <p>DISCOVER</p>
                    </div>

                    <div>
                        <span>03</span>
                        <h3>ارتباط مستقیم</h3>
                        <p>CONNECTION</p>
                    </div>

                    <div>
                        <span>04</span>
                        <h3>انجام معامله</h3>
                        <p>TRADING</p>
                    </div>
                </div>

                <section className="trade-market">

                    <div className="trade-market-header">
                        <div>
                            <span className="trade-label">MARKETPLACE / 001</span>
                            <h2>بازار محصولات</h2>
                            <p>محصولات موجود برای عرضه و معامله</p>
                        </div>

                        <div className="trade-search">
                            <input type="text" placeholder="جستجوی محصول..." />
                            <button>جستجو</button>
                        </div>
                    </div>

                    <div className="trade-categories">
                        {categories.map((category, index) => (
                            <button
                                key={index}
                                className={index === 0 ? "active" : ""}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="trade-products">
                        {products.map((_, index) => (
                            <article className="trade-product" key={index}>

                                <div className="trade-product-image">
                                    <span>PRODUCT IMAGE</span>
                                    <small>ITEM / 00{index + 1}</small>
                                </div>

                                <div className="trade-product-info">
                                    <span>دسته بندی محصول</span>

                                    <h3>عنوان محصول {index + 1}</h3>

                                    <p>
                                        توضیحات محصول و مشخصات اصلی در این قسمت قرار می گیرد.
                                    </p>

                                    <div className="trade-product-footer">
                                        <div>
                                            <small>قیمت پیشنهادی</small>
                                            <strong>
                                                ۲,۵۰۰,۰۰۰
                                                <small>تومان</small>
                                            </strong>
                                        </div>

                                        <button>↗</button>
                                    </div>
                                </div>

                            </article>
                        ))}
                    </div>

                    <button className="trade-more">
                        مشاهده تمام محصولات
                        <span>←</span>
                    </button>

                </section>

                <section className="trade-banner">
                    <div>
                        <span>START TRADING</span>
                        <h2>محصول خود را وارد بازار کنید</h2>
                        <p>
                            فرصت های جدید معاملاتی را کشف کنید و با دیگر فعالان بازار ارتباط بگیرید.
                        </p>
                    </div>

                    <button>شروع فعالیت <span>↗</span></button>
                </section>

            </section>

        </main>
    );
}
