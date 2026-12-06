"use client";

import { useEffect, useRef, useState } from "react";
import { AudioLines, VolumeX } from "lucide-react";
import { ui } from "@/data/ui";
import { useLocale } from "@/components/providers/locale-provider";

const TRACK_SRC = "/audio/jazz-sax-slow.wav"; // PLACEHOLDER — swap for a licensed track
const TARGET_VOLUME = 0.35;
const FADE_MS = 700;

/**
 * Ambient jazz toggle. Audio is only created and fetched on the first click
 * (saves ~1MB on page load) and never autoplays — browsers block unsolicited
 * audio, and visitors shouldn't be surprised by sound anyway.
 */
export function SoundToggle() {
  const { t } = useLocale();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);

  // Stop audio and any running fade when the component unmounts.
  useEffect(() => {
    return () => {
      if (fadeRef.current !== null) cancelAnimationFrame(fadeRef.current);
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  function fadeTo(target: number, onDone?: () => void) {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeRef.current !== null) cancelAnimationFrame(fadeRef.current);
    const from = audio.volume;
    const start = performance.now();
    const step = (now: number) => {
      const k = Math.min((now - start) / FADE_MS, 1);
      audio.volume = from + (target - from) * k;
      if (k < 1) {
        fadeRef.current = requestAnimationFrame(step);
      } else {
        fadeRef.current = null;
        onDone?.();
      }
    };
    fadeRef.current = requestAnimationFrame(step);
  }

  async function toggle() {
    if (!audioRef.current) {
      const audio = new Audio(TRACK_SRC);
      audio.loop = true;
      audio.volume = 0;
      audio.preload = "auto";
      audioRef.current = audio;
    }
    const audio = audioRef.current;

    if (playing) {
      fadeTo(0, () => audio.pause());
      setPlaying(false);
      return;
    }
    try {
      await audio.play();
      fadeTo(TARGET_VOLUME);
      setPlaying(true);
    } catch {
      // Playback blocked or the file is missing — stay silent, button stays off.
      setPlaying(false);
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? t(ui.a11y.pauseMusic) : t(ui.a11y.playMusic)}
      title={playing ? t(ui.a11y.pauseMusic) : t(ui.a11y.playMusic)}
      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-foreground hover:text-background"
    >
      {playing ? (
        <AudioLines className="h-4 w-4 animate-pulse text-accent" aria-hidden />
      ) : (
        <VolumeX className="h-4 w-4" aria-hidden />
      )}
    </button>
  );
}
