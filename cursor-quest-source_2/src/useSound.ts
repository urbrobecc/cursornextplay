import { useRef, useCallback } from "react";

type WindowWithWebKitAudio = Window & {
  webkitAudioContext?: typeof AudioContext;
};

/**
 * Lightweight sound effects using the Web Audio API directly —
 * no external audio files needed, so the experience stays self-contained.
 */
export function useSound() {
  const ctxRef = useRef<AudioContext | null>(null);

  const getCtx = useCallback(() => {
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext || (window as WindowWithWebKitAudio).webkitAudioContext;
      if (!AudioCtx) {
        throw new Error("Web Audio API unavailable");
      }
      ctxRef.current = new AudioCtx();
    }
    return ctxRef.current;
  }, []);

  const tone = useCallback(
    (freq: number, duration: number, type: OscillatorType = "sine", volume = 0.08, delay = 0) => {
      try {
        const ctx = getCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.value = volume;
        osc.connect(gain);
        gain.connect(ctx.destination);
        const start = ctx.currentTime + delay;
        osc.start(start);
        gain.gain.setValueAtTime(volume, start);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
        osc.stop(start + duration);
      } catch {
        // audio not available — fail silently, never block the experience
      }
    },
    [getCtx]
  );

  const playClick = useCallback(() => {
    tone(720, 0.08, "triangle", 0.06);
  }, [tone]);

  const playJump = useCallback(() => {
    // quick upward sweep — needs two scheduled tones since freq ramps aren't trivial here
    tone(440, 0.09, "square", 0.05);
    tone(660, 0.12, "square", 0.05, 0.07);
  }, [tone]);

  const playWin = useCallback(() => {
    tone(523, 0.15, "triangle", 0.07, 0);
    tone(659, 0.15, "triangle", 0.07, 0.12);
    tone(784, 0.25, "triangle", 0.08, 0.24);
  }, [tone]);

  return { playClick, playJump, playWin };
}
