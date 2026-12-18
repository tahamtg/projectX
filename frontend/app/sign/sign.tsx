"use client";

import { useState, FormEvent } from "react";
import * as Yup from "yup";
import "./sign.css";
import Link from "next/link";

interface SignValues {
    phone: string;
    email: string;
    password: string;
    confirmPassword: string;
}

export default function Sign() {

    const [values, setValues] = useState<SignValues>({
        phone: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [errors, setErrors] = useState<Partial<SignValues>>({});

    const schema = Yup.object({
        phone: Yup.string()
            .required("شماره موبایل الزامی است")
            .matches(/^09\d{9}$/, "شماره موبایل معتبر نیست"),

        email: Yup.string()
            .email("ایمیل معتبر نیست"),

        password: Yup.string()
            .required("رمز عبور الزامی است")
            .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد"),

        confirmPassword: Yup.string()
            .required("تأیید رمز عبور الزامی است")
            .oneOf([Yup.ref("password")], "رمزهای عبور یکسان نیستند")
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setValues({
            ...values,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            await schema.validate(values, { abortEarly: false });

            setErrors({});

            console.log(values);

        } catch (error) {
            if (error instanceof Yup.ValidationError) {
                const newErrors: Partial<SignValues> = {};

                error.inner.forEach((item) => {
                    if (item.path) {
                        newErrors[item.path as keyof SignValues] = item.message;
                    }
                });

                setErrors(newErrors);
            }
        }
    };

    return (
        <main className="sign-page" dir="rtl">

            <section className="sign-box">

                <div className="sign-header">

                    <h1>ایجاد حساب کاربری</h1>

                    <p>
                        برای شروع، اطلاعات خود را وارد کنید.
                    </p>
                </div>

                <form className="sign-form" onSubmit={handleSubmit}>

                    <div className="sign-field">
                        <label htmlFor="phone">شماره موبایل</label>

                        <input
                            type="tel"
                            id="phone"
                            name="phone"
                            placeholder="09123456789"
                            value={values.phone}
                            onChange={handleChange}
                        />

                        {errors.phone && (
                            <span className="sign-error">{errors.phone}</span>
                        )}
                    </div>

                    <div className="sign-field">
                        <label htmlFor="email">
                            ایمیل <span>(اختیاری)</span>
                        </label>

                        <input
                            type="email"
                            id="email"
                            name="email"
                            dir="ltr"
                            placeholder="example@email.com"
                            value={values.email}
                            onChange={handleChange}
                        />

                        {errors.email && (
                            <span className="sign-error">{errors.email}</span>
                        )}
                    </div>

                    <div className="sign-field">
                        <label htmlFor="password">رمز عبور</label>

                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="حداقل ۸ کاراکتر"
                            value={values.password}
                            onChange={handleChange}
                        />

                        {errors.password && (
                            <span className="sign-error">{errors.password}</span>
                        )}
                    </div>

                    <div className="sign-field">
                        <label htmlFor="confirmPassword">تأیید رمز عبور</label>

                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            placeholder="رمز عبور را مجدداً وارد کنید"
                            value={values.confirmPassword}
                            onChange={handleChange}
                        />

                        {errors.confirmPassword && (
                            <span className="sign-error">{errors.confirmPassword}</span>
                        )}
                    </div>

                    <button type="submit" className="sign-button">
                        ثبت نام
                    </button>

                </form>

                <div className="sign-login">
                    <span>اکانت دارید؟</span>
                    <Link href="/login">وارد شوید!</Link>
                </div>

            </section>

        </main>
    );
}