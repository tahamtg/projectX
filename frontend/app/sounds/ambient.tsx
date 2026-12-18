"use client";

import { useEffect } from "react";
import { storeZustand } from "../stores/StoreZustand";

export default function BackgroundMusic() {

    const setAudio = storeZustand((state) => state.setAudio);

    useEffect(() => {

        const audio = new Audio("/ambient.m4a");

        audio.loop = true;
        audio.volume = 0.35;

        setAudio(audio);

        const Play = () => {
            audio.play()
                .then(() => {
                    window.removeEventListener("scroll", Play);
                    window.removeEventListener("touchstart", Play);
                    window.removeEventListener("touchmove", Play);
                })
                .catch((error) => console.error(error));
        };

        window.addEventListener("scroll", Play);
        window.addEventListener("touchstart", Play);
        window.addEventListener("touchmove", Play);

        return () => {
            window.removeEventListener("scroll", Play);
            window.removeEventListener("touchstart", Play);
            window.removeEventListener("touchmove", Play);

            audio.pause();
            audio.src = "";
        };

    }, [setAudio]);

    return null;
}