"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { Play, Pause, Volume2, VolumeX, Sparkles, Video, VideoOff, Crown, Disc3 } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export default function AmbientPlayer() {
  const { theme } = useTheme();
  const isAdanTheme = theme === "adan";

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  // Web Audio refs for Generative Ambient Lofi
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const chordTimerRef = useRef<NodeJS.Timeout | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  // Stop generative ambient audio
  const stopAmbientAudio = useCallback(() => {
    if (chordTimerRef.current) {
      clearInterval(chordTimerRef.current);
      chordTimerRef.current = null;
    }
    if (audioCtxRef.current && masterGainRef.current) {
      try {
        masterGainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.2);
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
      if (audioCtxRef.current && masterGainRef.current) {
        playChord(audioCtxRef.current, masterGainRef.current, chordFrequencies[chordIndexRef.current]);
        chordIndexRef.current = (chordIndexRef.current + 1) % chordFrequencies.length;
      }
    }, 6000);
  }, [playChord]);

  const startAmbientAudio = useCallback(async () => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

      if (!audioCtxRef.current) {
        const ctx = new AudioCtx();
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(isMuted ? 0 : volume, ctx.currentTime);
        masterGain.connect(ctx.destination);

        audioCtxRef.current = ctx;
        masterGainRef.current = masterGain;
      }

      if (audioCtxRef.current.state === "suspended") {
        await audioCtxRef.current.resume();
      }

      startAmbientLoop();
      setIsPlaying(true);
    } catch (err) {
      console.warn("Audio autoplay blocked by browser policy until user interaction:", err);
    }
  }, [isMuted, volume, startAmbientLoop]);

  // Master Play Trigger
  const playTrack = useCallback(() => {
    if (isAdanTheme) {
      stopAmbientAudio();
      setIsPlaying(true);
      // Command YouTube iframe to play
      if (iframeRef.current && iframeRef.current.contentWindow) {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: "command", func: "playVideo", args: [] }),
          "*"
        );
      }
    } else {
      startAmbientAudio();
    }
  }, [isAdanTheme, stopAmbientAudio, startAmbientAudio]);

  // Master Pause Trigger
  const pauseTrack = useCallback(() => {
    stopAmbientAudio();
    setIsPlaying(false);
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ event: "command", func: "pauseVideo", args: [] }),
        "*"
      );
    }
  }, [stopAmbientAudio]);

  // Toggle Play / Pause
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
      setIsPlaying(true);
      setShowVideo(true); // Auto-surface video preview on Adan's theme
    } else {
      setShowVideo(false);
      if (isPlaying) {
        startAmbientAudio();
      }
    }
  }, [isAdanTheme, isPlaying, startAmbientAudio, stopAmbientAudio]);

  // Autoplay on first user interaction anywhere on the website
  useEffect(() => {
    let triggered = false;

    const handleFirstInteraction = () => {
      if (triggered) return;
      triggered = true;
      playTrack();

      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
      window.removeEventListener("scroll", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
    };

    window.addEventListener("click", handleFirstInteraction, { once: true });
    window.addEventListener("pointerdown", handleFirstInteraction, { once: true });
    window.addEventListener("keydown", handleFirstInteraction, { once: true });
    window.addEventListener("scroll", handleFirstInteraction, { once: true });
    window.addEventListener("touchstart", handleFirstInteraction, { once: true });

    // Also attempt immediate launch (if browser autoplay policy allows)
    playTrack();

    return () => {
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
      window.removeEventListener("scroll", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
    };
  }, [playTrack]);

  // Toggle Mute
  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (isAdanTheme) {
      if (iframeRef.current && iframeRef.current.contentWindow) {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: "command", func: nextMuted ? "mute" : "unMute", args: [] }),
          "*"
        );
      }
    } else {
      if (masterGainRef.current && audioCtxRef.current) {
        masterGainRef.current.gain.setTargetAtTime(
          nextMuted ? 0 : volume,
          audioCtxRef.current.currentTime,
          0.1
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
      if (iframeRef.current && iframeRef.current.contentWindow) {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: "command", func: "setVolume", args: [val * 100] }),
          "*"
        );
      }
    } else {
      if (masterGainRef.current && audioCtxRef.current) {
        masterGainRef.current.gain.setTargetAtTime(val, audioCtxRef.current.currentTime, 0.1);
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
    <div className="fixed bottom-5 right-5 z-40 select-none flex flex-col items-end gap-2.5">
      {/* Mini Floating Video Player for 52 Bars by Karan Aujla */}
      {isAdanTheme && showVideo && (
        <div className="w-72 sm:w-80 rounded-2xl overflow-hidden border border-amber-500/50 shadow-2xl shadow-amber-950/60 bg-black backdrop-blur-xl animate-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center justify-between px-3 py-1.5 bg-gradient-to-r from-amber-950 to-zinc-950 border-b border-amber-500/30 text-amber-300 text-xs font-mono">
            <span className="flex items-center gap-1.5 font-bold">
              <Crown size={12} className="text-amber-400" />
              <span>52 Bars • Karan Aujla</span>
            </span>
            <button
              onClick={() => setShowVideo(false)}
              className="text-zinc-400 hover:text-white p-0.5 cursor-pointer"
              title="Hide Video"
            >
              <VideoOff size={13} />
            </button>
          </div>
          <div className="relative aspect-video w-full bg-black">
            <iframe
              ref={iframeRef}
              src={`https://www.youtube-nocookie.com/embed/4DfVxVeqk2o?enablejsapi=1&autoplay=${
                isPlaying ? 1 : 0
              }&mute=${isMuted ? 1 : 0}&playsinline=1&controls=1&modestbranding=1&rel=0`}
              title="52 Bars - Karan Aujla"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {/* Hidden background player for 52 Bars if video is closed */}
      {isAdanTheme && !showVideo && (
        <div className="hidden" aria-hidden="true">
          <iframe
            ref={iframeRef}
            src={`https://www.youtube-nocookie.com/embed/4DfVxVeqk2o?enablejsapi=1&autoplay=${
              isPlaying ? 1 : 0
            }&mute=${isMuted ? 1 : 0}&playsinline=1`}
            title="52 Bars Audio Stream"
          />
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
              ? "Play 52 Bars by Karan Aujla"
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
                  <span>Karan Aujla • Ikky</span>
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

        {/* Video Toggle for 52 Bars */}
        {isAdanTheme && (
          <button
            onClick={() => setShowVideo(!showVideo)}
            className={`p-1 rounded-md transition-colors cursor-pointer ${
              showVideo ? "text-amber-300 bg-amber-950/60" : "text-zinc-400 hover:text-amber-300"
            }`}
            title={showVideo ? "Hide Video Window" : "Watch 52 Bars Video"}
          >
            {showVideo ? <VideoOff size={13} /> : <Video size={13} />}
          </button>
        )}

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
