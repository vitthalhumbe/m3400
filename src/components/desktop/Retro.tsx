"use client";
import { useEffect, useRef, useState } from "react";
import { SkipBack, SkipForward, Play, Pause } from "lucide-react";
import { wallpaper, sunset } from "./pixels";

export function Sky({ theme = 0 }: { theme?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const draw = () => wallpaper(ref.current!, theme);
    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, [theme]);
  return <canvas ref={ref} className="sky" aria-hidden="true" />;
}
export function City() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => sunset(ref.current!), []);
  return (
    <canvas
      ref={ref}
      width={240}
      height={240}
      className="city"
      role="img"
      aria-label="A pixel cat watching the sun set over the city"
    />
  );
}
export function Pixel({ name }: { name: string }) {
  return (
    <span
      className="pixel"
      aria-hidden="true"
      style={{ backgroundImage: "url(/retro/" + name + ".svg)" }}
    />
  );
}
const tracks = ["Sunset Save", "Turbo 34", "Moonlit CRT"];
export function Player() {
  const audio = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  function play(offset = 0) {
    const a = audio.current!;
    if (offset) {
      const i = (index + offset + tracks.length) % tracks.length;
      setIndex(i);
      a.src = "/chips/" + i + ".mp3";
    }
    setFailed(false);
    a.volume = 0.42;
    a.play().catch((err) => {
      if (err.name !== "AbortError") setFailed(true);
    });
  }
  return (
    <div className="chip">
      <audio
        ref={audio}
        src="/chips/0.mp3"
        preload="none"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => play(1)}
        onError={() => setFailed(true)}
      />
      <span aria-live="polite">{failed ? "Retry audio" : tracks[index]}</span>
      <button aria-label="Previous track" onClick={() => play(-1)}>
        <SkipBack size={15} />
      </button>
      <button
        aria-label={playing ? "Pause music" : "Play music"}
        onClick={() => (playing ? audio.current?.pause() : play())}
      >
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
      <button aria-label="Next track" onClick={() => play(1)}>
        <SkipForward size={15} />
      </button>
    </div>
  );
}
