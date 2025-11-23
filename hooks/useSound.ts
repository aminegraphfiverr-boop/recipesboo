import { useCallback } from 'react';

const audioContext = typeof window !== 'undefined' ? new (window.AudioContext || (window as any).webkitAudioContext)() : null;
const audioBufferCache: { [url: string]: AudioBuffer } = {};

const useSound = (url: string) => {
    const play = useCallback(() => {
        if (!audioContext || !url) return;

        const playBuffer = (buffer: AudioBuffer) => {
            if (!audioContext) return;
            const source = audioContext.createBufferSource();
            source.buffer = buffer;
            source.connect(audioContext.destination);
            source.start(0);
        };

        if (audioBufferCache[url]) {
            playBuffer(audioBufferCache[url]);
            return;
        }

        fetch(url)
            .then(response => response.arrayBuffer())
            .then(arrayBuffer => audioContext.decodeAudioData(arrayBuffer))
            .then(decodedBuffer => {
                audioBufferCache[url] = decodedBuffer;
                playBuffer(decodedBuffer);
            })
            .catch(error => console.error(`Sound ${url} could not be decoded:`, error));

    }, [url]);

    return play;
};

export default useSound;
