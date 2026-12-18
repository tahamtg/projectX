"use client";

import { useState, FormEvent } from "react";
import * as Yup from "yup";
import "./login.css";
import Link from "next/link";

interface LoginValues {
    username: string;
    password: string;
}

export default function Login() {

    const [values, setValues] = useState<LoginValues>({
        username: "",
        password: ""
    });

    const [errors, setErrors] = useState<Partial<LoginValues>>({});

    const schema = Yup.object({
        username: Yup.string()
            .required("نام کاربری الزامی است"),

        password: Yup.string()
            .required("رمز عبور الزامی است")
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
                const newErrors: Partial<LoginValues> = {};

                error.inner.forEach((item) => {
                    if (item.path) {
                        newErrors[item.path as keyof LoginValues] = item.message;
                    }
                });

                setErrors(newErrors);
            }
        }
    };

    return (
        <main className="login-page" dir="rtl">

            <section className="login-box">

                <div className="login-header">

                    <h1>ورود به حساب کاربری</h1>

                    <p>
                        برای ادامه، اطلاعات حساب کاربری خود را وارد کنید.
                    </p>
                </div>

                <form className="login-form" onSubmit={handleSubmit}>

                    <div className="login-field">
                        <label htmlFor="username">نام کاربری</label>

                        <input
                            type="text"
                            id="username"
                            name="username"
                            placeholder="نام کاربری خود را وارد کنید"
                            value={values.username}
                            onChange={handleChange}
                        />

                        {errors.username && (
                            <span className="login-error">{errors.username}</span>
                        )}
                    </div>

                    <div className="login-field">
                        <label htmlFor="password">رمز عبور</label>

                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="رمز عبور خود را وارد کنید"
                            value={values.password}
                            onChange={handleChange}
                        />

                        {errors.password && (
                            <span className="login-error">{errors.password}</span>
                        )}
                    </div>

                    <div className="login-extra">
                        <label>
                            <input type="checkbox" />
                            <span>مرا به خاطر بسپار</span>
                        </label>

                        <Link href="/forgot-password">فراموشی رمز عبور؟</Link>
                    </div>

                    <button type="submit" className="login-button">
                        ورود به حساب کاربری
                    </button>

                </form>

                <div className="login-register">
                    <span>حساب کاربری ندارید؟</span>
                    <Link href="/sign">ثبت نام کنید!</Link>
                </div>

            </section>

        </main>
    );
}