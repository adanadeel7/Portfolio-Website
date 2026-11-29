"use client";

import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, Volume2, VolumeX, Sparkles } from "lucide-react";

export default function AmbientPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [isExpanded, setIsExpanded] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize Web Audio API Generative Engine
  const startAudio = async () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        const ctx = new AudioCtx();
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(volume, ctx.currentTime);
        masterGain.connect(ctx.destination);

        audioCtxRef.current = ctx;
        masterGainRef.current = masterGain;
      }

      if (audioCtxRef.current.state === "suspended") {
        await audioCtxRef.current.resume();
      }

      playAmbientChordProgression();
      setIsPlaying(true);
    } catch (err) {
      console.warn("Web Audio not supported or blocked by user gesture:", err);
    }
  };

  const stopAudio = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (audioCtxRef.current && masterGainRef.current) {
      masterGainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.4);
    }
    setIsPlaying(false);
  };

  // Generative Warm Ambient Chords (Fmaj9 -> Am7 -> Dm9 -> Bbmaj7)
  const chordFrequencies = [
    [174.61, 220.0, 261.63, 329.63], // F, A, C, E (Fmaj7)
    [164.81, 196.0, 246.94, 293.66], // E, G, B, D (Em7)
    [146.83, 174.61, 220.0, 261.63], // D, F, A, C (Dm7)
    [116.54, 146.83, 174.61, 220.0], // Bb, D, F, A (Bbmaj7)
  ];

  let chordIndex = 0;

  const playChord = (ctx: AudioContext, destination: GainNode, freqs: number[]) => {
    const now = ctx.currentTime;
    const chordGain = ctx.createGain();
    chordGain.gain.setValueAtTime(0.001, now);
    // Soft swell in (3s) and long release (7s)
    chordGain.gain.exponentialRampToValueAtTime(0.08, now + 2.5);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, now + 7.8);
    chordGain.connect(destination);

    // Warm Lowpass filter
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(320, now);
    filter.frequency.linearRampToValueAtTime(450, now + 3);
    filter.frequency.linearRampToValueAtTime(280, now + 7.8);
    filter.connect(chordGain);

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      // Triangle + sine gives a warm, tape-saturated Rhodes/synth tone
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      // Slight detune for analog warmth
      osc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 1.5, now);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + 8);
    });
  };

  const playAmbientChordProgression = () => {
    if (!audioCtxRef.current || !masterGainRef.current) return;
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;

    // Play immediate first chord
    playChord(ctx, master, chordFrequencies[chordIndex]);
    chordIndex = (chordIndex + 1) % chordFrequencies.length;

    // Trigger next chord every 6 seconds
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      if (audioCtxRef.current && masterGainRef.current) {
        playChord(audioCtxRef.current, masterGainRef.current, chordFrequencies[chordIndex]);
        chordIndex = (chordIndex + 1) % chordFrequencies.length;
      }
    }, 6000);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      startAudio();
    }
  };

  const toggleMute = () => {
    if (!masterGainRef.current || !audioCtxRef.current) return;
    if (isMuted) {
      masterGainRef.current.gain.setTargetAtTime(volume, audioCtxRef.current.currentTime, 0.1);
      setIsMuted(false);
    } else {
      masterGainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.1);
      setIsMuted(true);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (masterGainRef.current && audioCtxRef.current && !isMuted) {
      masterGainRef.current.gain.setTargetAtTime(val, audioCtxRef.current.currentTime, 0.1);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 select-none">
      <div
        className={`flex items-center gap-2.5 px-3.5 py-2 rounded-full border shadow-xl backdrop-blur-xl transition-all duration-300 ${
          isPlaying
            ? "bg-zinc-950/90 border-zinc-700/80 shadow-zinc-950/60 ring-1 ring-white/10"
            : "bg-zinc-950/70 border-zinc-800/60 shadow-black/40 hover:border-zinc-700"
        }`}
      >
        {/* Play / Pause Toggle Button */}
        <button
          onClick={togglePlay}
          className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            isPlaying
              ? "bg-white text-zinc-950 hover:bg-zinc-200"
              : "bg-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-700"
          }`}
          title={isPlaying ? "Pause Ambient Sound" : "Play Generative Ambient Lofi"}
          aria-label={isPlaying ? "Pause Ambient Sound" : "Play Generative Ambient Lofi"}
        >
          {isPlaying ? <Pause size={12} fill="currentColor" /> : <Play size={12} fill="currentColor" className="ml-0.5" />}
        </button>

        {/* Equalizer animation & Title */}
        <div
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 cursor-pointer pr-1"
        >
          {/* Animated Equalizer Bars */}
          <div className="flex items-end gap-[2px] h-3.5 w-3.5">
            <span
              className={`w-[2.5px] rounded-full bg-zinc-300 transition-all ${
                isPlaying ? "animate-[bounce_0.8s_ease-in-out_infinite] h-3" : "h-1.5 opacity-40"
              }`}
            />
            <span
              className={`w-[2.5px] rounded-full bg-zinc-100 transition-all ${
                isPlaying ? "animate-[bounce_0.6s_ease-in-out_0.2s_infinite] h-3.5" : "h-2.5 opacity-40"
              }`}
            />
            <span
              className={`w-[2.5px] rounded-full bg-zinc-400 transition-all ${
                isPlaying ? "animate-[bounce_0.9s_ease-in-out_0.4s_infinite] h-2" : "h-1 opacity-40"
              }`}
            />
          </div>

          <div className="text-left">
            <p className="text-[11px] font-medium tracking-tight text-zinc-200 leading-none">
              Focus Ambient
            </p>
            <p className="text-[9px] font-mono text-zinc-500 leading-tight flex items-center gap-1 mt-0.5">
              <Sparkles size={9} className="text-zinc-400" />
              <span>Generative Lofi</span>
            </p>
          </div>
        </div>

        {/* Mute Button */}
        <button
          onClick={toggleMute}
          className="text-zinc-400 hover:text-zinc-200 transition-colors p-1 cursor-pointer"
          title={isMuted ? "Unmute" : "Mute"}
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX size={13} className="text-rose-400" /> : <Volume2 size={13} />}
        </button>

        {/* Volume Slider (shown when expanded or hovering) */}
        {isExpanded && (
          <div className="flex items-center pl-1 border-l border-zinc-800 animate-in fade-in duration-200">
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="w-16 h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-white"
              title="Volume"
            />
          </div>
        )}
      </div>
    </div>
  );
}
