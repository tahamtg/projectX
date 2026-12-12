import { create } from "zustand";

interface MusicStore {
    audio: HTMLAudioElement | null;
    isPlaying: boolean;
    setAudio: (audio: HTMLAudioElement) => void;
    play: () => void;
    pause: () => void;
}

export const useMusicStore = create<MusicStore>((set, get) => ({

    audio: null,
    isPlaying: false,
    setAudio: (audio) => set({ audio }),

    play: () => {
        const audio = get().audio;

        if (audio) {
            audio.play()
                .then(() => set({ isPlaying: true }))
                .catch((error) => console.error(error));
        }
    },

    pause: () => {
        get().audio?.pause();
        set({ isPlaying: false });
    }
}));