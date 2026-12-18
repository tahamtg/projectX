import { create } from "zustand";

interface MusicStore {
    audio: HTMLAudioElement | null;
    isPlaying: boolean;
    setAudio: (audio: HTMLAudioElement) => void;
    play: () => void;
    pause: () => void;
    openPopUp: boolean;
    showPopUp: ()=> void;
    closePopUp: ()=> void;
}

export  const storeZustand = create<MusicStore>((set, get) => ({

    audio: null,
    isPlaying: true,
    openPopUp: false,
    setAudio: (audio) => set({ audio }),

    showPopUp : ()=> set({openPopUp: true}),
    closePopUp : ()=> set({openPopUp: false}),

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