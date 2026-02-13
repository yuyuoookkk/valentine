"use client";

import { useEffect, useState } from "react";

export function useSound(url: string) {
    const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

    useEffect(() => {
        setAudio(new Audio(url));
    }, [url]);

    const play = () => {
        if (audio) {
            audio.currentTime = 0;
            audio.play().catch((error) => console.log("Audio play failed", error));
        }
    };

    return play;
}
