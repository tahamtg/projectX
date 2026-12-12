"use client";

import { useEffect, useRef } from "react";
import "./Pipline.css";

interface PipelineStep {
    number: string;
    title: string;
    description: string;
}

const steps: PipelineStep[] = [
    {
        number: "01",
        title: "انتخاب محصول",
        description: "محصول موردنظر خود را برای مشارکت انتخاب کنید."
    },
    {
        number: "02",
        title: "مشارکت کاربران",
        description: "کاربران در تأمین سرمایه موردنیاز مشارکت می‌کنند."
    },
    {
        number: "03",
        title: "تأمین سرمایه",
        description: "سرمایه موردنیاز پروژه تکمیل می‌شود."
    },
    {
        number: "04",
        title: "شروع تولید",
        description: "فرایند تولید محصول آغاز می‌شود."
    },
    {
        number: "05",
        title: "فروش محصول",
        description: "محصول تولیدشده به بازار عرضه می‌شود."
    },
    {
        number: "06",
        title: "تقسیم سود",
        description: "نتیجه مالی پروژه طبق شرایط اعلام‌شده تسویه می‌شود."
    }
];

export default function Pipeline() {

    const sectionRef = useRef<HTMLElement | null>(null);

    useEffect(() => {

        const section = sectionRef.current;

        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {

                if (entry.isIntersecting) {
                    section.classList.add("pipelineActive");
                    observer.disconnect();
                }

            },
            {
                threshold: 0.3
            }
        );

        observer.observe(section);

        return () => observer.disconnect();

    }, []);

    return (
        <section className="pipelineSection" ref={sectionRef}>

            <div className="pipelineHeader">

                <span>HOW IT WORKS</span>

                <h2>از مشارکت تا سودآوری</h2>

                <p>
                    مسیر تبدیل یک مشارکت جمعی به یک محصول واقعی
                </p>

            </div>

            <div className="pipeline">

                <div className="pipelineLine">
                    <div className="pipelineProgress"></div>
                </div>

                {steps.map((step) => (

                    <div className="pipelineStep" key={step.number}>

                        <div className={`pipelineNode pipelineNode${step.number}`}>
                            {step.number}
                        </div>
                        
                        <div className="pipelineInfo">

                            <h3>{step.title}</h3>

                            <p>{step.description}</p>

                        </div>

                    </div>

                ))}

            </div>

        </section>
    );
}