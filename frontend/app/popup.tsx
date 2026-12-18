"use client";

import "./popup.css";
import { storeZustand } from "./stores/StoreZustand";

interface PopUpProps {
    title?: string;
    message?: string;
    type?: "success" | "error" | "warning";
}

export default function PopUp({
    title = "عملیات موفق",
    message = "تغییرات شما با موفقیت ذخیره شد.",
    type = "success"
}: PopUpProps) {

    const isOpen = storeZustand((state) => state.openPopUp);
    const closePopUp = storeZustand((state) => state.closePopUp);

    if (!isOpen) return null;

    return (
        <div className="popup-overlay">

            <div
                className={`popup-container ${type}`}
                onClick={(e) => e.stopPropagation()}
            >

                <div className="popup-top">
                    <span className="popup-brand">NEBIRAL</span>

                    <button
                        className="popup-close"
                        aria-label="بستن"
                        onClick={closePopUp}
                    >
                        ×
                    </button>
                </div>

                <div className="popup-content">

                    <div className="popup-icon">
                        {type === "success" && "✓"}
                        {type === "error" && "!"}
                        {type === "warning" && "!"}
                    </div>

                    <h2>{title}</h2>

                    <p>{message}</p>

                </div>

                <div className="popup-footer">

                    <button
                        className="popup-button"
                        onClick={closePopUp}
                    >
                        متوجه شدم
                    </button>

                </div>

            </div>

        </div>
    );
}