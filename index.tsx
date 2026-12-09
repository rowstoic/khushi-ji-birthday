import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Sparkles, RotateCcw, Flame, Utensils, Heart, Mic, X, Music, Play, Pause } from 'lucide-react';

/**
 * ============================================================================
 * WEB AUDIO SYNTHESIZER (Tactile Foley & Delicate Music-Box Engine)
 * ============================================================================
 * Pure Web Audio API synthesis with zero external dependencies:
 * - Soft breath/wind dispersion when blowing candles
 * - Crisp metallic server glide & porcelain shimmer
 * - Cotton-rag & vellum paper rustle
 * - Delicate celesta / music-box birthday phrase
 */
class TactileAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setEnabled(val) {
    this.enabled = val;
    if (val) this.init();
  }

  playBlowOut(intensity = 1) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const duration = 0.55 * intensity;
      const bufferSize = Math.floor(this.ctx.sampleRate * duration);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(460, now);
      filter.frequency.exponentialRampToValueAtTime(140, now + duration);
      filter.Q.value = 1.3;

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.24 * intensity, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(now);
    } catch {
      // Ignore Web Audio errors when autoplay is blocked
    }
  }

  playSlice() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1680, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.36);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.04, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.44);
    } catch {
      // Ignore Web Audio errors
    }
  }

  playWaxCrack() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.08);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    } catch {
      // Ignore Web Audio errors
    }
  }

  playPaperUnfold() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.48);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        const env = Math.pow(Math.sin((i / bufferSize) * Math.PI), 0.65);
        data[i] = (Math.random() * 2 - 1) * env;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.setValueAtTime(1150, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.46);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(now);
    } catch {
      // Ignore Web Audio errors
    }
  }

  playMusicBoxPhrase() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const now = this.ctx.currentTime;
      const melody = [
        { f: 523.25, t: 0.0, d: 1.1 },
        { f: 659.25, t: 0.14, d: 1.1 },
        { f: 783.99, t: 0.28, d: 1.2 },
        { f: 987.77, t: 0.42, d: 1.35 },
        { f: 1046.5, t: 0.58, d: 1.6 },
      ];

      melody.forEach((n) => {
        const osc = this.ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.f, now + n.t);

        const overtone = this.ctx.createOscillator();
        overtone.type = 'triangle';
        overtone.frequency.setValueAtTime(n.f * 2, now + n.t);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.0001, now + n.t);
        gain.gain.linearRampToValueAtTime(0.042, now + n.t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + n.t + n.d);

        const overGain = this.ctx.createGain();
        overGain.gain.setValueAtTime(0.0001, now + n.t);
        overGain.gain.linearRampToValueAtTime(0.012, now + n.t + 0.015);
        overGain.gain.exponentialRampToValueAtTime(0.0001, now + n.t + n.d * 0.45);

        osc.connect(gain);
        overtone.connect(overGain);
        gain.connect(this.ctx.destination);
        overtone.connect(this.ctx.destination);

        osc.start(now + n.t);
        overtone.start(now + n.t);
        osc.stop(now + n.t + n.d + 0.05);
        overtone.stop(now + n.t + n.d + 0.05);
      });
    } catch {
      // Ignore Web Audio errors
    }
  }
}

const soundEngine = new TactileAudioEngine();

/**
 * ============================================================================
 * 1. ARTISANAL BIRTHDAY CAKE COMPONENT (`BirthdayCake`)
 * ============================================================================
 */
function BirthdayCake({ reducedMotion, onCelebrate }) {
  const [litCandles, setLitCandles] = useState([true, true, true, true]);
  const [smokeEmitters, setSmokeEmitters] = useState([]);
  const [isCutting, setIsCutting] = useState(false);
  const [isCut, setIsCut] = useState(false);
  const [micListening, setMicListening] = useState(false);
  const smokeCanvasRef = useRef(null);
  const micCleanupRef = useRef(null);

  const candles = [
    { id: 0, x: 146, y: 85, h: 42, tilt: -2.4, delay: '0s' },
    { id: 1, x: 182, y: 75, h: 48, tilt: 1.1, delay: '0.18s' },
    { id: 2, x: 222, y: 77, h: 46, tilt: -0.9, delay: '0.32s' },
    { id: 3, x: 256, y: 88, h: 41, tilt: 2.6, delay: '0.12s' },
  ];

  const anyLit = litCandles.some(Boolean);
  const litCount = litCandles.filter(Boolean).length;

  const spawnSmokeForCandles = useCallback((indices) => {
    const now = performance.now();
    setSmokeEmitters((prev) => [
      ...prev.filter((e) => now - e.startTime < 4600),
      ...indices.map((idx) => {
        const c = candles[idx];
        return {
          id: `${idx}-${now}-${Math.random()}`,
          candleIdx: idx,
          baseX: c.x,
          baseY: c.y - c.h - 4,
          startTime: now,
          phase: Math.random() * Math.PI * 2,
          drift: (Math.random() - 0.5) * 0.55,
          particles: Array.from({ length: 30 }, (_, pIdx) => ({
            age: -pIdx * 2.8,
            x: c.x,
            y: c.y - c.h - 4,
            vx: (Math.random() - 0.5) * 0.24,
            vy: -(0.52 + Math.random() * 0.44),
            radius: 1.4 + Math.random() * 2.1,
            wobbleFreq: 0.042 + Math.random() * 0.028,
            wobbleAmp: 0.42 + Math.random() * 0.58,
          })),
        };
      }),
    ]);
  }, []);

  const handleBlowSingleCandle = useCallback(
    (idx, e) => {
      if (e) e.stopPropagation();
      setLitCandles((prev) => {
        if (!prev[idx]) return prev;
        const next = [...prev];
        next[idx] = false;
        soundEngine.playBlowOut(0.75);
        spawnSmokeForCandles([idx]);
        if (!next.some(Boolean) && onCelebrate) {
          onCelebrate('wish');
        }
        return next;
      });
    },
    [spawnSmokeForCandles, onCelebrate]
  );

  const handleBlowAllCandles = useCallback(() => {
    setLitCandles((prev) => {
      const stillLitIndices = prev
        .map((lit, idx) => (lit ? idx : -1))
        .filter((idx) => idx !== -1);
      if (stillLitIndices.length === 0) return prev;

      soundEngine.playBlowOut(1);
      spawnSmokeForCandles(stillLitIndices);
      if (onCelebrate) onCelebrate('wish');
      return [false, false, false, false];
    });
  }, [spawnSmokeForCandles, onCelebrate]);

  const toggleMicBlowDetection = async () => {
    if (micListening) {
      if (micCleanupRef.current) micCleanupRef.current();
      setMicListening(false);
      return;
    }

    if (!navigator?.mediaDevices?.getUserMedia) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const audioCtx = new AudioCtx();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      setMicListening(true);
      let active = true;

      const checkBlow = () => {
        if (!active) return;
        analyser.getByteFrequencyData(dataArray);
        let lowBandSum = 0;
        for (let i = 1; i < 14; i++) lowBandSum += dataArray[i];
        const avgLow = lowBandSum / 13;

        if (avgLow > 138) {
          handleBlowAllCandles();
          cleanup();
          return;
        }
        requestAnimationFrame(checkBlow);
      };

      const cleanup = () => {
        active = false;
        stream.getTracks().forEach((t) => t.stop());
        if (audioCtx.state !== 'closed') {
          audioCtx.close().catch(() => {});
        }
        micCleanupRef.current = null;
        setMicListening(false);
      };

      micCleanupRef.current = cleanup;
      requestAnimationFrame(checkBlow);
    } catch {
      setMicListening(false);
    }
  };

  useEffect(() => {
    return () => {
      if (micCleanupRef.current) micCleanupRef.current();
    };
  }, []);

  const handleCutCake = useCallback(() => {
    if (isCut || isCutting) return;
    if (anyLit) {
      handleBlowAllCandles();
    }
    setIsCutting(true);
    soundEngine.playSlice();

    setTimeout(() => {
      setIsCut(true);
      setIsCutting(false);
      soundEngine.playMusicBoxPhrase();
      if (onCelebrate) onCelebrate('slice');
    }, reducedMotion ? 260 : 980);
  }, [anyLit, isCut, isCutting, handleBlowAllCandles, reducedMotion, onCelebrate]);

  const handleResetCake = (e) => {
    e.stopPropagation();
    setLitCandles([true, true, true, true]);
    setSmokeEmitters([]);
    setIsCutting(false);
    setIsCut(false);
  };

  useEffect(() => {
    if (smokeEmitters.length === 0 || !smokeCanvasRef.current) return;

    const canvas = smokeCanvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animId;
    const maxDuration = reducedMotion ? 1600 : 4800;

    const render = (now) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let stillActive = false;

      smokeEmitters.forEach((emitter) => {
        const elapsed = now - emitter.startTime;
        if (elapsed > maxDuration) return;
        stillActive = true;

        const globalFade = Math.max(
          0,
          1 - Math.max(0, elapsed - maxDuration * 0.55) / (maxDuration * 0.45)
        );

        ctx.save();
        ctx.beginPath();
        let started = false;

        emitter.particles.forEach((p, idx) => {
          p.age += 1;
          if (p.age < 0) return;

          const curl =
            Math.sin(p.age * p.wobbleFreq + emitter.phase + idx * 0.14) *
            p.wobbleAmp;
          p.x += p.vx + curl * 0.48 + emitter.drift * 0.22;
          p.y += p.vy;
          p.radius += 0.072;

          if (!started) {
            ctx.moveTo(p.x, p.y);
            started = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }

          const lifeRatio = Math.min(1, p.age / 140);
          const alpha = (1 - lifeRatio) * 0.32 * globalFade;

          if (alpha > 0.005) {
            const grad = ctx.createRadialGradient(
              p.x,
              p.y,
              0,
              p.x,
              p.y,
              p.radius * 2.15
            );
            grad.addColorStop(0, `rgba(247, 244, 240, ${alpha})`);
            grad.addColorStop(0.55, `rgba(216, 210, 204, ${alpha * 0.5})`);
            grad.addColorStop(1, 'rgba(216, 210, 204, 0)');

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius * 2.15, 0, Math.PI * 2);
            ctx.fill();
          }
        });

        ctx.strokeStyle = `rgba(238, 234, 230, ${0.18 * globalFade})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
      });

      if (stillActive) {
        animId = requestAnimationFrame(render);
      } else {
        setSmokeEmitters([]);
      }
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [smokeEmitters, reducedMotion]);

  return (
    <div className="relative flex flex-col items-center select-none group">
      <div className="mb-3 flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-[#6e474f] font-semibold">
        <span>01 · Artisanal Cake</span>
        {(!anyLit || isCut || litCount < 4) && (
          <button
            type="button"
            onClick={handleResetCake}
            title="Relight candles & restore cake"
            className="ml-1.5 inline-flex items-center gap-1 rounded-full bg-[#4a1c28]/10 hover:bg-[#4a1c28]/15 border border-[#4a1c28]/15 px-3 py-0.5 text-[10px] tracking-wider text-[#4a1c28] transition-colors"
          >
            <RotateCcw className="w-2.5 h-2.5" />
            Relight
          </button>
        )}
      </div>

      <div className="relative w-full max-w-[340px] sm:max-w-[416px] aspect-[410/355] flex items-center justify-center mx-auto">
        <div
          className="pointer-events-none absolute top-5 left-1/2 -translate-x-1/2 w-72 h-60 rounded-full transition-opacity duration-1000"
          style={{
            opacity: anyLit ? 0.35 + (litCount / 4) * 0.6 : 0,
            background:
              'radial-gradient(circle, rgba(255,216,142,0.52) 0%, rgba(232,144,156,0.18) 50%, rgba(255,178,92,0) 76%)',
            filter: 'blur(14px)',
          }}
        />

        <canvas
          ref={smokeCanvasRef}
          width={410}
          height={345}
          className="pointer-events-none absolute inset-0 w-full h-full z-30"
        />

        <svg
          viewBox="0 0 410 345"
          className="w-full h-full overflow-visible drop-shadow-[0_20px_26px_rgba(42,27,16,0.24)]"
          role="img"
          aria-label="Artisanal vanilla-rose birthday cake with lit beeswax candles and gilded Khushi Ji plaque"
        >
          <defs>
            <filter id="buttercreamTexture" x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.72"
                numOctaves="3"
                seed="14"
                result="noise"
              />
              <feColorMatrix
                type="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.048 0"
                in="noise"
                result="softNoise"
              />
              <feComposite in="softNoise" in2="SourceGraphic" operator="over" />
            </filter>

            <filter id="spongeCrumb" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="1.05"
                numOctaves="4"
                seed="8"
                result="crumb"
              />
              <feColorMatrix
                type="matrix"
                values="0.82 0 0 0 0.1  0 0.72 0 0 0.08  0 0 0.52 0 0.04  0 0 0 0.18 0"
                in="crumb"
                result="warmCrumb"
              />
              <feComposite in="warmCrumb" in2="SourceGraphic" operator="over" />
            </filter>

            <radialGradient id="topFrostingLight" cx="38%" cy="34%" r="62%">
              <stop offset="0%" stopColor={anyLit ? '#fffdf6' : '#fdf9f2'} />
              <stop offset="52%" stopColor="#f4e4d0" />
              <stop offset="100%" stopColor="#dfc2a3" />
            </radialGradient>

            <linearGradient id="cakeSideCylinder" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#edd6bc" />
              <stop offset="22%" stopColor="#fdf4e8" />
              <stop offset="56%" stopColor="#e8ccb0" />
              <stop offset="84%" stopColor="#cfa783" />
              <stop offset="100%" stopColor="#b58962" />
            </linearGradient>

            <linearGradient id="roseOmbre" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#faebe2" stopOpacity="0.1" />
              <stop offset="58%" stopColor="#e5afa0" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#c87d69" stopOpacity="0.74" />
            </linearGradient>

            <linearGradient id="porcelainPlate" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="30%" stopColor="#faf7f3" />
              <stop offset="68%" stopColor="#e7e1d8" />
              <stop offset="100%" stopColor="#c7bfb4" />
            </linearGradient>

            <linearGradient id="porcelainPedestal" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#e8e1d7" />
              <stop offset="34%" stopColor="#ffffff" />
              <stop offset="68%" stopColor="#dcd4c9" />
              <stop offset="100%" stopColor="#b5aca0" />
            </linearGradient>

            <linearGradient id="silverBlade" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="35%" stopColor="#d8dde2" />
              <stop offset="68%" stopColor="#949ea8" />
              <stop offset="100%" stopColor="#eef2f5" />
            </linearGradient>

            <linearGradient id="walnutHandle" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6e462b" />
              <stop offset="50%" stopColor="#4a2c18" />
              <stop offset="100%" stopColor="#2c180b" />
            </linearGradient>

            <linearGradient id="goldLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fae49c" />
              <stop offset="48%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#a67e19" />
            </linearGradient>

            <linearGradient id="darkChocolate" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4b2e20" />
              <stop offset="50%" stopColor="#331d13" />
              <stop offset="100%" stopColor="#21110a" />
            </linearGradient>
          </defs>

          <ellipse
            cx="218"
            cy="312"
            rx="126"
            ry="18"
            transform="rotate(5 218 312)"
            fill="rgba(34, 20, 10, 0.25)"
          />
          <ellipse cx="204" cy="307" rx="96" ry="13.5" fill="rgba(28, 16, 8, 0.34)" />
          <ellipse cx="200" cy="305" rx="64" ry="8.5" fill="rgba(22, 12, 6, 0.4)" />

          <path
            d="M 142 300 C 142 289, 174 284, 182 274 L 185 236 L 215 236 L 218 274 C 226 284, 258 289, 258 300 C 258 306, 142 306, 142 300 Z"
            fill="url(#porcelainPedestal)"
          />
          <ellipse cx="200" cy="258" rx="20" ry="4.5" fill="#ebe6df" stroke="#cfc7bc" strokeWidth="0.8" />

          <ellipse cx="200" cy="234" rx="135" ry="30" fill="#cfc7bc" />
          <ellipse cx="200" cy="229" rx="135" ry="29" fill="url(#porcelainPlate)" />
          <ellipse
            cx="200"
            cy="228"
            rx="125"
            ry="25.5"
            fill="none"
            stroke="url(#goldLeaf)"
            strokeWidth="0.9"
            opacity="0.7"
          />

          <ellipse cx="200" cy="224" rx="104" ry="23" fill="rgba(68, 44, 26, 0.28)" />

          <g
            onClick={anyLit ? handleBlowAllCandles : handleCutCake}
            className="cursor-pointer"
          >
            <path
              d="M 102 104 L 102 215 C 102 233, 298 233, 298 215 L 298 104 Z"
              fill="url(#cakeSideCylinder)"
              filter="url(#buttercreamTexture)"
            />

            <path
              d="M 102 152 L 102 215 C 102 233, 298 233, 298 215 L 298 152 Z"
              fill="url(#roseOmbre)"
            />

            <path
              d="M 103 136 Q 200 153 297 136"
              fill="none"
              stroke="rgba(255,255,255,0.48)"
              strokeWidth="1.5"
            />
            <path
              d="M 103 172 Q 200 189 297 172"
              fill="none"
              stroke="rgba(182, 138, 104, 0.24)"
              strokeWidth="1.6"
            />
            <path
              d="M 103 196 Q 200 213 297 196"
              fill="none"
              stroke="rgba(255,255,255,0.36)"
              strokeWidth="1.2"
            />

            <polygon points="128,154 136,150 139,158 130,161" fill="url(#goldLeaf)" opacity="0.9" />
            <polygon points="142,174 148,171 150,178 143,180" fill="url(#goldLeaf)" opacity="0.84" />
            <polygon points="252,144 260,140 262,148 254,150" fill="url(#goldLeaf)" opacity="0.88" />
            <polygon points="266,182 272,179 273,186 267,188" fill="url(#goldLeaf)" opacity="0.82" />

            <g transform="translate(196, 178)">
              <rect x="-41" y="-12" width="82" height="24" rx="12" fill="rgba(48, 24, 12, 0.28)" />
              <rect
                x="-41"
                y="-14"
                width="82"
                height="24"
                rx="12"
                fill="url(#darkChocolate)"
                stroke="url(#goldLeaf)"
                strokeWidth="1.1"
              />
              <text
                x="0"
                y="-3"
                textAnchor="middle"
                fill="#fae5a5"
                fontSize="6.4"
                letterSpacing="1.3"
                fontFamily="'Cormorant Garamond', Georgia, serif"
              >
                HAPPY BIRTHDAY
              </text>
              <text
                x="0"
                y="7.4"
                textAnchor="middle"
                fill="#fff6dc"
                fontSize="12.5"
                fontFamily="'Allura', cursive"
                fontWeight="400"
              >
                Khushi Ji
              </text>
            </g>

            {Array.from({ length: 19 }).map((_, idx) => {
              const t = idx / 18;
              const angle = Math.PI * (0.06 + t * 0.88);
              const px = 200 + Math.cos(angle) * 97;
              const py = 214 + Math.sin(angle) * 16;
              return (
                <g key={idx}>
                  <circle cx={px} cy={py + 1.5} r="4.8" fill="rgba(148,108,82,0.26)" />
                  <circle cx={px} cy={py} r="4.6" fill="#fbf3e8" />
                  <circle cx={px - 1.2} cy={py - 1.3} r="1.5" fill="#ffffff" />
                </g>
              );
            })}

            <ellipse
              cx="200"
              cy="104"
              rx="98"
              ry="24"
              fill="url(#topFrostingLight)"
              filter="url(#buttercreamTexture)"
            />
            <path
              d="M 104 103 C 106 87, 148 80, 196 80"
              fill="none"
              stroke="rgba(255, 253, 248, 0.88)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <ellipse
              cx="200"
              cy="104"
              rx="97"
              ry="23.2"
              fill="none"
              stroke="rgba(255,255,255,0.52)"
              strokeWidth="1.1"
            />

            {isCut && (
              <g>
                <path
                  d="M 200 104 L 266 118 L 266 222 L 200 206 Z"
                  fill="#cfa376"
                  filter="url(#spongeCrumb)"
                />
                <path d="M 200 104 L 244 123 L 244 227 L 200 206 Z" fill="#e6be8a" filter="url(#spongeCrumb)" />
                <path d="M 200 136 L 244 155 L 244 162 L 200 143 Z" fill="#9e2a3b" />
                <path d="M 200 143 L 244 162 L 244 168 L 200 149 Z" fill="#fff8ee" />
                <path d="M 200 171 L 244 190 L 244 197 L 200 178 Z" fill="#9e2a3b" />
                <path d="M 200 178 L 244 197 L 244 203 L 200 184 Z" fill="#fff8ee" />

                <path d="M 200 104 L 274 116 L 274 218 L 200 206 Z" fill="#c99b68" filter="url(#spongeCrumb)" />
                <path d="M 200 136 L 274 148 L 274 155 L 200 143 Z" fill="#7d1e2c" />
                <path d="M 200 143 L 274 155 L 274 161 L 200 149 Z" fill="#ede0cf" />
                <path d="M 200 171 L 274 183 L 274 190 L 200 178 Z" fill="#7d1e2c" />
                <path d="M 200 178 L 274 190 L 274 196 L 200 184 Z" fill="#ede0cf" />
              </g>
            )}

            {[
              { x: 122, y: 99, scale: 0.92 },
              { x: 152, y: 87, scale: 0.85 },
              { x: 196, y: 83, scale: 0.85 },
              { x: 242, y: 87, scale: 0.88 },
              { x: 118, y: 111, scale: 1.0 },
              { x: 158, y: 119, scale: 1.05 },
              { x: 202, y: 122, scale: 1.08 },
            ].map((r, i) => (
              <g key={i} transform={`translate(${r.x}, ${r.y}) scale(${r.scale})`}>
                <ellipse cx="0" cy="3" rx="13" ry="6.5" fill="rgba(166,120,90,0.22)" />
                <path d="M -11 0 C -11 -7, 11 -7, 11 0 C 11 5, -11 5, -11 0 Z" fill="#f7e6d6" />
                <path d="M -7 -1.5 C -7 -6.5, 7 -6.5, 7 -1.5 C 7 2.5, -7 2.5, -7 -1.5 Z" fill="#fdf6ee" />
                <path
                  d="M -3 -3 C -3 -6, 3 -6, 3 -3"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </g>
            ))}

            <g transform="translate(148, 102) rotate(-22)">
              <ellipse cx="0" cy="0" rx="8" ry="4" fill="#4f7556" />
              <line x1="-6" y1="0" x2="6" y2="0" stroke="#8ab08f" strokeWidth="0.7" />
            </g>

            <g transform="translate(138, 108)">
              <ellipse cx="0" cy="4" rx="7" ry="3.2" fill="rgba(80,15,25,0.28)" />
              <circle cx="-3" cy="1" r="3.4" fill="#a81d34" />
              <circle cx="3" cy="1" r="3.4" fill="#96162b" />
              <circle cx="0" cy="-2.2" r="3.6" fill="#c42742" />
              <circle cx="-1" cy="-3" r="1.1" fill="#f2889a" />
            </g>
            <g transform="translate(180, 115)">
              <ellipse cx="0" cy="4" rx="7.5" ry="3.4" fill="rgba(80,15,25,0.28)" />
              <circle cx="-3.2" cy="1" r="3.5" fill="#9e192f" />
              <circle cx="3.2" cy="1" r="3.5" fill="#8c1226" />
              <circle cx="0" cy="-2.4" r="3.8" fill="#c92a45" />
              <circle cx="-1.1" cy="-3.2" r="1.2" fill="#f2889a" />
            </g>
            <g transform="translate(170, 96)">
              <circle cx="0" cy="0" r="4.2" fill="#2d3b59" />
              <circle cx="-1.3" cy="-1.3" r="1.3" fill="#7d94c4" />
              <circle cx="6" cy="2" r="3.8" fill="#232f47" />
              <circle cx="5" cy="1" r="1.1" fill="#6d83b0" />
            </g>

            <g transform="translate(226, 97) rotate(-14)">
              <ellipse cx="0" cy="6" rx="14" ry="5" fill="rgba(90,45,35,0.24)" />
              <ellipse cx="0" cy="2" rx="13" ry="5.5" fill="#d98c84" />
              <rect x="-12" y="-1" width="24" height="3" rx="1.5" fill="#f7e5d7" />
              <ellipse cx="0" cy="-3.5" rx="13" ry="5.5" fill="#e8a59e" />
              <ellipse cx="-3" cy="-5" rx="6" ry="1.8" fill="rgba(255,255,255,0.45)" />
            </g>

            {candles.map((c, idx) => {
              const isLit = litCandles[idx];
              const recentlyBlown =
                !isLit && smokeEmitters.some((e) => e.candleIdx === idx);
              return (
                <g
                  key={c.id}
                  onClick={(e) => handleBlowSingleCandle(idx, e)}
                  transform={`translate(${c.x}, ${c.y}) rotate(${c.tilt})`}
                  className={isLit ? 'cursor-pointer' : 'cursor-default'}
                >
                  <rect x="-12" y={-c.h - 24} width="24" height={c.h + 26} fill="transparent" />
                  <ellipse cx="0" cy="1.5" rx="5.5" ry="2.4" fill="rgba(120,76,48,0.3)" />
                  <rect x="-3.6" y={-c.h} width="7.2" height={c.h} rx="2.5" fill="#faf0dc" />
                  <rect
                    x="0.5"
                    y={-c.h}
                    width="3.1"
                    height={c.h}
                    rx="1.5"
                    fill="rgba(214, 179, 130, 0.45)"
                  />
                  <path
                    d={`M -3.5 ${-c.h * 0.25} L 3.5 ${-c.h * 0.35} M -3.5 ${-c.h * 0.58} L 3.5 ${-c.h * 0.68} M -3.5 ${-c.h * 0.85} L 3.5 ${-c.h * 0.93}`}
                    stroke="#d9a773"
                    strokeWidth="1.2"
                    opacity="0.68"
                  />
                  <line
                    x1="0"
                    y1={-c.h}
                    x2="0"
                    y2={-c.h - 5.5}
                    stroke="#2b211a"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                  {recentlyBlown && (
                    <circle
                      cx="0"
                      cy={-c.h - 5.5}
                      r="1.8"
                      fill="#ff6a1a"
                      className="animate-ping"
                    />
                  )}
                  {isLit && (
                    <g transform={`translate(0, ${-c.h - 6})`}>
                      <g
                        style={{
                          transformBox: 'fill-box',
                          transformOrigin: '50% 100%',
                          animation: reducedMotion
                            ? 'none'
                            : 'candleFlicker 1.65s ease-in-out infinite alternate',
                          animationDelay: c.delay,
                        }}
                      >
                        <ellipse cx="0" cy="-9" rx="14" ry="18" fill="rgba(255, 196, 86, 0.25)" />
                        <path
                          d="M 0 0 C -5.5 -2, -5.2 -11, 0 -18 C 5.2 -11, 5.5 -2, 0 0 Z"
                          fill="#ff9e2c"
                        />
                        <path
                          d="M 0 -1 C -3 -2.5, -2.8 -8.5, 0 -13.5 C 2.8 -8.5, 3 -2.5, 0 -1 Z"
                          fill="#fff6cc"
                        />
                        <ellipse cx="0" cy="-1.5" rx="1.8" ry="2.2" fill="#4f86f7" opacity="0.65" />
                      </g>
                    </g>
                  )}
                </g>
              );
            })}
          </g>

          <g
            style={{
              opacity: isCut ? 1 : 0,
              transform: isCut ? 'translate(-8px, 0px)' : 'translate(-56px, -42px)',
              transition: reducedMotion
                ? 'opacity 0.25s ease'
                : 'all 0.85s cubic-bezier(0.22, 1, 0.36, 1)',
              pointerEvents: isCut ? 'auto' : 'none',
            }}
          >
            <ellipse
              cx="338"
              cy="290"
              rx="62"
              ry="15.5"
              transform="rotate(6 338 290)"
              fill="rgba(34, 20, 10, 0.25)"
            />
            <ellipse cx="328" cy="286" rx="54" ry="13.5" fill="rgba(28, 16, 8, 0.32)" />
            <ellipse cx="328" cy="284" rx="55" ry="14" fill="url(#porcelainPlate)" />
            <ellipse
              cx="328"
              cy="283"
              rx="48"
              ry="11"
              fill="none"
              stroke="url(#goldLeaf)"
              strokeWidth="0.7"
              opacity="0.65"
            />
            <circle cx="294" cy="283" r="1.4" fill="#d9aa73" />
            <circle cx="299" cy="287" r="1.1" fill="#e6be8a" />
            <circle cx="354" cy="286" r="1.3" fill="#d9aa73" />
            <circle cx="310" cy="290" r="0.9" fill="#9e2a3b" />

            <g transform="translate(296, 184)">
              <ellipse cx="30" cy="96" rx="34" ry="9" fill="rgba(54,32,16,0.28)" />
              <path d="M 4 22 L 56 34 L 56 96 L 4 82 Z" fill="#e8c18c" filter="url(#spongeCrumb)" />
              <path d="M 4 42 L 56 54 L 56 59 L 4 47 Z" fill="#a62438" />
              <path d="M 4 47 L 56 59 L 56 63 L 4 51 Z" fill="#fffaf2" />
              <path d="M 4 64 L 56 76 L 56 81 L 4 69 Z" fill="#a62438" />
              <path d="M 4 69 L 56 81 L 56 85 L 4 73 Z" fill="#fffaf2" />
              <path
                d="M 56 34 C 66 32, 72 28, 74 24 L 74 86 C 72 91, 66 94, 56 96 Z"
                fill="url(#cakeSideCylinder)"
              />
              <path d="M 4 22 L 56 34 C 66 32, 72 28, 74 24 L 24 14 Z" fill="#fbf2e6" />
              <ellipse cx="55" cy="25" rx="9" ry="4.5" fill="#f7e6d6" />
              <circle cx="42" cy="22" r="3.6" fill="#b8203a" />
            </g>
          </g>

          <g
            onClick={handleCutCake}
            className={isCut ? 'cursor-default' : 'cursor-pointer'}
            style={{
              transform: isCutting
                ? 'translate(-78px, -118px) rotate(-18deg)'
                : isCut
                ? 'translate(18px, 12px) rotate(6deg)'
                : 'translate(0px, 0px) rotate(0deg)',
              transformOrigin: '335px 275px',
              transition: reducedMotion
                ? 'none'
                : 'transform 0.85s cubic-bezier(0.34, 1.36, 0.64, 1)',
            }}
          >
            <path
              d="M 314 252 L 336 296 L 352 332 L 344 335 L 326 298 L 304 256 Z"
              fill="rgba(34, 21, 12, 0.25)"
            />
            <path
              d="M 310 245 L 334 292 L 316 295 Z"
              fill="url(#silverBlade)"
              stroke="#b8c0c8"
              strokeWidth="0.6"
            />
            <line x1="310" y1="245" x2="334" y2="292" stroke="#ffffff" strokeWidth="1.1" />
            <rect
              x="323"
              y="291"
              width="7"
              height="6"
              rx="1.5"
              transform="rotate(-14 326 294)"
              fill="#cfd5dc"
            />
            <path
              d="M 325 296 L 331 295 L 343 328 C 344 332, 336 334, 334 330 Z"
              fill="url(#walnutHandle)"
            />
            <circle cx="331" cy="306" r="1.2" fill="#e3c578" />
            <circle cx="336" cy="320" r="1.2" fill="#e3c578" />
          </g>
        </svg>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5">
        {anyLit ? (
          <>
            <button
              type="button"
              onClick={handleBlowAllCandles}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#6e2437] to-[#4a1523] hover:from-[#7d2a3f] hover:to-[#561929] border border-[#c99b56]/40 text-[#fff8f0] px-5 py-2.5 text-xs font-medium tracking-wide shadow-[0_10px_22px_rgba(74,21,35,0.26)] transition-all active:scale-95"
            >
              <Flame className="w-3.5 h-3.5 text-[#f6d388]" />
              {litCount < 4
                ? `Blow Remaining (${litCount})`
                : 'Make a Wish & Blow Candles'}
            </button>
            <button
              type="button"
              onClick={toggleMicBlowDetection}
              title="Blow into your microphone to extinguish the candles"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2.5 text-xs font-medium transition-all ${
                micListening
                  ? 'bg-[#6e2437] text-[#fff8f0] border-[#c99b56] animate-pulse'
                  : 'bg-[#fffdf9]/80 hover:bg-[#fffdf9] text-[#4a2c34] border-[#c99b56]/40 shadow-sm'
              }`}
            >
              <Mic className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {micListening ? 'Blow now...' : 'Use Mic'}
              </span>
            </button>
          </>
        ) : !isCut ? (
          <button
            type="button"
            onClick={handleCutCake}
            disabled={isCutting}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#6e2437] to-[#4a1523] hover:from-[#7d2a3f] hover:to-[#561929] border border-[#c99b56]/40 text-[#fff8f0] px-5 py-2.5 text-xs font-medium tracking-wide shadow-[0_10px_22px_rgba(74,21,35,0.26)] transition-all active:scale-95"
          >
            <Utensils className="w-3.5 h-3.5 text-[#f6d388]" />
            {isCutting ? 'Slicing Cake...' : 'Cut a Slice of Cake'}
          </button>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fffaf3]/90 border border-[#c99b56]/50 text-[#4a1523] px-4 py-2 text-xs font-medium shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#a86f2c]" />
            Vanilla-rose &amp; pistachio sponge served for Khushi Ji
          </span>
        )}
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * 2. LUSH BOTANICAL FLOWER BOUQUET COMPONENT (`FlowerBouquet`)
 * ============================================================================
 */
function FlowerBouquet({ reducedMotion }) {
  const [rustling, setRustling] = useState(false);
  const [tagFlipped, setTagFlipped] = useState(false);
  const [driftingPetals, setDriftingPetals] = useState([]);

  const spawnPetals = useCallback(() => {
    if (reducedMotion) return;
    const now = Date.now();
    const batch = Array.from({ length: 6 }, (_, i) => ({
      id: `${now}-${i}`,
      x: 115 + Math.random() * 165,
      y: 95 + Math.random() * 85,
      rot: Math.random() * 360,
      driftX: (Math.random() - 0.5) * 70,
      delay: i * 0.08,
      tone: i % 2 === 0 ? '#f4b8b2' : '#f8dec4',
    }));
    setDriftingPetals((prev) => [...prev.slice(-12), ...batch]);
  }, [reducedMotion]);

  const handleRustle = () => {
    setRustling(true);
    soundEngine.playPaperUnfold();
    spawnPetals();
    setTimeout(() => setRustling(false), 950);
  };

  const renderCuppedBloom = ({
    cx,
    cy,
    r,
    outerGrad,
    innerGrad,
    strokeColor,
    centerType = 'peony',
    scaleY = 0.9,
    rotOffset = 0,
    hasDew = false,
  }) => {
    const outerAngles = [0, 48, 97, 146, 194, 243, 292, 334];
    const midAngles = [24, 84, 145, 206, 267, 326];
    const innerAngles = [12, 84, 156, 228, 300];

    return (
      <g transform={`translate(${cx}, ${cy}) scale(1, ${scaleY}) rotate(${rotOffset})`}>
        <ellipse cx="4" cy={r * 0.24} rx={r * 1.06} ry={r * 0.92} fill="rgba(58, 26, 24, 0.26)" />

        {outerAngles.map((deg, idx) => {
          const w = r * (0.56 + (idx % 2) * 0.07);
          const h = r * (0.98 + ((idx + 1) % 3) * 0.04);
          return (
            <g key={`o-${idx}`} transform={`rotate(${deg})`}>
              <path
                d={`M ${-w * 0.72} ${-r * 0.14} C ${-w * 1.05} ${-h * 0.68}, ${-w * 0.42} ${-h * 1.04}, 0 ${-h} C ${w * 0.42} ${-h * 1.04}, ${w * 1.05} ${-h * 0.68}, ${w * 0.72} ${-r * 0.14} C ${w * 0.35} ${r * 0.1}, ${-w * 0.35} ${r * 0.1}, ${-w * 0.72} ${-r * 0.14} Z`}
                fill={`url(#${outerGrad})`}
                stroke={strokeColor}
                strokeWidth="0.65"
              />
              <path
                d={`M ${-w * 0.45} ${-h * 0.86} Q 0 ${-h * 1.01} ${w * 0.45} ${-h * 0.86}`}
                fill="none"
                stroke="rgba(255, 253, 250, 0.65)"
                strokeWidth="0.75"
                strokeLinecap="round"
              />
              <path
                d={`M 0 ${-r * 0.22} Q ${idx % 2 === 0 ? -2 : 2} ${-h * 0.56} 0 ${-h * 0.88}`}
                fill="none"
                stroke="rgba(255, 248, 245, 0.36)"
                strokeWidth="0.55"
              />
            </g>
          );
        })}

        {midAngles.map((deg, idx) => {
          const w = r * 0.44;
          const h = r * 0.72;
          return (
            <g key={`m-${idx}`} transform={`rotate(${deg})`}>
              <path
                d={`M ${-w * 0.75} ${-r * 0.08} C ${-w * 1.05} ${-h * 0.65}, ${-w * 0.35} ${-h * 1.02}, 0 ${-h * 0.98} C ${w * 0.35} ${-h * 1.02}, ${w * 1.05} ${-h * 0.65}, ${w * 0.75} ${-r * 0.08} Z`}
                fill={`url(#${innerGrad})`}
                stroke={strokeColor}
                strokeWidth="0.6"
              />
            </g>
          );
        })}

        {innerAngles.map((deg, idx) => {
          const w = r * 0.3;
          const h = r * 0.46;
          return (
            <path
              key={`i-${idx}`}
              d={`M ${-w * 0.8} 0 C ${-w} ${-h * 0.72}, ${w} ${-h * 0.72}, ${w * 0.8} 0 C ${w * 0.4} ${r * 0.14}, ${-w * 0.4} ${r * 0.14}, ${-w * 0.8} 0 Z`}
              transform={`rotate(${deg})`}
              fill={`url(#${innerGrad})`}
              stroke={strokeColor}
              strokeWidth="0.55"
            />
          );
        })}

        {centerType === 'peony' ? (
          <g>
            <circle cx="0" cy="0" r={r * 0.21} fill="#b84f4b" />
            {[
              [-2.8, -2.2],
              [2.6, -2.4],
              [-3.4, 1.8],
              [3.1, 2.1],
              [0, -3.5],
              [0.4, 3.2],
              [-1.2, 0.2],
              [1.8, -0.4],
            ].map(([sx, sy], si) => (
              <circle
                key={si}
                cx={sx * (r / 32)}
                cy={sy * (r / 32)}
                r={1.55 * (r / 32)}
                fill="#fae084"
              />
            ))}
          </g>
        ) : centerType === 'ranunculus' ? (
          <g>
            <circle cx="0" cy="0" r={r * 0.22} fill="#6e2418" />
            <circle cx="0" cy="0" r={r * 0.13} fill="#9c3825" />
            <circle cx="-1" cy="-1" r={r * 0.05} fill="#d96b4e" />
          </g>
        ) : (
          <g>
            <circle cx="0" cy="0" r={r * 0.18} fill="#cfa074" />
            <path
              d="M -3.5 0 C -3.5 -3.5, 3.5 -3.5, 3.5 0 C 3.5 2.8, -2.2 2.8, -2.2 0 C -2.2 -1.6, 1.6 -1.6, 1.6 0"
              fill="none"
              stroke="#9e683e"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>
        )}

        {hasDew && (
          <g transform={`translate(${-r * 0.42}, ${-r * 0.46})`}>
            <ellipse cx="0.6" cy="1" rx="2.3" ry="1.8" fill="rgba(96, 38, 38, 0.26)" />
            <ellipse cx="0" cy="0" rx="2.1" ry="1.6" fill="rgba(255, 255, 255, 0.55)" />
            <circle cx="-0.6" cy="-0.5" r="0.85" fill="#ffffff" />
          </g>
        )}
      </g>
    );
  };

  return (
    <div className="relative flex flex-col items-center select-none">
      <div className="mb-3 flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-[#6e474f] font-semibold">
        <span>02 · Fresh Garden Bouquet</span>
      </div>

      <div
        onClick={handleRustle}
        className="relative w-full max-w-[330px] sm:max-w-[404px] aspect-[390/355] flex items-center justify-center mx-auto cursor-pointer group"
        title="Tap to gently rustle the bouquet & scatter petals"
      >
        <div
          className="pointer-events-none absolute -top-6 -left-4 w-64 h-64 rounded-full opacity-65 transition-transform duration-1000 group-hover:scale-105"
          style={{
            background:
              'radial-gradient(circle, rgba(255,248,224,0.82) 0%, rgba(255,228,179,0.24) 55%, transparent 75%)',
            filter: 'blur(12px)',
            animation: reducedMotion ? 'none' : 'sunbeamShift 8s ease-in-out infinite alternate',
          }}
        />

        {driftingPetals.map((p) => (
          <span
            key={p.id}
            onAnimationEnd={() =>
              setDriftingPetals((prev) => prev.filter((item) => item.id !== p.id))
            }
            className="pointer-events-none absolute z-30 rounded-tl-full rounded-br-full shadow-sm"
            style={{
              left: `${p.x}px`,
              top: `${p.y}px`,
              width: '12px',
              height: '9px',
              background: `radial-gradient(circle at 30% 30%, #fff6f4, ${p.tone})`,
              '--drift-x': `${p.driftX}px`,
              '--rot': `${p.rot}deg`,
              animation: `petalDrift 2.6s cubic-bezier(0.25, 0.8, 0.45, 1) ${p.delay}s forwards`,
            }}
          />
        ))}

        <svg
          viewBox="0 0 390 355"
          className="w-full h-full overflow-visible"
          style={{
            transformOrigin: '195px 312px',
            animation: reducedMotion
              ? 'none'
              : rustling
              ? 'bouquetRustle 0.9s ease-in-out'
              : 'bouquetBreeze 7.5s ease-in-out infinite',
          }}
          role="img"
          aria-label="Freshly wrapped bouquet of garden roses, peonies, ranunculus, and eucalyptus"
        >
          <defs>
            <filter id="kraftGrain" x="0%" y="0%" width="100%" height="100%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.88"
                numOctaves="3"
                seed="21"
                result="paper"
              />
              <feColorMatrix
                type="matrix"
                values="0.5 0 0 0 0.25  0 0.45 0 0 0.2  0 0 0.35 0 0.14  0 0 0 0.095 0"
                in="paper"
                result="kraftNoise"
              />
              <feComposite in="kraftNoise" in2="SourceGraphic" operator="over" />
            </filter>

            <filter id="softDof" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="1.35" />
            </filter>

            <radialGradient id="peonyOuter" cx="34%" cy="24%" r="74%">
              <stop offset="0%" stopColor="#fff5f4" />
              <stop offset="45%" stopColor="#f5bab3" />
              <stop offset="82%" stopColor="#d97b74" />
              <stop offset="100%" stopColor="#ad504c" />
            </radialGradient>
            <radialGradient id="peonyInner" cx="38%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#fffbfa" />
              <stop offset="54%" stopColor="#f7c5bd" />
              <stop offset="100%" stopColor="#bf5e5a" />
            </radialGradient>

            <radialGradient id="champagneRose" cx="32%" cy="24%" r="74%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="44%" stopColor="#fae4cc" />
              <stop offset="80%" stopColor="#e2b188" />
              <stop offset="100%" stopColor="#b3784c" />
            </radialGradient>
            <radialGradient id="champagneInner" cx="36%" cy="28%" r="68%">
              <stop offset="0%" stopColor="#fffdf9" />
              <stop offset="52%" stopColor="#f5d5b4" />
              <stop offset="100%" stopColor="#c4895c" />
            </radialGradient>

            <radialGradient id="coralRanunculus" cx="34%" cy="26%" r="72%">
              <stop offset="0%" stopColor="#fff5ec" />
              <stop offset="46%" stopColor="#f7aa88" />
              <stop offset="82%" stopColor="#d66647" />
              <stop offset="100%" stopColor="#96351e" />
            </radialGradient>
            <radialGradient id="coralInner" cx="38%" cy="30%" r="68%">
              <stop offset="0%" stopColor="#fff8f2" />
              <stop offset="52%" stopColor="#f29974" />
              <stop offset="100%" stopColor="#a84026" />
            </radialGradient>

            <linearGradient id="eucalyptusLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#b9d1bd" />
              <stop offset="52%" stopColor="#6f8f76" />
              <stop offset="100%" stopColor="#3f5945" />
            </linearGradient>
            <linearGradient id="oliveLeaf" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c7d6bd" />
              <stop offset="55%" stopColor="#7b8f6e" />
              <stop offset="100%" stopColor="#48593e" />
            </linearGradient>

            <linearGradient id="kraftBack" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e2c5a2" />
              <stop offset="52%" stopColor="#ba966d" />
              <stop offset="100%" stopColor="#8c6844" />
            </linearGradient>
            <linearGradient id="kraftFrontLeft" x1="0%" y1="0%" x2="100%" y2="80%">
              <stop offset="0%" stopColor="#f7e4cc" />
              <stop offset="62%" stopColor="#d6b58e" />
              <stop offset="100%" stopColor="#a88259" />
            </linearGradient>
            <linearGradient id="kraftFrontRight" x1="20%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e6cba9" />
              <stop offset="62%" stopColor="#be9970" />
              <stop offset="100%" stopColor="#8e6a45" />
            </linearGradient>

            <linearGradient id="silkRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fffdf9" />
              <stop offset="38%" stopColor="#edd5b6" />
              <stop offset="76%" stopColor="#c49d70" />
              <stop offset="100%" stopColor="#f4e0c5" />
            </linearGradient>
          </defs>

          <ellipse
            cx="228"
            cy="329"
            rx="128"
            ry="17"
            transform="rotate(7 228 329)"
            fill="rgba(34, 20, 10, 0.24)"
          />
          <ellipse cx="200" cy="323" rx="84" ry="11.5" fill="rgba(26, 15, 8, 0.34)" />
          <ellipse cx="195" cy="321" rx="48" ry="7" fill="rgba(20, 11, 5, 0.42)" />

          <path
            d="M 80 124 L 195 36 L 310 124 L 240 272 L 150 272 Z"
            fill="url(#kraftBack)"
            filter="url(#kraftGrain)"
          />
          <line x1="195" y1="36" x2="195" y2="270" stroke="rgba(92, 62, 34, 0.18)" strokeWidth="1" />
          <line x1="128" y1="88" x2="174" y2="270" stroke="rgba(92, 62, 34, 0.14)" strokeWidth="0.9" />
          <line x1="262" y1="88" x2="216" y2="270" stroke="rgba(92, 62, 34, 0.14)" strokeWidth="0.9" />

          <path
            d="M 94 118 L 146 54 L 195 72 L 244 54 L 296 118 L 236 262 L 154 262 Z"
            fill="rgba(255, 252, 246, 0.54)"
            stroke="rgba(255, 255, 255, 0.82)"
            strokeWidth="1"
          />
          <path
            d="M 146 54 L 178 145 M 244 54 L 212 145"
            stroke="rgba(255, 255, 255, 0.65)"
            strokeWidth="0.9"
          />

          <g filter="url(#softDof)">
            <path d="M 168 214 Q 108 134 74 74" stroke="#58735e" strokeWidth="2.4" fill="none" />
            {[
              { x: 126, y: 150, r: -36, s: 1.05 },
              { x: 102, y: 118, r: -52, s: 0.98 },
              { x: 84, y: 88, r: -40, s: 0.88 },
              { x: 136, y: 124, r: 18, s: 0.94 },
              { x: 112, y: 94, r: 12, s: 0.84 },
            ].map((leaf, i) => (
              <ellipse
                key={`el-${i}`}
                cx={leaf.x}
                cy={leaf.y}
                rx={12.5 * leaf.s}
                ry={9 * leaf.s}
                transform={`rotate(${leaf.r} ${leaf.x} ${leaf.y})`}
                fill="url(#eucalyptusLeaf)"
              />
            ))}

            <path d="M 222 214 Q 282 134 316 78" stroke="#58735e" strokeWidth="2.4" fill="none" />
            {[
              { x: 264, y: 152, r: 36, s: 1.05 },
              { x: 288, y: 120, r: 48, s: 0.98 },
              { x: 306, y: 91, r: 38, s: 0.88 },
              { x: 254, y: 124, r: -16, s: 0.92 },
              { x: 278, y: 94, r: -12, s: 0.84 },
            ].map((leaf, i) => (
              <ellipse
                key={`er-${i}`}
                cx={leaf.x}
                cy={leaf.y}
                rx={12.5 * leaf.s}
                ry={9 * leaf.s}
                transform={`rotate(${leaf.r} ${leaf.x} ${leaf.y})`}
                fill="url(#eucalyptusLeaf)"
              />
            ))}

            {[
              { x: 154, y: 74, r: -58 },
              { x: 164, y: 64, r: -42 },
              { x: 226, y: 64, r: 42 },
              { x: 236, y: 74, r: 58 },
            ].map((ol, i) => (
              <ellipse
                key={`ol-${i}`}
                cx={ol.x}
                cy={ol.y}
                rx="13"
                ry="4.2"
                transform={`rotate(${ol.r} ${ol.x} ${ol.y})`}
                fill="url(#oliveLeaf)"
              />
            ))}
          </g>

          {[
            { cx: 122, cy: 100, pink: false },
            { cx: 132, cy: 91, pink: true },
            { cx: 116, cy: 88, pink: false },
            { cx: 195, cy: 68, pink: true },
            { cx: 206, cy: 63, pink: false },
            { cx: 185, cy: 62, pink: false },
            { cx: 268, cy: 100, pink: false },
            { cx: 278, cy: 91, pink: true },
            { cx: 258, cy: 88, pink: false },
            { cx: 102, cy: 146, pink: true },
            { cx: 288, cy: 146, pink: false },
          ].map((b, i) => (
            <g key={`bb-${i}`}>
              <circle cx={b.cx + 1} cy={b.cy + 1.5} r="3.6" fill="rgba(72, 48, 30, 0.16)" />
              <circle
                cx={b.cx}
                cy={b.cy}
                r="3.8"
                fill={b.pink ? '#f9dce0' : '#fffdf9'}
                opacity="0.96"
              />
              <circle cx={b.cx + 0.8} cy={b.cy + 0.8} r="1.4" fill="#e2c896" />
            </g>
          ))}

          {renderCuppedBloom({
            cx: 162,
            cy: 98,
            r: 23,
            outerGrad: 'champagneRose',
            innerGrad: 'champagneInner',
            strokeColor: 'rgba(168, 116, 72, 0.34)',
            centerType: 'rose',
            rotOffset: -12,
          })}
          {renderCuppedBloom({
            cx: 228,
            cy: 98,
            r: 23,
            outerGrad: 'peonyOuter',
            innerGrad: 'peonyInner',
            strokeColor: 'rgba(168, 82, 78, 0.3)',
            centerType: 'peony',
            rotOffset: 16,
          })}

          {renderCuppedBloom({
            cx: 112,
            cy: 138,
            r: 24,
            outerGrad: 'coralRanunculus',
            innerGrad: 'coralInner',
            strokeColor: 'rgba(154, 58, 34, 0.3)',
            centerType: 'ranunculus',
            rotOffset: -20,
          })}
          {renderCuppedBloom({
            cx: 278,
            cy: 138,
            r: 24,
            outerGrad: 'champagneRose',
            innerGrad: 'champagneInner',
            strokeColor: 'rgba(168, 116, 72, 0.34)',
            centerType: 'rose',
            rotOffset: 22,
          })}

          {renderCuppedBloom({
            cx: 146,
            cy: 144,
            r: 31,
            outerGrad: 'peonyOuter',
            innerGrad: 'peonyInner',
            strokeColor: 'rgba(168, 82, 78, 0.32)',
            centerType: 'peony',
            rotOffset: -8,
            hasDew: true,
          })}
          {renderCuppedBloom({
            cx: 244,
            cy: 144,
            r: 30,
            outerGrad: 'coralRanunculus',
            innerGrad: 'coralInner',
            strokeColor: 'rgba(154, 58, 34, 0.32)',
            centerType: 'ranunculus',
            rotOffset: 14,
            hasDew: true,
          })}
          {renderCuppedBloom({
            cx: 195,
            cy: 116,
            r: 29,
            outerGrad: 'champagneRose',
            innerGrad: 'champagneInner',
            strokeColor: 'rgba(168, 116, 72, 0.35)',
            centerType: 'rose',
            rotOffset: 5,
            hasDew: true,
          })}

          {renderCuppedBloom({
            cx: 148,
            cy: 184,
            r: 22,
            outerGrad: 'champagneRose',
            innerGrad: 'champagneInner',
            strokeColor: 'rgba(168, 116, 72, 0.34)',
            centerType: 'rose',
            scaleY: 0.86,
            rotOffset: -18,
          })}
          {renderCuppedBloom({
            cx: 242,
            cy: 184,
            r: 22,
            outerGrad: 'peonyOuter',
            innerGrad: 'peonyInner',
            strokeColor: 'rgba(168, 82, 78, 0.3)',
            centerType: 'peony',
            scaleY: 0.86,
            rotOffset: 18,
          })}
          {renderCuppedBloom({
            cx: 195,
            cy: 170,
            r: 34,
            outerGrad: 'peonyOuter',
            innerGrad: 'peonyInner',
            strokeColor: 'rgba(168, 82, 78, 0.32)',
            centerType: 'peony',
            scaleY: 0.88,
            rotOffset: 0,
            hasDew: true,
          })}

          <g>
            <ellipse
              cx="124"
              cy="184"
              rx="15"
              ry="9.5"
              transform="rotate(-28 124 184)"
              fill="url(#eucalyptusLeaf)"
            />
            <path d="M 112 190 L 136 178" stroke="#cfe3d0" strokeWidth="0.9" opacity="0.75" />

            <ellipse
              cx="266"
              cy="184"
              rx="15"
              ry="9.5"
              transform="rotate(28 266 184)"
              fill="url(#eucalyptusLeaf)"
            />
            <path d="M 254 178 L 278 190" stroke="#cfe3d0" strokeWidth="0.9" opacity="0.75" />
          </g>

          <g stroke="#5e7858" strokeWidth="4.2" strokeLinecap="round">
            <line x1="180" y1="260" x2="168" y2="318" />
            <line x1="188" y1="260" x2="182" y2="322" stroke="#4c6347" />
            <line x1="195" y1="260" x2="196" y2="324" />
            <line x1="202" y1="260" x2="210" y2="321" stroke="#6c8765" />
            <line x1="210" y1="260" x2="222" y2="316" stroke="#485e43" />
          </g>

          <path
            d="M 102 152 Q 195 186 288 152 L 242 266 L 148 266 Z"
            fill="rgba(255, 252, 246, 0.42)"
            stroke="rgba(255, 255, 255, 0.72)"
            strokeWidth="0.8"
          />

          <path
            d="M 294 160 L 238 272 L 158 272 L 200 198 Z"
            fill="url(#kraftFrontRight)"
            filter="url(#kraftGrain)"
          />
          <path d="M 98 158 L 232 272 L 152 272 Z" fill="rgba(68, 44, 22, 0.25)" />
          <path
            d="M 94 154 L 228 272 L 150 272 Z"
            fill="url(#kraftFrontLeft)"
            filter="url(#kraftGrain)"
          />
          <line
            x1="94"
            y1="154"
            x2="228"
            y2="272"
            stroke="rgba(255, 250, 240, 0.85)"
            strokeWidth="1.4"
          />

          <g transform="translate(195, 258)">
            <path d="M -46 -3 Q 0 6 46 -3 L 43 9 Q 0 18 -43 9 Z" fill="url(#silkRibbon)" />
            <path
              d="M -6 6 C -18 28, -34 46, -46 62 L -35 65 C -24 49, -11 30, -1 8 Z"
              fill="url(#silkRibbon)"
            />
            <path
              d="M 6 6 C 19 28, 36 45, 48 60 L 37 64 C 25 48, 12 29, 1 8 Z"
              fill="url(#silkRibbon)"
            />
            <path
              d="M -3 2 C -26 -18, -46 -4, -34 11 C -25 20, -10 10, -3 4 Z"
              fill="url(#silkRibbon)"
              stroke="rgba(168,128,84,0.3)"
              strokeWidth="0.7"
            />
            <path
              d="M 3 2 C 26 -18, 46 -4, 34 11 C 25 20, 10 10, 3 4 Z"
              fill="url(#silkRibbon)"
              stroke="rgba(168,128,84,0.3)"
              strokeWidth="0.7"
            />
            <rect
              x="-7"
              y="-4"
              width="14"
              height="13"
              rx="4.5"
              fill="url(#silkRibbon)"
              stroke="rgba(168,128,84,0.35)"
              strokeWidth="0.7"
            />

            <g
              onClick={(e) => {
                e.stopPropagation();
                setTagFlipped(!tagFlipped);
                soundEngine.playPaperUnfold();
              }}
              transform="translate(26, 12) rotate(11)"
              className="cursor-pointer transition-transform duration-300 hover:rotate-6"
            >
              <path d="M -18 -8 Q -6 -4 0 2" stroke="#8c6d4f" strokeWidth="1" fill="none" />
              <rect x="2" y="3" width="68" height="31" rx="3" fill="rgba(42,26,14,0.24)" />
              <rect
                x="0"
                y="0"
                width="68"
                height="31"
                rx="3"
                fill="#fcf8f0"
                stroke="#dfd3be"
                strokeWidth="0.9"
              />
              <circle cx="6" cy="6" r="2.1" fill="#d4b996" />
              <text
                x="36"
                y="14"
                textAnchor="middle"
                fill="#5c4028"
                fontSize="8.8"
                fontFamily="'Cormorant Garamond', Georgia, serif"
                fontStyle="italic"
              >
                {tagFlipped ? 'Always blooming,' : 'For Khushi Ji'}
              </text>
              <text
                x="36"
                y="24.5"
                textAnchor="middle"
                fill="#8c6b4d"
                fontSize="6.8"
                fontFamily="'Cormorant Garamond', Georgia, serif"
              >
                {tagFlipped ? 'with warmth & joy' : 'Tap tag · Freshly picked'}
              </text>
            </g>
          </g>
        </svg>
      </div>

      <div className="mt-2 flex items-center justify-center">
        <button
          type="button"
          onClick={handleRustle}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#fffdf9]/80 hover:bg-[#fffdf9] border border-[#c99b56]/40 text-[#4a2c34] px-4 py-2 text-xs font-medium shadow-sm transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#9e334c]" />
          Peonies, Garden Roses &amp; Eucalyptus
        </button>
      </div>
    </div>
  );
}

/**
 * ============================================================================
 * 3. HINGED BOOK-STYLE KEEPSAKE BIRTHDAY CARD (`HandwrittenLetter`)
 * ============================================================================
 */
function HandwrittenLetter({ reducedMotion, onCelebrate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleToggleCard = () => {
    const next = !isOpen;
    setIsOpen(next);
    soundEngine.playPaperUnfold();
    if (next && onCelebrate) {
      onCelebrate('letter');
    }
  };

  return (
    <div className="relative flex flex-col items-center select-none">
      <div className="mb-3 flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-[#6e474f] font-semibold">
        <span>03 · Keepsake Card</span>
        {isOpen && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen(false);
              setExpanded(false);
              soundEngine.playPaperUnfold();
            }}
            className="ml-1.5 inline-flex items-center gap-1 rounded-full bg-[#4a1c28]/10 hover:bg-[#4a1c28]/15 border border-[#4a1c28]/15 px-3 py-0.5 text-[10px] tracking-wider text-[#4a1c28] transition-colors"
          >
            <RotateCcw className="w-2.5 h-2.5" />
            Close
          </button>
        )}
      </div>

      <div
        className="relative w-full max-w-[360px] sm:max-w-[540px] min-h-[360px] sm:min-h-[410px] py-4 flex items-center justify-center overflow-visible mx-auto"
        style={{ perspective: '1400px' }}
      >
        <div
          className="pointer-events-none absolute bottom-1 h-9 rounded-full transition-all duration-700"
          style={{
            width: isOpen ? 'min(88vw, 360px)' : 'min(70vw, 268px)',
            transform: isOpen ? 'translateX(4px)' : 'translateX(8px) rotate(-2deg)',
            background:
              'radial-gradient(ellipse at center, rgba(34,20,10,0.34) 0%, rgba(34,20,10,0.14) 48%, rgba(34,20,10,0) 76%)',
          }}
        />

        <div
          onClick={handleToggleCard}
          role="button"
          tabIndex={0}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close birthday card' : 'Open birthday card'}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleToggleCard();
            }
          }}
          className={`relative w-[228px] sm:w-[286px] cursor-pointer group transition-transform duration-700 ease-out ${
            isOpen
              ? 'translate-x-[34px] sm:translate-x-[78px] rotate-0'
              : 'translate-x-0 -rotate-2'
          }`}
          style={{
            transformStyle: 'preserve-3d',
            transition: reducedMotion
              ? 'none'
              : 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 rounded-r-2xl rounded-l-sm border border-amber-950/20 bg-[#e8dcc8]"
            style={{
              transform: 'translate3d(4px, 4px, -2px)',
              boxShadow: '0 16px 32px rgba(43,29,32,0.22)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-0 rounded-r-2xl rounded-l-sm border border-amber-900/15 bg-[#f3e9d8]"
            style={{
              transform: 'translate3d(2px, 2px, -1px)',
            }}
          />

          <div
            className="relative w-full h-auto rounded-r-2xl rounded-l-sm border border-[#c99b56]/45 px-4 py-5 sm:px-7 sm:py-7 flex flex-col justify-between gap-3.5 sm:gap-4 shadow-[0_18px_36px_rgba(74,21,35,0.16)]"
            style={{
              background:
                'linear-gradient(165deg, #fffefb 0%, #fcf4ec 65%, #f6e7dc 100%)',
            }}
          >
            <div
              className="pointer-events-none absolute inset-0 rounded-r-2xl rounded-l-sm opacity-[0.04]"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, #5c4028 0px, #5c4028 1px, transparent 1px, transparent 4px), repeating-linear-gradient(90deg, #5c4028 0px, #5c4028 1px, transparent 1px, transparent 4px)',
              }}
            />

            <div
              className="pointer-events-none absolute top-0 bottom-0 left-0 w-4 rounded-l-sm"
              style={{
                background:
                  'linear-gradient(90deg, rgba(68,42,20,0.16) 0%, rgba(68,42,20,0) 100%)',
              }}
            />

            <div className="pointer-events-none absolute inset-2 sm:inset-2.5 rounded-r-xl rounded-l-sm border border-[#c99b56]/35" />

            <div className="relative flex items-center justify-between gap-2 text-[8px] sm:text-[9.5px] tracking-[0.14em] sm:tracking-[0.16em] uppercase text-[#8c5a32] font-semibold">
              <span className="leading-tight">A Personal KeepSake Note</span>
              <Heart className="w-3.5 h-3.5 text-[#9e334c] fill-[#9e334c]/25 shrink-0" />
            </div>

            <div className="relative text-left text-[#3a2228] space-y-2.5 sm:space-y-3.5">
              <p
                className="text-[25px] sm:text-[32px] leading-tight text-[#5e192b]"
                style={{ fontFamily: "'Allura', cursive" }}
              >
                Dearest Khushi Ji,
              </p>
              <p className="text-[12px] sm:text-[13.5px] leading-[1.64] sm:leading-[1.68] text-[#452a31] font-normal">
                On days like today, I love pausing to celebrate the warmth and light you bring into every room. You make ordinary hours feel effortless, and make everyone near you feel truly cared for.
              </p>
              <p className="text-[12px] sm:text-[13.5px] leading-[1.64] sm:leading-[1.68] text-[#452a31] font-normal">
                May your 20th year be gentle, bright, and full of every quiet wish you carry.
              </p>
            </div>

            <div className="relative flex items-end justify-between gap-2 pt-1.5 sm:pt-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setExpanded(true);
                }}
                className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#8c5a32] hover:text-[#5e192b] underline underline-offset-4 shrink-0 font-medium"
              >
                Full Page
              </button>
              <span
                className="text-[18px] sm:text-[23px] text-[#5e192b] text-right leading-tight"
                style={{ fontFamily: "'Allura', cursive" }}
              >
                With all my warmth
              </span>
            </div>
          </div>

          <div
            className="absolute inset-0 rounded-r-2xl rounded-l-sm"
            style={{
              transformOrigin: 'left center',
              transformStyle: 'preserve-3d',
              transform: isOpen ? 'rotateY(-168deg)' : 'rotateY(0deg)',
              transition: reducedMotion
                ? 'none'
                : 'transform 0.95s cubic-bezier(0.25, 0.85, 0.3, 1)',
            }}
          >
            <div
              className="absolute inset-0 rounded-r-2xl rounded-l-sm border border-[#c99b56]/55 p-4 sm:p-5 flex flex-col items-center justify-between shadow-[0_18px_36px_rgba(74,21,35,0.22)] overflow-hidden transition-shadow duration-500 group-hover:shadow-[0_22px_42px_rgba(74,21,35,0.28)]"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                background:
                  'radial-gradient(circle at 28% 18%, #fce9ec 0%, #f1cfd5 58%, #dfaab4 100%)',
              }}
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(0deg, #4a1c24 0px, #4a1c24 1px, transparent 1px, transparent 3px), repeating-linear-gradient(90deg, #4a1c24 0px, #4a1c24 1px, transparent 1px, transparent 3px)',
                }}
              />

              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 45%)',
                }}
              />

              <div className="pointer-events-none absolute inset-2.5 rounded-r-xl rounded-l-sm border border-[#b8863b]/60" />
              <div className="pointer-events-none absolute inset-3.5 rounded-r-lg rounded-l-sm border border-[#b8863b]/30" />

              <div
                className="pointer-events-none absolute top-0 bottom-0 left-0 w-3.5"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(88,34,47,0.22) 0%, rgba(255,255,255,0.25) 65%, rgba(88,34,47,0.12) 100%)',
                }}
              />

              <span className="relative mt-1.5 text-[9px] sm:text-[10px] tracking-[0.26em] uppercase text-rose-950/75 font-medium">
                Keepsake Edition
              </span>

              <div className="relative flex flex-col items-center">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-rose-800 via-rose-900 to-rose-950 border-2 border-amber-300/85 shadow-[0_8px_18px_rgba(76,17,30,0.3),inset_0_1px_2px_rgba(255,244,214,0.4)] flex items-center justify-center">
                  <span
                    className="text-2xl sm:text-3xl italic font-semibold text-amber-200"
                    style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                  >
                    K
                  </span>
                </div>
                <p
                  className="mt-3.5 text-xl sm:text-[25px] italic text-rose-950 leading-tight text-center"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  For Khushi Ji
                </p>
                <p className="mt-1 text-[10px] sm:text-[11px] tracking-[0.16em] uppercase text-rose-950/70">
                  Happy 20th Birthday
                </p>
              </div>

              <span
                className="relative mb-1 text-[11px] italic text-rose-950/75"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                Tap cover to open
              </span>
            </div>

            <div
              className="absolute inset-0 rounded-l-2xl rounded-r-sm border border-amber-900/20 p-4 sm:p-5 flex flex-col items-center justify-between text-center overflow-hidden"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
                background:
                  'linear-gradient(155deg, #fdf7ef 0%, #f4e6d4 100%)',
              }}
            >
              <div
                className="pointer-events-none absolute top-0 bottom-0 right-0 w-4"
                style={{
                  background:
                    'linear-gradient(270deg, rgba(68,42,20,0.16) 0%, rgba(68,42,20,0) 100%)',
                }}
              />
              <div className="pointer-events-none absolute inset-2 rounded-l-xl rounded-r-sm border border-amber-900/15" />

              <svg
                viewBox="0 0 100 100"
                className="w-16 h-16 sm:w-20 sm:h-20 mt-2 opacity-85"
                aria-hidden="true"
              >
                <path
                  d="M 50 86 Q 48 64 50 44"
                  stroke="#5d7854"
                  strokeWidth="1.6"
                  fill="none"
                  strokeLinecap="round"
                />
                <ellipse
                  cx="41"
                  cy="66"
                  rx="8"
                  ry="4"
                  transform="rotate(-28 41 66)"
                  fill="#78946e"
                />
                <ellipse
                  cx="59"
                  cy="60"
                  rx="8"
                  ry="4"
                  transform="rotate(28 59 60)"
                  fill="#67825e"
                />
                <circle cx="50" cy="36" r="14" fill="#e89a9e" />
                <circle cx="46" cy="34" r="10" fill="#f3b6b9" />
                <circle cx="53" cy="38" r="9" fill="#d97b82" />
                <circle cx="50" cy="35" r="5" fill="#b84f5a" />
              </svg>

              <p
                className="relative my-auto text-base sm:text-[19px] italic text-rose-950 leading-snug px-1"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                “Twenty years of grace, kindness, and quiet magic.”
              </p>

              <span className="relative text-[9px] tracking-[0.22em] uppercase text-amber-900/65">
                ✦ With Warmth ✦
              </span>
            </div>
          </div>
        </div>
      </div>

      {expanded && (
        <div
          onClick={() => setExpanded(false)}
          className="fixed inset-0 z-50 bg-[#2b1219]/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl border border-[#c99b56]/55 p-7 sm:p-10 shadow-2xl text-left"
            style={{
              background:
                'linear-gradient(165deg, #fffefb 0%, #fcf2e8 65%, #f5e3d4 100%)',
            }}
          >
            <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#c99b56]/30" />
            <button
              type="button"
              onClick={() => setExpanded(false)}
              aria-label="Close full-page note"
              className="absolute top-4 right-4 rounded-full bg-[#4a1c28]/10 hover:bg-[#4a1c28]/15 p-2 text-[#4a1c28] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="text-[11px] tracking-[0.24em] uppercase text-[#8c5a32] mb-4 font-semibold">
              A Personal Keepsake Note
            </p>

            <div className="space-y-4 text-[#3a2228]">
              <p
                className="text-4xl sm:text-[42px] leading-tight text-[#5e192b]"
                style={{ fontFamily: "'Allura', cursive" }}
              >
                Dearest Khushi Ji,
              </p>
              <p className="text-[15px] sm:text-base leading-[1.78] text-[#452a31]">
                On days like today, I love pausing to be grateful that you exist. You make ordinary hours feel lighter, and you make the people near you feel truly seen and valued.
              </p>
              <p className="text-[15px] sm:text-base leading-[1.78] text-[#452a31]">
                As you step into your twentieth year, I hope life is gentle with you, brave with you, and overflowing with all the quiet dreams you hold closest to your heart.
              </p>
              <p
                className="text-2xl sm:text-[26px] text-[#5e192b] pt-1"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: 'italic' }}
              >
                Happy Birthday, Khushi Ji.
              </p>
              <p
                className="pt-1 text-right text-3xl sm:text-[34px] text-[#5e192b]"
                style={{ fontFamily: "'Allura', cursive" }}
              >
                With all my love &amp; warmest wishes
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * ============================================================================
 * 4. WISHES FOR YOUR 20TH YEAR COMPONENT (`WishesFor20thYear`)
 * ============================================================================
 */
function WishesFor20thYear({ onCelebrate }) {
  const [keptIds, setKeptIds] = useState({});
  const [wishText, setWishText] = useState('');
  const [sealedWish, setSealedWish] = useState('');

  const wishes = [
    {
      num: 'I.',
      title: 'Unrushed & Sunlit Mornings',
      body: 'May your twentieth year begin gently, with mornings that feel peaceful, unhurried, and full of quiet clarity.',
    },
    {
      num: 'II.',
      title: 'Courage to Bloom Boldly',
      body: 'May you step into every new room trusting your voice, your instincts, and the rare warmth you carry naturally.',
    },
    {
      num: 'III.',
      title: 'Laughter That Lingers',
      body: 'May you always be surrounded by people who celebrate your heart, honor your kindness, and make you laugh effortlessly.',
    },
    {
      num: 'IV.',
      title: 'Dreams Worth Chasing',
      body: 'May the wishes you hold most quietly find their way to you in full bloom throughout your twentieth year and beyond.',
    },
    {
      num: 'V.',
      title: 'Unshakeable Self-Belief',
      body: 'May you never doubt how capable, resilient, and deserving you are of every good thing coming your way.',
    },
    {
      num: 'VI.',
      title: 'Serendipity Around Every Corner',
      body: 'May unexpected moments of joy, chance encounters, and small miracles brighten your most ordinary days.',
    },
    {
      num: 'VII.',
      title: 'Peace That Stays With You',
      body: 'May your mind always find a calm harbor, even when life moves quickly or asks you to grow in new ways.',
    },
    {
      num: 'VIII.',
      title: 'Friendships That Feel Like Home',
      body: 'May you keep and discover kindred spirits who listen deeply, show up wholeheartedly, and cherish your presence.',
    },
    {
      num: 'IX.',
      title: 'Wonder in the Little Things',
      body: 'May you never lose your gift for noticing golden sunsets, good music, warm tea, and the quiet magic in everyday hours.',
    },
    {
      num: 'X.',
      title: 'Grace Through Every Season',
      body: 'May you meet every challenge with poise and emerge from every chapter stronger, wiser, and softer at heart.',
    },
    {
      num: 'XI.',
      title: 'Adventures That Awaken Your Soul',
      body: 'May this year take you to new places, new horizons, and stories you will smile about decades from now.',
    },
    {
      num: 'XII.',
      title: 'Kindness Returned Tenfold',
      body: 'May all the thoughtfulness and care you pour into others flow back into your own life in overflowing measure.',
    },
    {
      num: 'XIII.',
      title: 'Creative Sparks & Inspiration',
      body: 'May your curiosity stay bright and your passions always find room to breathe, create, and flourish.',
    },
    {
      num: 'XIV.',
      title: 'Radiant Health & Vitality',
      body: 'May your body and spirit feel energized, rested, and deeply cared for through all four seasons of twenty.',
    },
    {
      num: 'XV.',
      title: 'Freedom to Be Unapologetically You',
      body: 'May you always feel completely at ease in your own skin, never shrinking to fit anyone else’s expectations.',
    },
    {
      num: 'XVI.',
      title: 'Moments Worth Framing',
      body: 'May your camera roll and your memory both overflow with celebrations, late-night talks, and shared smiles.',
    },
    {
      num: 'XVII.',
      title: 'Patience With Your Own Becoming',
      body: 'May you celebrate how far you have already come while giving yourself gentle permission to grow at your own pace.',
    },
    {
      num: 'XVIII.',
      title: 'Warmth on Rainy Days',
      body: 'May comfort, comfort-food, and reassuring words always find you whenever the weather outside feels heavy.',
    },
    {
      num: 'XIX.',
      title: 'A Heart That Loves Deeply',
      body: 'May your capacity to care remain your greatest superpower, met always with loyalty, respect, and tenderness.',
    },
    {
      num: 'XX.',
      title: 'A Decade of Golden Beginnings',
      body: 'May turning twenty be the luminous opening page of the happiest, most fulfilling decade of your life so far.',
    },
  ];

  const keptCount = Object.values(keptIds).filter(Boolean).length;

  const toggleKeepWish = (idx) => {
    setKeptIds((prev) => {
      const nextVal = !prev[idx];
      if (nextVal) {
        soundEngine.playPaperUnfold();
      }
      return { ...prev, [idx]: nextVal };
    });
  };

  const handleSealWish = (e) => {
    e.preventDefault();
    const trimmed = wishText.trim();
    if (!trimmed) return;
    setSealedWish(trimmed);
    soundEngine.playWaxCrack();
    setTimeout(() => {
      soundEngine.playMusicBoxPhrase();
      if (onCelebrate) onCelebrate('wish');
    }, 180);
  };

  return (
    <section
      aria-labelledby="wishesHeading"
      className="w-full max-w-5xl mx-auto mt-16 sm:mt-24 pt-4 sm:pt-6 relative"
    >
      <div className="relative text-center max-w-xl mx-auto mb-10 sm:mb-12">
        <div className="mb-2.5 flex items-center justify-center gap-2 text-[11px] tracking-[0.22em] uppercase text-[#6e474f] font-semibold">
          <span>04 · Blessings Ahead</span>
        </div>
        <h2
          id="wishesHeading"
          className="text-3xl sm:text-5xl font-normal text-[#2e151c] tracking-tight"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          Wishes for Your <span className="italic text-[#7a2439]">20th Year</span>
        </h2>
        <p
          className="mt-3 text-base sm:text-lg text-[#5e3b43] italic"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          Twenty small promises for the decade unfolding before you — tap each keepsake card to keep it close.
        </p>
        {keptCount > 0 && (
          <div className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b from-[#6e2437] to-[#4a1523] border border-[#c99b56]/45 text-[#fff8f0] px-4 py-1 text-[11px] tracking-[0.16em] uppercase font-medium shadow-sm">
            <Sparkles className="w-3 h-3 text-[#f6d388]" />
            <span>
              {keptCount} of 20 Wishes Kept Close
            </span>
          </div>
        )}
      </div>

      <div className="relative flex flex-col gap-5 sm:gap-6 max-w-2xl mx-auto">
        {wishes.map((w, idx) => {
          const isKept = Boolean(keptIds[idx]);
          return (
            <article
              key={w.num}
              role="button"
              tabIndex={0}
              aria-pressed={isKept}
              onClick={() => toggleKeepWish(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleKeepWish(idx);
                }
              }}
              className={`group relative text-left rounded-2xl p-6 sm:p-7 border backdrop-blur-md transition-all duration-300 cursor-pointer select-none ${
                isKept
                  ? 'bg-[#fff8f5]/95 border-[#9e334c]/45 shadow-[0_18px_38px_rgba(74,21,35,0.12)] -translate-y-0.5'
                  : 'bg-[#fffdf9]/75 hover:bg-[#fffdf9]/95 border-[#c99b56]/35 shadow-[0_10px_26px_rgba(74,21,35,0.06)] hover:-translate-y-0.5 hover:border-[#c99b56]/65'
              }`}
            >
              {isKept && (
                <div className="pointer-events-none absolute inset-2 rounded-xl border border-[#c99b56]/35" />
              )}

              <div className="flex items-center justify-between mb-2">
                <span
                  className="text-base italic font-semibold text-[#7a2439]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {w.num}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-[10px] tracking-[0.14em] uppercase font-medium transition-colors ${
                    isKept
                      ? 'bg-[#5e192b] text-[#fff8f0]'
                      : 'bg-[#5e192b]/8 text-[#6e474f] group-hover:bg-[#5e192b]/14 group-hover:text-[#4a1523]'
                  }`}
                >
                  {isKept ? 'Kept Close ✦' : 'Tap to Keep'}
                </span>
              </div>

              <h3
                className="text-2xl sm:text-[26px] font-normal text-[#2e151c] mb-2 leading-snug"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                {w.title}
              </h3>

              <p className="text-sm text-[#54353d] leading-relaxed">
                {w.body}
              </p>
            </article>
          );
        })}
      </div>

      <div
        className="relative mt-8 sm:mt-10 rounded-3xl border border-[#c99b56]/45 px-6 py-7 sm:px-10 sm:py-8 text-center shadow-[0_16px_34px_rgba(74,21,35,0.08)] backdrop-blur-md"
        style={{
          background:
            'linear-gradient(165deg, rgba(255,254,251,0.92) 0%, rgba(250,238,232,0.9) 100%)',
        }}
      >
        <div className="pointer-events-none absolute inset-2.5 rounded-2xl border border-[#c99b56]/25" />

        {!sealedWish ? (
          <form onSubmit={handleSealWish} className="relative max-w-lg mx-auto">
            <label
              htmlFor="khushiPersonalWish"
              className="block text-xl sm:text-2xl italic text-[#2e151c] mb-4"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Seal a secret wish of your own for 20:
            </label>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <input
                id="khushiPersonalWish"
                type="text"
                maxLength={120}
                value={wishText}
                onChange={(e) => setWishText(e.target.value)}
                placeholder="Write a wish for your 20th year..."
                className="flex-1 rounded-full border border-[#c99b56]/45 bg-[#fffdf9] px-4 py-2.5 text-sm text-[#2e151c] placeholder:text-[#9c7b82] focus:outline-none focus:border-[#7a2439] focus:ring-2 focus:ring-[#7a2439]/15"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-[#6e2437] to-[#4a1523] hover:from-[#7d2a3f] hover:to-[#561929] border border-[#c99b56]/40 text-[#fff8f0] px-5 py-2.5 text-xs font-medium tracking-wide shadow-[0_8px_18px_rgba(74,21,35,0.22)] transition-all active:scale-95"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#f6d388]" />
                Seal Wish
              </button>
            </div>
          </form>
        ) : (
          <div className="relative flex flex-col sm:flex-row items-center justify-center gap-3.5 py-1">
            <p className="text-[#2e151c] leading-snug">
              <span
                className="text-3xl sm:text-[34px] text-[#5e192b]"
                style={{ fontFamily: "'Allura', cursive" }}
              >
                “{sealedWish}”
              </span>
              <span
                className="block sm:inline sm:ml-2 text-lg sm:text-xl italic text-[#452a31]"
                style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              >
                — sealed with warmth for your 20th year.
              </span>
            </p>
            <button
              type="button"
              onClick={() => {
                setSealedWish('');
                setWishText('');
              }}
              className="text-[11px] uppercase tracking-wider text-[#6e474f] hover:text-[#2e151c] underline underline-offset-4 font-medium"
            >
              Edit
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * ============================================================================
 * 5. CHAPTER V · GENTLE SERENADE COMPONENT (`GentleSerenade`)
 * ============================================================================
 */
function GentleSerenade({ reducedMotion, onSoundEnable }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioError, setAudioError] = useState('');
  const [sourceIndex, setSourceIndex] = useState(0);
  const [customAudioUrl, setCustomAudioUrl] = useState('');
  const audioRef = useRef(null);
  const fileInputRef = useRef(null);

  const candidateSources = React.useMemo(() => {
    const paths = [
      './For%20Khushi%20Ji%20(Male%20Vocal%20Cover).wav',
      '/For%20Khushi%20Ji%20(Male%20Vocal%20Cover).wav',
      'For%20Khushi%20Ji%20(Male%20Vocal%20Cover).wav',
    ];
    try {
      const resolvedUrl = new URL('./For Khushi Ji (Male Vocal Cover).wav', import.meta.url).href;
      if (resolvedUrl && !paths.includes(resolvedUrl)) {
        paths.unshift(resolvedUrl);
      }
    } catch {
      // Ignore environments where import.meta.url is unavailable
    }
    return paths;
  }, []);

  const SONG_SRC = customAudioUrl || candidateSources[sourceIndex] || candidateSources[0];

  const verses = [
    {
      at: 0,
      text: 'Morning light spills across the garden gate, dew on the petals where the roses wait.',
    },
    {
      at: 24,
      text: 'Happy twenty, Khushi Ji — watch how the golden hours lean into your name.',
    },
    {
      at: 52,
      text: 'Twenty candles burning bright, soft as a promise in the amber flame.',
    },
    {
      at: 86,
      text: 'Save a wish before the wax runs low — every kind word coming back around you now.',
    },
    {
      at: 122,
      text: 'Sunlit garden, twenty years in bloom — happy birthday, Khushi Ji, happy twenty.',
    },
  ];

  const stopSerenade = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setCurrentTime(0);
  }, []);

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el) return;

    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
      return;
    }

    setAudioError('');
    if (onSoundEnable) onSoundEnable();

    try {
      if (el.readyState === 0) {
        el.load();
      }
      const playPromise = el.play();
      if (playPromise && typeof playPromise.then === 'function') {
        await playPromise;
      }
      setIsPlaying(true);
    } catch {
      if (!customAudioUrl && sourceIndex < candidateSources.length - 1) {
        const nextIdx = sourceIndex + 1;
        setSourceIndex(nextIdx);
        setTimeout(() => {
          if (!audioRef.current) return;
          audioRef.current.load();
          audioRef.current
            .play()
            .then(() => {
              setIsPlaying(true);
              setAudioError('');
            })
            .catch(() => {
              setIsPlaying(false);
              setAudioError(
                'Could not find "For Khushi Ji (Male Vocal Cover).wav" in this preview environment. Place it in your public/root folder or choose the file below.'
              );
            });
        }, 60);
        return;
      }

      setIsPlaying(false);
      setAudioError(
        'Could not find "For Khushi Ji (Male Vocal Cover).wav" in this preview environment. Place it in your public/root folder or choose the file below.'
      );
    }
  };

  const handleLocalFileChange = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    if (customAudioUrl) {
      URL.revokeObjectURL(customAudioUrl);
    }
    const objectUrl = URL.createObjectURL(file);
    setCustomAudioUrl(objectUrl);
    setAudioError('');
    setCurrentTime(0);
    setDuration(0);

    setTimeout(() => {
      if (!audioRef.current) return;
      audioRef.current.load();
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }, 50);
  };

  const handleRestart = async () => {
    const el = audioRef.current;
    if (!el) return;
    setAudioError('');
    try {
      el.currentTime = 0;
      setCurrentTime(0);
      const playPromise = el.play();
      if (playPromise && typeof playPromise.then === 'function') {
        await playPromise;
      }
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setAudioError('Unable to restart playback right now.');
    }
  };

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    const onTimeUpdate = () => setCurrentTime(el.currentTime || 0);
    const onLoadedMetadata = () => {
      setDuration(Number.isFinite(el.duration) ? el.duration : 0);
      setAudioError('');
    };
    const onEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };
    const onPause = () => setIsPlaying(false);
    const onPlay = () => {
      setIsPlaying(true);
      setAudioError('');
    };
    const onAudioError = () => {
      if (!customAudioUrl && sourceIndex < candidateSources.length - 1) {
        setSourceIndex((prev) => prev + 1);
        return;
      }
      setIsPlaying(false);
      setAudioError(
        'Could not load "For Khushi Ji (Male Vocal Cover).wav". Place it in your public/root folder or choose the file below.'
      );
    };

    el.addEventListener('timeupdate', onTimeUpdate);
    el.addEventListener('loadedmetadata', onLoadedMetadata);
    el.addEventListener('ended', onEnded);
    el.addEventListener('pause', onPause);
    el.addEventListener('play', onPlay);
    el.addEventListener('error', onAudioError);

    return () => {
      el.removeEventListener('timeupdate', onTimeUpdate);
      el.removeEventListener('loadedmetadata', onLoadedMetadata);
      el.removeEventListener('ended', onEnded);
      el.removeEventListener('pause', onPause);
      el.removeEventListener('play', onPlay);
      el.removeEventListener('error', onAudioError);
    };
  }, [customAudioUrl, sourceIndex, candidateSources.length]);

  useEffect(() => {
    return () => {
      if (customAudioUrl) {
        URL.revokeObjectURL(customAudioUrl);
      }
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [customAudioUrl]);

  const handleSeek = (e) => {
    const el = audioRef.current;
    if (!el || !duration) return;
    const nextTime = Number(e.target.value);
    if (!Number.isFinite(nextTime)) return;
    el.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const formatTime = (sec) => {
    if (!Number.isFinite(sec) || sec <= 0) return '0:00';
    const mins = Math.floor(sec / 60);
    const secs = Math.floor(sec % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const activeVerse = verses.reduce((acc, v) => (currentTime >= v.at ? v : acc), verses[0]);

  return (
    <section
      aria-labelledby="serenadeHeading"
      className="w-full max-w-5xl mx-auto mt-16 sm:mt-24 pt-4 sm:pt-6 relative"
    >
      <audio ref={audioRef} src={SONG_SRC} preload="metadata" />

      <div className="relative text-center max-w-xl mx-auto mb-10 sm:mb-12">
        <div className="mb-2.5 flex items-center justify-center gap-2 text-[11px] tracking-[0.22em] uppercase text-[#6e474f] font-semibold">
          <span>Chapter V &bull; Gentle Serenade</span>
        </div>
        <h2
          id="serenadeHeading"
          className="text-3xl sm:text-5xl font-normal text-[#2e151c] tracking-tight"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          A Song for <span className="italic text-[#7a2439]">Khushi Ji</span>
        </h2>
        <p
          className="mt-3 text-base sm:text-lg text-[#5e3b43] italic"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          An unhurried birthday serenade dedicated to twenty years of grace and warmth.
        </p>
      </div>

      <div
        className="relative rounded-3xl border border-[#c99b56]/45 p-6 sm:p-9 shadow-[0_18px_40px_rgba(74,21,35,0.10)] backdrop-blur-md max-w-3xl mx-auto"
        style={{
          background:
            'linear-gradient(165deg, rgba(255,254,251,0.92) 0%, rgba(250,238,232,0.9) 100%)',
        }}
      >
        <div className="pointer-events-none absolute inset-2.5 rounded-2xl border border-[#c99b56]/25" />

        <div className="relative flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
          {/* Redesigned Keepsake Medallion Disc */}
          <div className="relative w-52 sm:w-56 aspect-square rounded-[28px] border border-[#c99b56]/65 bg-gradient-to-br from-[#fffefb] via-[#fbf0ec] to-[#f1d8d4] p-4 flex flex-col items-center justify-between text-[#4a1523] shadow-[0_18px_36px_rgba(74,21,35,0.14),inset_0_1px_0_rgba(255,255,255,0.95)] shrink-0 overflow-hidden">
            <div className="pointer-events-none absolute inset-2 rounded-[22px] border border-[#c99b56]/35" />
            <div
              className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-700"
              style={{
                opacity: isPlaying ? 0.95 : 0.5,
                background:
                  'radial-gradient(circle at 50% 50%, rgba(246, 211, 136, 0.24) 0%, rgba(158, 51, 76, 0.06) 58%, transparent 78%)',
              }}
            />

            {/* Top Ornamental Flourish */}
            <div className="relative flex items-center justify-center gap-2 w-full pt-0.5" aria-hidden="true">
              <span className="h-[1px] w-7 bg-gradient-to-r from-transparent to-[#c99b56]" />
              <span className="w-1.5 h-1.5 rotate-45 border border-[#b8863b] bg-[#7a2439]" />
              <span className="h-[1px] w-7 bg-gradient-to-l from-transparent to-[#c99b56]" />
            </div>

            {/* Central Engraved Medallion with 'K' Monogram */}
            <div className="relative w-28 h-28 rounded-full p-[3px] bg-gradient-to-br from-[#fae49c] via-[#c99b56] to-[#8c6229] shadow-[0_12px_24px_rgba(74,21,35,0.24)] flex items-center justify-center">
              <div
                className="w-full h-full rounded-full bg-gradient-to-br from-[#75263b] via-[#4e1625] to-[#2c0b14] flex items-center justify-center relative overflow-hidden"
                style={{
                  animation: isPlaying && !reducedMotion ? 'spin 14s linear infinite' : 'none',
                }}
              >
                {/* Delicate Outer Compass & Grooves */}
                <div
                  className="absolute inset-1.5 rounded-full border border-dashed border-[#f6d388]/40"
                />
                <div
                  className="absolute inset-3.5 rounded-full border border-[#f6d388]/25"
                  style={{
                    backgroundImage:
                      'repeating-radial-gradient(circle at center, rgba(250, 228, 156, 0.07) 0px, rgba(250, 228, 156, 0.07) 1px, transparent 1px, transparent 5px)',
                  }}
                />
                <span
                  className="relative text-[40px] italic font-medium text-[#fae49c] leading-none pr-0.5 drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  K
                </span>
              </div>
            </div>

            {/* Engraved Bottom Plate Inscription */}
            <div className="relative flex flex-col items-center pb-0.5">
              <span className="text-[10px] tracking-[0.26em] uppercase text-[#5e192b] font-semibold">
                FOR KHUSHI JI
              </span>
            </div>
          </div>

          <div className="relative flex-1 w-full text-center sm:text-left space-y-4">
            <p
              className="text-lg sm:text-xl italic text-[#3d1c25] leading-relaxed min-h-[3.5rem] flex items-center justify-center sm:justify-start"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              “{activeVerse.text}”
            </p>

            <div className="space-y-1.5">
              <input
                type="range"
                min={0}
                max={duration > 0 ? duration : 100}
                step={0.1}
                disabled={duration <= 0}
                value={duration > 0 ? Math.min(currentTime, duration) : 0}
                onChange={handleSeek}
                aria-label="Seek birthday song"
                className="w-full accent-[#6e2437] cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 h-1.5 rounded-full bg-[#6e2437]/15"
              />
              <div className="flex items-center justify-between text-[11px] tracking-wider text-[#6e474f] font-medium">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {audioError && (
              <div className="space-y-1.5 pt-0.5">
                <p role="alert" className="text-xs text-[#7a2439] font-medium">
                  {audioError}
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/*"
                  onChange={handleLocalFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current && fileInputRef.current.click()}
                  className="text-[11px] uppercase tracking-wider text-[#5e192b] hover:text-[#2e151c] underline underline-offset-4 font-semibold"
                >
                  Select Local Song File (.wav / .mp3)
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 pt-1">
              <button
                type="button"
                onClick={togglePlay}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#6e2437] to-[#4a1523] hover:from-[#7d2a3f] hover:to-[#561929] border border-[#c99b56]/40 text-[#fff8f0] px-5 py-2.5 text-xs font-medium tracking-wide shadow-[0_8px_18px_rgba(74,21,35,0.22)] transition-all active:scale-95"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#f6d388]" />
                    Pause Song
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#f6d388]" />
                    Play Song
                  </>
                )}
              </button>

              {(currentTime > 0 || isPlaying) && (
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#fffdf9]/85 hover:bg-[#fffdf9] border border-[#c99b56]/45 text-[#4a2c34] px-4 py-2.5 text-xs font-medium transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Restart
                </button>
              )}

              {currentTime > 0 && !isPlaying && (
                <button
                  type="button"
                  onClick={stopSerenade}
                  className="text-[11px] uppercase tracking-wider text-[#6e474f] hover:text-[#2e151c] underline underline-offset-4 px-2 font-medium"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * ============================================================================
 * 6. MAIN BIRTHDAY KEEPSAKE APPLICATION (`App`)
 * ============================================================================
 */
export default function App() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [celebrationCount, setCelebrationCount] = useState({
    wish: false,
    slice: false,
    letter: false,
  });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e) => setReducedMotion(e.matches);
    if (mq.addEventListener) {
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    }
    mq.addListener(handler);
    return () => mq.removeListener(handler);
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const handleCelebrate = useCallback(
    (kind) => {
      setCelebrationCount((prev) => {
        if (prev[kind]) return prev;
        return { ...prev, [kind]: true };
      });
      if (kind === 'wish') {
        showToast('Your wish has been sent out into the warmth of the room.');
      } else if (kind === 'slice') {
        showToast('Enjoy your slice of birthday cake, Khushi Ji.');
      } else if (kind === 'letter') {
        showToast('A personal note kept just for you.');
      }
    },
    [showToast]
  );

  const enableSoundFromSerenade = useCallback(() => {
    soundEngine.setEnabled(true);
  }, []);

  const completedRituals = Object.values(celebrationCount).filter(Boolean).length;

  return (
    <div
      className="min-h-screen w-full text-[#2e151c] relative overflow-x-clip pb-20 sm:pb-24"
      style={{
        fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
        background:
          'radial-gradient(circle at 50% 6%, #fffcfa 0%, #fceeee 48%, #eed8d4 100%)',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Allura&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,300..700;1,9..40,300..700&display=swap');

        @keyframes candleFlicker {
          0% {
            transform: scale(0.96, 1.04) rotate(-1.5deg);
          }
          50% {
            transform: scale(1.03, 0.97) rotate(1.8deg);
          }
          100% {
            transform: scale(0.98, 1.06) rotate(-1deg);
          }
        }

        @keyframes bouquetBreeze {
          0%, 100% {
            transform: rotate(-0.8deg) translateY(0px);
          }
          50% {
            transform: rotate(1.1deg) translateY(-2px);
          }
        }

        @keyframes bouquetRustle {
          0% { transform: rotate(0deg) scale(1); }
          25% { transform: rotate(-2.4deg) scale(1.015); }
          55% { transform: rotate(2.1deg) scale(1.01); }
          80% { transform: rotate(-0.9deg) scale(1.004); }
          100% { transform: rotate(0deg) scale(1); }
        }

        @keyframes sunbeamShift {
          0% {
            transform: translate(0px, 0px) scale(1);
            opacity: 0.58;
          }
          100% {
            transform: translate(16px, 10px) scale(1.08);
            opacity: 0.78;
          }
        }

        @keyframes petalDrift {
          0% {
            opacity: 0.92;
            transform: translate3d(0, 0, 0) rotate(var(--rot, 0deg));
          }
          100% {
            opacity: 0;
            transform: translate3d(var(--drift-x, 24px), 115px, 0) rotate(calc(var(--rot, 0deg) + 140deg));
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.97); }
          to { opacity: 1; transform: scale(1); }
        }

        .animate-fadeIn {
          animation: fadeIn 0.28s ease-out forwards;
        }
      `}</style>

      {/* Subtle Ambient Candlelight & Rosewater Glows */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 18% 22%, rgba(255, 226, 224, 0.65) 0%, transparent 45%), radial-gradient(circle at 82% 18%, rgba(246, 211, 136, 0.24) 0%, transparent 42%), radial-gradient(circle at 50% 88%, rgba(158, 51, 76, 0.08) 0%, transparent 55%)',
        }}
      />

      {/* Toast Feedback Banner */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 rounded-full bg-[#4a1523]/95 text-[#fff8f0] border border-[#c99b56]/45 px-5 py-2.5 text-xs sm:text-sm shadow-xl backdrop-blur-md animate-fadeIn whitespace-nowrap max-w-[92vw] truncate"
        >
          {toast}
        </div>
      )}

      {/* Editorial Header */}
      <header className="relative z-10 max-w-4xl mx-auto pt-10 sm:pt-14 pb-6 sm:pb-10 px-5 sm:px-6 text-center">
        <h1
          className="text-4xl sm:text-6xl md:text-[68px] font-normal tracking-tight text-[#2e151c] leading-[1.06]"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          Happy Birthday,{' '}
          <span className="italic text-[#7a2439] font-normal">Khushi Ji</span>
        </h1>

        {/* Ornamental Champagne-Gold & Rosewood Ribbon Divider */}
        <div className="mt-5 sm:mt-6 flex items-center justify-center gap-3.5 max-w-xs mx-auto" aria-hidden="true">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#c99b56]/75 to-[#c99b56]" />
          <span className="w-2 h-2 rotate-45 border border-[#b8863b] bg-[#7a2439]/80" />
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#c99b56]/75 to-[#c99b56]" />
        </div>
      </header>

      {/* Main Tabletop Content */}
      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 pt-2 sm:pt-4">
        <div className="flex flex-col gap-12 sm:gap-16 items-center">
          <div className="w-full max-w-xl mx-auto">
            <BirthdayCake
              reducedMotion={reducedMotion}
              onCelebrate={handleCelebrate}
            />
          </div>

          <div className="w-full max-w-xl mx-auto">
            <FlowerBouquet reducedMotion={reducedMotion} />
          </div>

          <div className="w-full max-w-xl mx-auto">
            <HandwrittenLetter
              reducedMotion={reducedMotion}
              onCelebrate={handleCelebrate}
            />
          </div>
        </div>

        {/* Section 04: Wishes for Your 20th Year */}
        <WishesFor20thYear onCelebrate={handleCelebrate} />

        {/* Section 05: Gentle Serenade — A Song for Khushi Ji */}
        <GentleSerenade
          reducedMotion={reducedMotion}
          onSoundEnable={enableSoundFromSerenade}
        />

        {completedRituals === 3 && (
          <div className="mt-12 text-center animate-fadeIn">
            <p
              className="text-lg sm:text-xl italic text-[#5e192b]"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              “May your twentieth year unfold with gentle mornings, blooming dreams, and endless warmth.”
            </p>
          </div>
        )}
      </main>
    </div>
  );
}