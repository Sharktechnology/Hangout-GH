import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  RotateCcw, 
  Maximize2, 
  Minimize2, 
  Volume2, 
  VolumeX, 
  Download, 
  X, 
  Sparkles, 
  Check, 
  Tv, 
  Flame 
} from 'lucide-react';

interface CinematicLogoIntroProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CinematicLogoIntro: React.FC<CinematicLogoIntroProps> = ({
  isOpen,
  onClose
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0); // 0 to 100
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlobUrl, setRecordedBlobUrl] = useState<string | null>(null);
  const [activeStage, setActiveStage] = useState<string>('Ready');

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  // Duration: exactly 6.5 seconds (6500ms)
  const DURATION_MS = 6500;

  // Initialize Web Audio Synth for cinematic sound design
  const playCinematicSound = (time: number) => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const now = ctx.currentTime;

      // 1. Deep Sub-Bass Drone / Whoosh at 0.5s
      if (time === 0) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(45, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 2.5);
        osc.frequency.exponentialRampToValueAtTime(30, now + 5.5);

        gain.gain.setValueAtTime(0.01, now);
        gain.gain.linearRampToValueAtTime(0.25, now + 1.5);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 6.0);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 6.2);

        // Filtered noise swoosh
        const bufferSize = ctx.sampleRate * 2.5;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }
        const whiteNoise = ctx.createBufferSource();
        whiteNoise.buffer = noiseBuffer;

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(200, now);
        filter.frequency.exponentialRampToValueAtTime(1200, now + 1.8);
        filter.frequency.exponentialRampToValueAtTime(100, now + 2.8);

        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.01, now);
        noiseGain.gain.linearRampToValueAtTime(0.12, now + 1.5);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 2.8);

        whiteNoise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(ctx.destination);
        whiteNoise.start(now);
        whiteNoise.stop(now + 2.8);
      }

      // 2. High-Tech Glint / Shimmer Chime at 3.2s (Light Sweep)
      setTimeout(() => {
        if (!soundEnabled || !audioCtxRef.current) return;
        const chimeNow = audioCtxRef.current.currentTime;
        [523.25, 659.25, 783.99, 1046.50, 1318.51].forEach((freq, idx) => {
          const chimeOsc = ctx.createOscillator();
          const chimeGain = ctx.createGain();
          chimeOsc.type = 'triangle';
          chimeOsc.frequency.setValueAtTime(freq, chimeNow + idx * 0.08);

          chimeGain.gain.setValueAtTime(0.001, chimeNow + idx * 0.08);
          chimeGain.gain.linearRampToValueAtTime(0.08, chimeNow + idx * 0.08 + 0.04);
          chimeGain.gain.exponentialRampToValueAtTime(0.0001, chimeNow + idx * 0.08 + 1.2);

          chimeOsc.connect(chimeGain);
          chimeGain.connect(ctx.destination);
          chimeOsc.start(chimeNow + idx * 0.08);
          chimeOsc.stop(chimeNow + idx * 0.08 + 1.3);
        });
      }, 3200);

      // 3. Resonant Impact Thud at 3.0s
      setTimeout(() => {
        if (!soundEnabled || !audioCtxRef.current) return;
        const thudNow = audioCtxRef.current.currentTime;
        const thudOsc = ctx.createOscillator();
        const thudGain = ctx.createGain();
        thudOsc.type = 'sine';
        thudOsc.frequency.setValueAtTime(160, thudNow);
        thudOsc.frequency.exponentialRampToValueAtTime(35, thudNow + 0.6);

        thudGain.gain.setValueAtTime(0.35, thudNow);
        thudGain.gain.exponentialRampToValueAtTime(0.001, thudNow + 0.8);

        thudOsc.connect(thudGain);
        thudGain.connect(ctx.destination);
        thudOsc.start(thudNow);
        thudOsc.stop(thudNow + 0.85);
      }, 3000);

    } catch (e) {
      console.warn('Web Audio note failed', e);
    }
  };

  // Start Animation Loop
  const startAnimation = (record = false) => {
    setIsPlaying(true);
    setProgress(0);
    setRecordedBlobUrl(null);
    playCinematicSound(0);

    const canvas = canvasRef.current;
    if (!canvas) return;

    // Start video recording if requested
    if (record) {
      try {
        const stream = canvas.captureStream(60);
        recordedChunksRef.current = [];
        const recorder = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp9' });
        recorder.ondataavailable = (e) => {
          if (e.data.size > 0) recordedChunksRef.current.push(e.data);
        };
        recorder.onstop = () => {
          const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
          const url = URL.createObjectURL(blob);
          setRecordedBlobUrl(url);
          setIsRecording(false);
        };
        recorder.start();
        mediaRecorderRef.current = recorder;
        setIsRecording(true);
      } catch (err) {
        console.warn('MediaRecorder error', err);
      }
    }

    const startTime = performance.now();

    const renderFrame = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / DURATION_MS);
      setProgress(Math.round(t * 100));

      const ctx = canvas.getContext('2d');
      if (ctx) {
        drawFrame(ctx, canvas.width, canvas.height, t, elapsed);
      }

      if (t < 1) {
        animFrameRef.current = requestAnimationFrame(renderFrame);
      } else {
        setIsPlaying(false);
        setActiveStage('Complete');
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
          mediaRecorderRef.current.stop();
        }
      }
    };

    animFrameRef.current = requestAnimationFrame(renderFrame);
  };

  // Master Render Function: Crisp 16:9 4K Canvas Drawing
  const drawFrame = (
    ctx: CanvasRenderingContext2D, 
    width: number, 
    height: number, 
    t: number, 
    elapsedMs: number
  ) => {
    // Stage labeling for UI feedback
    if (elapsedMs < 1400) setActiveStage('Phase 1: Cinematic Emergence & Light Rays');
    else if (elapsedMs < 3100) setActiveStage('Phase 2: Energetic Assembly & 3D Depth');
    else if (elapsedMs < 4800) setActiveStage('Phase 3: Prismatic Light Sweep & TV Glow');
    else if (elapsedMs < 6000) setActiveStage('Phase 4: Majestic Center Hold');
    else setActiveStage('Phase 5: Smooth Cinematic Fade');

    // 1. CLEAR & CINEMATIC BACKGROUND
    ctx.clearRect(0, 0, width, height);

    // Deep rich background gradient
    const bgGrad = ctx.createRadialGradient(
      width / 2, height / 2, 80,
      width / 2, height / 2, width * 0.7
    );
    bgGrad.addColorStop(0, '#151720');
    bgGrad.addColorStop(0.5, '#0B0C10');
    bgGrad.addColorStop(1, '#030406');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle volumetric particles floating in 3D
    const particleCount = 45;
    ctx.save();
    for (let i = 0; i < particleCount; i++) {
      const seed = i * 137.5;
      const speed = 0.0003 + (i % 5) * 0.0001;
      const px = (Math.sin(seed + elapsedMs * speed) * 0.5 + 0.5) * width;
      const py = (Math.cos(seed * 1.5 + elapsedMs * speed * 0.7) * 0.5 + 0.5) * height;
      const pSize = 1.2 + (i % 3) * 1.2;
      const pAlpha = 0.15 + (Math.sin(elapsedMs * 0.002 + i) * 0.5 + 0.5) * 0.25;

      ctx.fillStyle = i % 2 === 0 ? `rgba(255, 179, 0, ${pAlpha})` : `rgba(255, 90, 31, ${pAlpha * 0.8})`;
      ctx.beginPath();
      ctx.arc(px, py, pSize, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 2. TIMING CALCULATIONS & EASING
    // Easing helper
    const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
    const easeInOutQuad = (x: number) => x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;

    // Phase 1 (0 to 1800ms): Logo zoom-in from 0.4 to 1.0 with 3D tilt
    const enterT = Math.min(1, elapsedMs / 1800);
    const enterEase = easeOutCubic(enterT);

    // Scale dynamics: start at 0.55, smooth punch to 1.05, settle at 1.0, slow majestic drift to 1.025
    let masterScale = 0.55 + enterEase * 0.45;
    if (elapsedMs >= 1800 && elapsedMs < 3200) {
      const settleT = (elapsedMs - 1800) / 1400;
      masterScale = 1.0 + Math.sin(settleT * Math.PI) * 0.035;
    } else if (elapsedMs >= 3200) {
      masterScale = 1.0 + ((elapsedMs - 3200) / 3300) * 0.025;
    }

    // Master Alpha: fade in from 0 to 1 in first 1.2s, fade out from 6.0s to 6.5s
    let masterAlpha = Math.min(1, elapsedMs / 1000);
    if (elapsedMs > 5900) {
      masterAlpha = Math.max(0, 1 - (elapsedMs - 5900) / 600);
    }

    // 3. BACKGROUND AMBIENT GLOW PODS BEHIND LOGO
    const cx = width / 2;
    const cy = height / 2 - 20;

    ctx.save();
    ctx.globalAlpha = masterAlpha;

    // Golden-Orange cinematic aura
    const auraGrad = ctx.createRadialGradient(cx, cy, 30, cx, cy, 380 * masterScale);
    auraGrad.addColorStop(0, 'rgba(255, 90, 31, 0.28)');
    auraGrad.addColorStop(0.4, 'rgba(255, 179, 0, 0.14)');
    auraGrad.addColorStop(0.8, 'rgba(22, 163, 74, 0.06)');
    auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = auraGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, 380 * masterScale, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 4. DRAW FULL LOGO (PRESERVING EXACT ORIGINAL DESIGN)
    ctx.save();
    ctx.globalAlpha = masterAlpha;
    ctx.translate(cx, cy);

    // Subtle 3D rotation / depth during entry
    const rotX = (1 - enterEase) * 0.22;
    const rotZ = Math.sin((1 - enterEase) * Math.PI) * 0.08;
    ctx.rotate(rotZ);
    ctx.scale(masterScale, masterScale * (1 - rotX * 0.4));

    // Logo Disc Base Radius (Target: 180px radius in 1080p, scale appropriately)
    const discRadius = Math.min(width, height) * 0.25;

    // A. 3D Drop Shadow underneath disc
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
    ctx.shadowBlur = 45;
    ctx.shadowOffsetY = 22;

    // Disc Gradient matching the exact original
    const discGrad = ctx.createRadialGradient(
      -discRadius * 0.3, -discRadius * 0.35, 10,
      0, 0, discRadius
    );
    discGrad.addColorStop(0, '#FFFFFF');
    discGrad.addColorStop(0.7, '#F1F3F5');
    discGrad.addColorStop(1, '#DEE2E6');

    ctx.beginPath();
    ctx.arc(0, 0, discRadius, 0, Math.PI * 2);
    ctx.fillStyle = discGrad;
    ctx.fill();
    ctx.restore();

    // Disc rim highlight
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#E9ECEF';
    ctx.stroke();

    // B. Subtle original bubble shapes on the circular disc
    ctx.save();
    const bubbleAlpha = 0.45;
    ctx.fillStyle = `rgba(209, 213, 219, ${bubbleAlpha})`;

    // Top-right bubble
    ctx.beginPath();
    ctx.arc(discRadius * 0.55, -discRadius * 0.45, discRadius * 0.28, 0, Math.PI * 2);
    ctx.fill();

    // Bottom-left bubble
    ctx.beginPath();
    ctx.arc(-discRadius * 0.52, discRadius * 0.48, discRadius * 0.24, 0, Math.PI * 2);
    ctx.fill();

    // Small bubbles
    ctx.beginPath();
    ctx.arc(discRadius * 0.25, discRadius * 0.7, discRadius * 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-discRadius * 0.35, -discRadius * 0.55, discRadius * 0.14, 0, Math.PI * 2);
    ctx.fill();

    // Organic wavy contours matching the original image
    ctx.strokeStyle = 'rgba(229, 231, 235, 0.75)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(discRadius * 0.45, discRadius * 0.3, discRadius * 0.4, 0.4 * Math.PI, 1.2 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-discRadius * 0.45, discRadius * 0.1, discRadius * 0.35, 1.4 * Math.PI, 0.1 * Math.PI);
    ctx.stroke();
    ctx.restore();

    // C. LETTERING & RETRO TV LOGO MARK
    // The exact visual arrangement:
    // "HANG" (Red)  |  TV with "GH" & Antennas (Black chassis, Gold screen, Red dots)  |  "UT" (Green)
    const logoScale = discRadius / 100;
    ctx.save();
    ctx.scale(logoScale, logoScale);

    // RED LETTERING: "HANG"
    // Animate with energetic snap at 1.4s - 2.2s
    const hangOffset = Math.max(0, (1 - Math.min(1, (elapsedMs - 400) / 1000))) * -40;
    ctx.save();
    ctx.translate(hangOffset, 0);

    ctx.fillStyle = '#DC2626'; // Authentic bright red
    ctx.shadowColor = 'rgba(220, 38, 38, 0.35)';
    ctx.shadowBlur = 8;

    // 'H'
    ctx.beginPath();
    ctx.rect(-88, -21, 8, 35);
    ctx.rect(-71, -21, 8, 35);
    ctx.rect(-88, -6, 25, 8);
    ctx.fill();

    // 'A'
    ctx.beginPath();
    ctx.moveTo(-60, 14);
    ctx.lineTo(-53, -21);
    ctx.lineTo(-43, -21);
    ctx.lineTo(-36, 14);
    ctx.lineTo(-44, 14);
    ctx.lineTo(-45.5, 5);
    ctx.lineTo(-50.5, 5);
    ctx.lineTo(-52, 14);
    ctx.closePath();
    ctx.fill();
    // 'A' cutout
    ctx.fillStyle = '#F3F4F6';
    ctx.beginPath();
    ctx.moveTo(-49.5, -2);
    ctx.lineTo(-46.5, -2);
    ctx.lineTo(-48, -13);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#DC2626';

    // 'N'
    ctx.beginPath();
    ctx.moveTo(-33, -21);
    ctx.lineTo(-25, -21);
    ctx.lineTo(-17, 1);
    ctx.lineTo(-17, -21);
    ctx.lineTo(-10, -21);
    ctx.lineTo(-10, 14);
    ctx.lineTo(-18, 14);
    ctx.lineTo(-26, -8);
    ctx.lineTo(-26, 14);
    ctx.lineTo(-33, 14);
    ctx.closePath();
    ctx.fill();

    // 'G'
    ctx.beginPath();
    ctx.arc(3 - 1, -3.5, 20, 0.2 * Math.PI, 1.8 * Math.PI, false);
    ctx.lineTo(8 - 1, -3.5);
    ctx.lineTo(8 - 1, 6);
    ctx.lineTo(3 - 1, 6);
    ctx.arc(3 - 1, -3.5, 12, 1.8 * Math.PI, 0.2 * Math.PI, true);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // RETRO TELEVISION ICON (replaces 'O' and houses 'GH')
    // Energetic pop & antenna wiggle
    const tvPopT = Math.min(1, Math.max(0, (elapsedMs - 800) / 1000));
    const tvScale = 0.8 + easeOutCubic(tvPopT) * 0.2;
    const tvWiggle = Math.sin(elapsedMs * 0.008) * 1.5;

    ctx.save();
    ctx.translate(16, -4);
    ctx.scale(tvScale, tvScale);

    // Antennas
    ctx.strokeStyle = '#1F2937';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';

    // Left antenna
    ctx.beginPath();
    ctx.moveTo(-3, -20);
    ctx.lineTo(-9 + tvWiggle * 0.5, -36);
    ctx.stroke();
    ctx.fillStyle = '#1F2937';
    ctx.beginPath();
    ctx.arc(-9 + tvWiggle * 0.5, -36, 2, 0, Math.PI * 2);
    ctx.fill();

    // Right antenna
    ctx.beginPath();
    ctx.moveTo(1, -20);
    ctx.lineTo(7 - tvWiggle * 0.5, -33);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(7 - tvWiggle * 0.5, -33, 2, 0, Math.PI * 2);
    ctx.fill();

    // TV Feet
    ctx.beginPath();
    ctx.moveTo(-13, 20);
    ctx.lineTo(-16, 27);
    ctx.moveTo(11, 20);
    ctx.lineTo(14, 27);
    ctx.stroke();

    // TV Outer Chassis (Black with sleek white highlight border)
    ctx.fillStyle = '#111827';
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(-21, -20, 42, 40, 9);
    ctx.fill();
    ctx.stroke();

    // TV Screen (Vibrant Gold / Amber CRT Screen with inner glow)
    const crtFlicker = 1 + (Math.sin(elapsedMs * 0.03) * 0.04);
    const screenGrad = ctx.createRadialGradient(-4, 0, 2, -4, 0, 16);
    screenGrad.addColorStop(0, '#FFE066');
    screenGrad.addColorStop(0.65, '#FFB300');
    screenGrad.addColorStop(1, '#F59E0B');

    ctx.save();
    ctx.fillStyle = screenGrad;
    ctx.shadowColor = 'rgba(255, 179, 0, 0.7)';
    ctx.shadowBlur = 12 * crtFlicker;
    ctx.beginPath();
    ctx.ellipse(-4, 0, 14, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 'GH' inside TV screen
    ctx.fillStyle = '#E11D48';
    ctx.font = '900 13px "Impact", "Arial Black", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('GH', -4, 1);

    // 3 Red Speaker / Control Dots on right side of front chassis
    ctx.fillStyle = '#EF4444';
    [-7, 0, 7].forEach(yDot => {
      ctx.beginPath();
      ctx.arc(14, yDot, 1.8, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore(); // End TV

    // GREEN LETTERING: "UT"
    // Animate with snappy right-hand slide at 1.0s - 2.2s
    const utOffset = Math.max(0, (1 - Math.min(1, (elapsedMs - 600) / 1000))) * 40;
    ctx.save();
    ctx.translate(utOffset, 0);

    ctx.fillStyle = '#16A34A'; // Authentic bright green
    ctx.shadowColor = 'rgba(22, 163, 74, 0.35)';
    ctx.shadowBlur = 8;

    // 'U'
    ctx.beginPath();
    ctx.moveTo(43, -21);
    ctx.lineTo(51, -21);
    ctx.lineTo(51, 1);
    ctx.quadraticCurveTo(51, 7, 57.5, 7);
    ctx.quadraticCurveTo(64, 7, 64, 1);
    ctx.lineTo(64, -21);
    ctx.lineTo(72, -21);
    ctx.lineTo(72, 1);
    ctx.quadraticCurveTo(72, 14, 57.5, 14);
    ctx.quadraticCurveTo(43, 14, 43, 1);
    ctx.closePath();
    ctx.fill();

    // 'T'
    ctx.beginPath();
    ctx.rect(73, -21, 23, 8);
    ctx.rect(80.5, -21, 8, 35);
    ctx.fill();

    ctx.restore(); // End UT
    ctx.restore(); // End logoScale

    // 5. DRAMATIC PRISMATIC LIGHT SWEEP (Phase 3: 2.8s to 4.4s)
    if (elapsedMs >= 2700 && elapsedMs <= 4500) {
      const sweepT = (elapsedMs - 2700) / 1800; // 0 to 1
      const sweepX = -discRadius * 1.6 + sweepT * (discRadius * 3.2);

      ctx.save();
      // Clip light sweep within disc for razor-sharp perfection
      ctx.beginPath();
      ctx.arc(0, 0, discRadius, 0, Math.PI * 2);
      ctx.clip();

      // Slanted high-energy laser glint beam
      const beamGrad = ctx.createLinearGradient(sweepX - 60, -discRadius, sweepX + 60, discRadius);
      beamGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      beamGrad.addColorStop(0.35, 'rgba(255, 230, 150, 0.25)');
      beamGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.95)');
      beamGrad.addColorStop(0.65, 'rgba(255, 120, 50, 0.3)');
      beamGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

      ctx.fillStyle = beamGrad;
      ctx.transform(1, 0, -0.4, 1, 0, 0);
      ctx.fillRect(sweepX - 50, -discRadius * 1.5, 100, discRadius * 3);
      ctx.restore();

      // Glowing starburst lens flare tracking along the sweep
      ctx.save();
      const flareSize = 35 + Math.sin(sweepT * Math.PI) * 45;
      const flareGrad = ctx.createRadialGradient(sweepX, 0, 2, sweepX, 0, flareSize);
      flareGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      flareGrad.addColorStop(0.3, 'rgba(255, 215, 0, 0.7)');
      flareGrad.addColorStop(0.7, 'rgba(255, 90, 31, 0.2)');
      flareGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = flareGrad;
      ctx.beginPath();
      ctx.arc(sweepX, 0, flareSize, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.restore(); // End logo transform

    // 6. CINEMATIC TYPOGRAPHY REVEAL (Phase 4: 4.2s to 6.2s)
    if (elapsedMs >= 3800) {
      const textT = Math.min(1, (elapsedMs - 3800) / 1000);
      const textAlpha = textT * masterAlpha;

      ctx.save();
      ctx.globalAlpha = textAlpha;

      // Primary Tagline with wide cinematic letterspacing
      ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#FFFFFF';
      ctx.textAlign = 'center';
      ctx.letterSpacing = '12px';
      ctx.shadowColor = 'rgba(255, 90, 31, 0.6)';
      ctx.shadowBlur = 15;
      ctx.fillText("AFRICA'S STORIES. YOUR WORLD.", cx, cy + discRadius + 75);

      // Editorial Sub-badge
      ctx.font = '600 12px "Outfit", sans-serif';
      ctx.fillStyle = '#FF5A1F';
      ctx.letterSpacing = '6px';
      ctx.shadowBlur = 0;
      ctx.fillText("ORIGINAL MULTIMEDIA BROADCAST", cx, cy + discRadius + 110);

      ctx.restore();
    }
  };

  // Resize canvas to true 16:9 ratio (1920x1080 internal resolution)
  useEffect(() => {
    if (isOpen) {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = 1920;
        canvas.height = 1080;
        // Draw static initial preview frame
        const ctx = canvas.getContext('2d');
        if (ctx) {
          drawFrame(ctx, 1920, 1080, 0, 3400); // Show dramatic settled logo
        }
      }
      startAnimation(false);
    }

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isOpen]);

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-2 sm:p-6 overflow-hidden animate-fadeIn">
      {/* 16:9 Cinematic Container */}
      <div 
        ref={containerRef}
        className="relative w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col justify-between"
      >
        {/* Top Floating Control Bar */}
        <div className="absolute top-0 left-0 right-0 z-30 p-4 sm:p-6 flex items-center justify-between bg-gradient-to-b from-black/80 via-black/30 to-transparent">
          <div className="flex items-center gap-2.5">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-600/20 border border-orange-500/30 text-orange-400 text-xs font-black tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>4K CINEMATIC LOGO INTRO</span>
            </span>
            <span className="text-xs text-neutral-400 font-mono hidden sm:inline">
              16:9 Widescreen · 6.5s Broadcast Duration
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              title={soundEnabled ? 'Mute Audio' : 'Enable Audio'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-orange-400" /> : <VolumeX className="w-4 h-4 text-neutral-400" />}
            </button>

            <button
              onClick={toggleFullscreen}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen 16:9'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors ml-2"
              title="Close Intro"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 16:9 4K Canvas Surface */}
        <div className="w-full h-full flex items-center justify-center bg-black">
          <canvas
            ref={canvasRef}
            className="w-full h-full object-contain cursor-pointer"
            onClick={() => !isPlaying && startAnimation(false)}
          />
        </div>

        {/* Bottom Floating Control Bar */}
        <div className="absolute bottom-0 left-0 right-0 z-30 p-4 sm:p-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col gap-3">
          {/* Timeline Scrubber Bar */}
          <div className="w-full bg-white/20 h-1.5 rounded-full overflow-hidden relative">
            <div 
              className="h-full bg-gradient-to-r from-red-500 via-amber-400 to-emerald-500 transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex items-center justify-between text-xs text-neutral-300">
            {/* Status & Stage */}
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#FF5A1F] animate-pulse"></span>
              <span className="font-mono text-neutral-300 font-semibold">{activeStage}</span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => startAnimation(false)}
                disabled={isPlaying}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FF5A1F] hover:bg-orange-600 font-bold text-xs text-white shadow-lg transition-transform hover:scale-105 disabled:opacity-50"
              >
                {isPlaying ? <RotateCcw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                <span>{isPlaying ? 'Playing Intro...' : 'Play Cinematic Intro'}</span>
              </button>

              <button
                onClick={() => startAnimation(true)}
                disabled={isPlaying || isRecording}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition-colors disabled:opacity-50"
                title="Record and download animation as WebM video file"
              >
                <Download className="w-3.5 h-3.5 text-orange-400" />
                <span>{isRecording ? 'Recording (6.5s)...' : 'Export Video (.webm)'}</span>
              </button>

              {recordedBlobUrl && (
                <a
                  href={recordedBlobUrl}
                  download="hangout-gh-cinematic-intro.webm"
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition-colors animate-pulse"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Download File</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
