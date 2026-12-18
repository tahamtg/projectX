import "./account.css";

interface User {
    fullName: string;
    username: string;
    email: string;
    phone: string;
    role: string;
    status: string;
}

export default function Account() {

    const user: User = {
        fullName: "طراحی نشده",
        username: "user_001",
        email: "example@email.com",
        phone: "09120000000",
        role: "کاربر عادی",
        status: "فعال"
    };

    return (
        <main className="trade-account" dir="rtl">

            <div className="trade-account-header">
                <div>
                    <span>USER PANEL / TRADEZONE</span>
                    <h1>حساب کاربری</h1>
                    <p>مدیریت اطلاعات شخصی و فعالیت‌های تجاری شما</p>
                </div>

                <div className="trade-account-status">
                    <span />
                    حساب {user.status}
                </div>
            </div>

            <section className="trade-account-profile">

                <div className="trade-account-avatar">
                    {user.fullName.charAt(0)}
                </div>

                <div className="trade-account-user">
                    <h2>{user.fullName}</h2>
                    <p>@{user.username}</p>
                    <span>{user.role}</span>
                </div>

                <button className="trade-account-edit">
                    ویرایش اطلاعات
                </button>

            </section>

            <section className="trade-account-content">

                <div className="trade-account-section">
                    <div className="trade-account-section-title">
                        <h3>اطلاعات شخصی</h3>
                        <span>PERSONAL INFORMATION</span>
                    </div>

                    <div className="trade-account-info-grid">

                        <div className="trade-account-info">
                            <span>نام و نام خانوادگی</span>
                            <strong>{user.fullName}</strong>
                        </div>

                        <div className="trade-account-info">
                            <span>نام کاربری</span>
                            <strong>{user.username}</strong>
                        </div>

                        <div className="trade-account-info">
                            <span>آدرس ایمیل</span>
                            <strong>{user.email}</strong>
                        </div>

                        <div className="trade-account-info">
                            <span>شماره تماس</span>
                            <strong>{user.phone}</strong>
                        </div>

                    </div>
                </div>

                <div className="trade-account-section">
                    <div className="trade-account-section-title">
                        <h3>دسترسی سریع</h3>
                        <span>QUICK ACCESS</span>
                    </div>

                    <div className="trade-account-links">

                        <a href="/register-product">
                            <div>
                                <strong>ثبت محصول</strong>
                                <span>محصول جدید خود را ثبت کنید</span>
                            </div>
                            <b>←</b>
                        </a>

                        <a href="/markets">
                            <div>
                                <strong>بازارهای معاملاتی</strong>
                                <span>مشاهده بازارهای فعال</span>
                            </div>
                            <b>←</b>
                        </a>

                        <a href="/trades">
                            <div>
                                <strong>معاملات من</strong>
                                <span>مدیریت معاملات و سفارش‌ها</span>
                            </div>
                            <b>←</b>
                        </a>

                    </div>
                </div>

            </section>

            <div className="trade-account-footer">
                <button className="trade-account-logout">
                    خروج از حساب کاربری
                </button>
            </div>

        </main>
    );
}
