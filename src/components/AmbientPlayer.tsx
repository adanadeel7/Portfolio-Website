"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Play, Pause, Volume2, VolumeX, Sparkles, Disc3, Crown, Repeat } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export default function AmbientPlayer() {
  const { theme } = useTheme();
  const isAdanTheme = theme === "adan";

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isExpanded, setIsExpanded] = useState(false);

  // Sync state to refs for asynchronous event handlers
  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;
  const isAdanThemeRef = useRef(isAdanTheme);
  isAdanThemeRef.current = isAdanTheme;
  const volumeRef = useRef(volume);
  volumeRef.current = volume;
  const isMutedRef = useRef(isMuted);
  isMutedRef.current = isMuted;

  // Web Audio refs for Generative Ambient Lofi
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const chordTimerRef = useRef<NodeJS.Timeout | null>(null);

  // YouTube IFrame refs
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const isYtReadyRef = useRef(false);

  // Send command to YouTube iframe via postMessage
  const sendYouTubeCommand = useCallback((func: string, args: unknown[] = []) => {
    try {
      if (iframeRef.current && iframeRef.current.contentWindow) {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: "command", func, args }),
          "*"
        );
      }
    } catch {
      // ignore cross-origin transmission issues
    }
  }, []);

  // Stop generative ambient audio
  const stopAmbientAudio = useCallback(() => {
    if (chordTimerRef.current) {
      clearInterval(chordTimerRef.current);
      chordTimerRef.current = null;
    }
    if (audioCtxRef.current && masterGainRef.current) {
      try {
        masterGainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.15);
      } catch {
        // audio context could be closed
      }
    }
  }, []);

  // Generative Warm Ambient Chords (Fmaj9 -> Em7 -> Dm7 -> Bbmaj7)
  const chordFrequencies = [
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [164.81, 196.0, 246.94, 293.66], // Em7
    [146.83, 174.61, 220.0, 261.63], // Dm7
    [116.54, 146.83, 174.61, 220.0], // Bbmaj7
  ];
  const chordIndexRef = useRef(0);

  const playChord = useCallback((ctx: AudioContext, destination: GainNode, freqs: number[]) => {
    const now = ctx.currentTime;
    const chordGain = ctx.createGain();
    chordGain.gain.setValueAtTime(0.001, now);
    chordGain.gain.exponentialRampToValueAtTime(0.08, now + 2.5);
    chordGain.gain.exponentialRampToValueAtTime(0.0001, now + 7.8);
    chordGain.connect(destination);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(320, now);
    filter.frequency.linearRampToValueAtTime(450, now + 3);
    filter.frequency.linearRampToValueAtTime(280, now + 7.8);
    filter.connect(chordGain);

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 1.5, now);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + 8);
    });
  }, []);

  const startAmbientLoop = useCallback(() => {
    if (!audioCtxRef.current || !masterGainRef.current) return;
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;

    playChord(ctx, master, chordFrequencies[chordIndexRef.current]);
    chordIndexRef.current = (chordIndexRef.current + 1) % chordFrequencies.length;

    if (chordTimerRef.current) clearInterval(chordTimerRef.current);
    chordTimerRef.current = setInterval(() => {
      if (audioCtxRef.current && masterGainRef.current && audioCtxRef.current.state === "running") {
        playChord(audioCtxRef.current, masterGainRef.current, chordFrequencies[chordIndexRef.current]);
        chordIndexRef.current = (chordIndexRef.current + 1) % chordFrequencies.length;
      }
    }, 6000);
  }, [playChord]);

  // Start or resume ambient Web Audio safely inside user gesture
  const startAmbientAudio = useCallback(async () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

      if (!AudioCtx) return;

      if (!audioCtxRef.current) {
        const ctx = new AudioCtx();
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(isMutedRef.current ? 0 : volumeRef.current, ctx.currentTime);
        masterGain.connect(ctx.destination);

        audioCtxRef.current = ctx;
        masterGainRef.current = masterGain;
      }

      if (audioCtxRef.current.state === "suspended") {
        await audioCtxRef.current.resume();
      }

      if (audioCtxRef.current.state === "running") {
        startAmbientLoop();
        setIsPlaying(true);
      }
    } catch (err) {
      console.warn("AudioContext requires user gesture to start:", err);
    }
  }, [startAmbientLoop]);

  // Master Play Trigger
  const playTrack = useCallback(() => {
    if (isAdanThemeRef.current) {
      stopAmbientAudio();
      sendYouTubeCommand("unMute");
      sendYouTubeCommand("setVolume", [volumeRef.current * 100]);
      sendYouTubeCommand("playVideo");
      setIsPlaying(true);
    } else {
      sendYouTubeCommand("pauseVideo");
      startAmbientAudio();
    }
  }, [sendYouTubeCommand, startAmbientAudio, stopAmbientAudio]);

  // Master Pause Trigger
  const pauseTrack = useCallback(() => {
    stopAmbientAudio();
    sendYouTubeCommand("pauseVideo");
    setIsPlaying(false);
  }, [sendYouTubeCommand, stopAmbientAudio]);

  // Toggle Play / Pause from Dock Button (this click is always a valid user gesture)
  const togglePlay = () => {
    if (isPlaying) {
      pauseTrack();
    } else {
      playTrack();
    }
  };

  // Switch behavior when Theme changes
  useEffect(() => {
    if (isAdanTheme) {
      stopAmbientAudio();
      if (isPlayingRef.current) {
        sendYouTubeCommand("unMute");
        sendYouTubeCommand("setVolume", [volumeRef.current * 100]);
        sendYouTubeCommand("playVideo");
      }
    } else {
      sendYouTubeCommand("pauseVideo");
      if (isPlayingRef.current) {
        startAmbientAudio();
      }
    }
  }, [isAdanTheme, sendYouTubeCommand, startAmbientAudio, stopAmbientAudio]);

  // Listen for YouTube iframe events to handle Ready and Infinite Looping
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      try {
        const data = typeof event.data === "string" ? JSON.parse(event.data) : event.data;
        if (!data) return;

        // Player ready event
        if (data.event === "onReady" || data.infoDelivery?.playerState) {
          isYtReadyRef.current = true;
          if (isPlayingRef.current && isAdanThemeRef.current) {
            sendYouTubeCommand("unMute");
            sendYouTubeCommand("setVolume", [volumeRef.current * 100]);
            sendYouTubeCommand("playVideo");
          }
        }

        // Loop trigger on track ENDED (state: 0)
        const playerState = data.info?.playerState ?? (data.event === "onStateChange" ? data.info : undefined);
        if (playerState === 0) {
          sendYouTubeCommand("seekTo", [0, true]);
          sendYouTubeCommand("playVideo");
        }
      } catch {
        // non-JSON message from other extensions or iframes, ignore safely
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [sendYouTubeCommand]);

  // Clean, policy-compliant user gesture listener
  // Listens ONLY for actual user gestures (pointerdown, click, keydown, touchend) — never scroll!
  useEffect(() => {
    let handled = false;

    const handleFirstGesture = () => {
      if (handled) return;
      handled = true;

      // On first real user interaction, resume/play audio
      if (isAdanThemeRef.current) {
        sendYouTubeCommand("unMute");
        sendYouTubeCommand("setVolume", [volumeRef.current * 100]);
        sendYouTubeCommand("playVideo");
        setIsPlaying(true);
      } else {
        startAmbientAudio();
      }

      removeListeners();
    };

    const removeListeners = () => {
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("click", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
      window.removeEventListener("touchend", handleFirstGesture);
    };

    window.addEventListener("pointerdown", handleFirstGesture, { once: true, passive: true });
    window.addEventListener("click", handleFirstGesture, { once: true, passive: true });
    window.addEventListener("keydown", handleFirstGesture, { once: true, passive: true });
    window.addEventListener("touchend", handleFirstGesture, { once: true, passive: true });

    return () => removeListeners();
  }, [sendYouTubeCommand, startAmbientAudio]);

  // Toggle Mute
  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (isAdanTheme) {
      sendYouTubeCommand(nextMuted ? "mute" : "unMute");
    } else {
      if (masterGainRef.current && audioCtxRef.current) {
        masterGainRef.current.gain.setTargetAtTime(
          nextMuted ? 0 : volume,
          audioCtxRef.current.currentTime,
          0.05
        );
      }
    }
  };

  // Handle Volume Change
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (isMuted) setIsMuted(false);

    if (isAdanTheme) {
      sendYouTubeCommand("unMute");
      sendYouTubeCommand("setVolume", [val * 100]);
    } else {
      if (masterGainRef.current && audioCtxRef.current) {
        masterGainRef.current.gain.setTargetAtTime(val, audioCtxRef.current.currentTime, 0.05);
      }
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (chordTimerRef.current) clearInterval(chordTimerRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 select-none flex flex-col items-end gap-2">
      {/* 
        Audio-Only YouTube Stream for Adan's Theme (52 Bars by Karan Aujla):
        Mounted off-screen with allow="autoplay; encrypted-media" so the browser
        media pipeline is active without any visual video or popups on screen.
      */}
      <div
        className="fixed -top-[9999px] -left-[9999px] w-12 h-12 opacity-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
        tabIndex={-1}
      >
        <iframe
          ref={iframeRef}
          src="https://www.youtube.com/embed/4DfVxVeqk2o?enablejsapi=1&version=3&playsinline=1&controls=0&disablekb=1&fs=0&rel=0&loop=1&playlist=4DfVxVeqk2o"
          title="Adan's Theme Audio Stream - 52 Bars by Karan Aujla"
          allow="autoplay; encrypted-media"
          referrerPolicy="strict-origin-when-cross-origin"
          className="w-12 h-12"
          tabIndex={-1}
        />
      </div>

      {/* Signature Adan's Theme Header Mini-Bar above the dock */}
      {isAdanTheme && (
        <div className="flex items-center justify-between gap-2.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-950 via-zinc-950 to-amber-950 border border-amber-500/40 text-amber-300 text-[10px] font-mono shadow-[0_0_15px_rgba(245,158,11,0.25)] animate-in slide-in-from-bottom-2 duration-300">
          <span className="flex items-center gap-1.5 font-bold">
            <Crown size={11} className="text-amber-400 animate-pulse" />
            <span>52 BARS • KARAN AUJLA</span>
          </span>
          <span className="inline-flex items-center gap-1 text-[9px] uppercase font-mono px-1.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30">
            <Repeat size={9} className="animate-spin text-amber-400" />
            <span>Loop ON</span>
          </span>
        </div>
      )}

      {/* Main Floating Audio Dock Pill */}
      <div
        className={`flex items-center gap-2.5 px-3.5 py-2 rounded-full border shadow-2xl backdrop-blur-xl transition-all duration-300 ${
          isAdanTheme
            ? "bg-[#0d0b07]/95 border-amber-500/70 shadow-amber-950/60 ring-1 ring-amber-400/30"
            : isPlaying
            ? "bg-zinc-950/90 border-zinc-700/80 shadow-zinc-950/60 ring-1 ring-white/10"
            : "bg-zinc-950/70 border-zinc-800/60 shadow-black/40 hover:border-zinc-700"
        }`}
      >
        {/* Play / Pause Toggle Button */}
        <button
          onClick={togglePlay}
          className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            isAdanTheme
              ? "bg-gradient-to-r from-amber-400 to-yellow-500 text-zinc-950 hover:from-amber-300 hover:to-yellow-400 font-bold shadow-md shadow-amber-500/30"
              : isPlaying
              ? "bg-white text-zinc-950 hover:bg-zinc-200"
              : "bg-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-700"
          }`}
          title={
            isPlaying
              ? "Pause Audio"
              : isAdanTheme
              ? "Play 52 Bars by Karan Aujla (Looping Audio)"
              : "Play Generative Ambient Lofi"
          }
          aria-label={isPlaying ? "Pause Music" : "Play Music"}
        >
          {isPlaying ? (
            <Pause size={12} fill="currentColor" />
          ) : (
            <Play size={12} fill="currentColor" className="ml-0.5" />
          )}
        </button>

        {/* Equalizer animation & Title details */}
        <div
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 cursor-pointer pr-1"
        >
          {/* Animated Equalizer Bars */}
          <div className="flex items-end gap-[2px] h-3.5 w-3.5">
            <span
              className={`w-[2.5px] rounded-full transition-all ${
                isAdanTheme
                  ? isPlaying
                    ? "bg-amber-400 animate-[bounce_0.6s_ease-in-out_infinite] h-3"
                    : "bg-amber-500/40 h-1.5"
                  : isPlaying
                  ? "bg-zinc-300 animate-[bounce_0.8s_ease-in-out_infinite] h-3"
                  : "bg-zinc-600 h-1.5 opacity-40"
              }`}
            />
            <span
              className={`w-[2.5px] rounded-full transition-all ${
                isAdanTheme
                  ? isPlaying
                    ? "bg-yellow-300 animate-[bounce_0.4s_ease-in-out_0.15s_infinite] h-3.5"
                    : "bg-yellow-500/40 h-2.5"
                  : isPlaying
                  ? "bg-zinc-100 animate-[bounce_0.6s_ease-in-out_0.2s_infinite] h-3.5"
                  : "bg-zinc-500 h-2.5 opacity-40"
              }`}
            />
            <span
              className={`w-[2.5px] rounded-full transition-all ${
                isAdanTheme
                  ? isPlaying
                    ? "bg-amber-500 animate-[bounce_0.7s_ease-in-out_0.3s_infinite] h-2.5"
                    : "bg-amber-600/40 h-1"
                  : isPlaying
                  ? "bg-zinc-400 animate-[bounce_0.9s_ease-in-out_0.4s_infinite] h-2"
                  : "bg-zinc-700 h-1 opacity-40"
              }`}
            />
          </div>

          <div className="text-left">
            <p
              className={`text-[11px] font-semibold tracking-tight leading-none ${
                isAdanTheme ? "text-amber-200" : "text-zinc-200"
              }`}
            >
              {isAdanTheme ? "52 Bars" : "Focus Ambient"}
            </p>
            <p
              className={`text-[9px] font-mono leading-tight flex items-center gap-1 mt-0.5 ${
                isAdanTheme ? "text-amber-400" : "text-zinc-500"
              }`}
            >
              {isAdanTheme ? (
                <>
                  <Disc3 size={9} className="text-amber-400 animate-spin" />
                  <span>Karan Aujla • Looping</span>
                </>
              ) : (
                <>
                  <Sparkles size={9} className="text-zinc-400" />
                  <span>Generative Lofi</span>
                </>
              )}
            </p>
          </div>
        </div>

        {/* Mute Button */}
        <button
          onClick={toggleMute}
          className={`transition-colors p-1 cursor-pointer ${
            isAdanTheme ? "text-amber-300 hover:text-amber-100" : "text-zinc-400 hover:text-zinc-200"
          }`}
          title={isMuted ? "Unmute" : "Mute"}
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX size={13} className="text-rose-400" /> : <Volume2 size={13} />}
        </button>

        {/* Volume Slider (shown when expanded) */}
        {isExpanded && (
          <div
            className={`flex items-center pl-1 border-l animate-in fade-in duration-200 ${
              isAdanTheme ? "border-amber-900/60" : "border-zinc-800"
            }`}
          >
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className={`w-16 h-1 rounded-lg appearance-none cursor-pointer ${
                isAdanTheme ? "bg-amber-950 accent-amber-400" : "bg-zinc-800 accent-white"
              }`}
              title="Volume"
            />
          </div>
        )}
      </div>
    </div>
  );
}
