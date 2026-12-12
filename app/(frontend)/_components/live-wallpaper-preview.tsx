"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const WIDTH = 720;
const HEIGHT = 1280;
const LOOP_SECONDS = 8;

function drawWallpaper(context: CanvasRenderingContext2D, phase: number) {
  const { width: w, height: h } = context.canvas;
  const t = phase * Math.PI * 2;

  context.clearRect(0, 0, w, h);
  const background = context.createLinearGradient(0, 0, w * 0.35, h);
  background.addColorStop(0, "#03040b");
  background.addColorStop(0.48, "#10102a");
  background.addColorStop(1, "#02070d");
  context.fillStyle = background;
  context.fillRect(0, 0, w, h);

  const glow = context.createRadialGradient(w * 0.52, h * 0.43, 8, w * 0.52, h * 0.43, w * 0.72);
  glow.addColorStop(0, "rgba(89, 66, 198, 0.27)");
  glow.addColorStop(0.48, "rgba(26, 105, 151, 0.10)");
  glow.addColorStop(1, "rgba(2, 4, 12, 0)");
  context.fillStyle = glow;
  context.fillRect(0, 0, w, h);

  // Fine stars remain deterministic so the first and last video frames match.
  for (let i = 0; i < 105; i += 1) {
    const x = ((i * 197 + 37) % 997) / 997 * w;
    const y = ((i * 311 + 83) % 991) / 991 * h;
    const twinkle = 0.22 + 0.58 * (0.5 + 0.5 * Math.sin(t + i * 1.7));
    const radius = i % 9 === 0 ? 2.2 : 1.15;
    context.beginPath();
    context.fillStyle = `rgba(210, 225, 255, ${twinkle})`;
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  }

  // A luminous ringed world, floating above a dark horizon.
  const cx = w * 0.52 + Math.sin(t) * 13;
  const cy = h * 0.405 + Math.cos(t) * 8;
  const planetRadius = w * 0.205;
  context.save();
  context.translate(cx, cy);
  context.rotate(-0.16 + Math.sin(t) * 0.025);
  context.beginPath();
  context.ellipse(0, 15, planetRadius * 1.72, planetRadius * 0.43, 0, 0, Math.PI * 2);
  context.strokeStyle = "rgba(111, 192, 255, 0.34)";
  context.lineWidth = 13;
  context.shadowColor = "#8d6aff";
  context.shadowBlur = 28;
  context.stroke();
  context.shadowBlur = 0;

  const planet = context.createRadialGradient(-planetRadius * 0.4, -planetRadius * 0.48, 4, 0, 0, planetRadius * 1.2);
  planet.addColorStop(0, "#e2c9ff");
  planet.addColorStop(0.2, "#9276df");
  planet.addColorStop(0.62, "#3b367d");
  planet.addColorStop(1, "#11162e");
  context.beginPath();
  context.arc(0, 0, planetRadius, 0, Math.PI * 2);
  context.fillStyle = planet;
  context.shadowColor = "rgba(119, 95, 255, 0.72)";
  context.shadowBlur = 55;
  context.fill();
  context.shadowBlur = 0;
  context.save();
  context.beginPath();
  context.arc(0, 0, planetRadius, 0, Math.PI * 2);
  context.clip();
  const atmosphere = context.createLinearGradient(-planetRadius, -planetRadius, planetRadius, planetRadius);
  atmosphere.addColorStop(0, "rgba(255,255,255,.2)");
  atmosphere.addColorStop(0.5, "rgba(120,195,255,.02)");
  atmosphere.addColorStop(1, "rgba(4,7,25,.6)");
  context.fillStyle = atmosphere;
  context.fillRect(-planetRadius, -planetRadius, planetRadius * 2, planetRadius * 2);
  context.restore();
  context.beginPath();
  context.ellipse(0, 15, planetRadius * 1.72, planetRadius * 0.43, 0, Math.PI * 1.05, Math.PI * 1.95);
  context.strokeStyle = "rgba(218, 192, 255, 0.88)";
  context.lineWidth = 5;
  context.shadowColor = "#a88aff";
  context.shadowBlur = 20;
  context.stroke();
  context.restore();

  // Flowing aurora ribbons use periodic curves for a seamless loop.
  for (let band = 0; band < 4; band += 1) {
    const y = h * (0.22 + band * 0.105);
    context.beginPath();
    context.moveTo(-w * 0.1, y + Math.sin(t + band) * 42);
    context.bezierCurveTo(
      w * 0.22, y - 135 + Math.sin(t + band * 0.8) * 72,
      w * 0.7, y + 150 + Math.cos(t + band) * 68,
      w * 1.12, y - 55 + Math.sin(t + band * 1.4) * 38,
    );
    const ribbon = context.createLinearGradient(0, y - 130, w, y + 150);
    ribbon.addColorStop(0, "rgba(42, 224, 226, 0)");
    ribbon.addColorStop(0.28, band % 2 ? "rgba(107, 116, 255, .34)" : "rgba(37, 223, 209, .36)");
    ribbon.addColorStop(0.66, band % 2 ? "rgba(173, 110, 255, .52)" : "rgba(96, 164, 255, .44)");
    ribbon.addColorStop(1, "rgba(52, 200, 225, 0)");
    context.strokeStyle = ribbon;
    context.lineWidth = 26 - band * 3;
    context.lineCap = "round";
    context.shadowColor = band % 2 ? "#9272ff" : "#27d9e1";
    context.shadowBlur = 35;
    context.stroke();
  }
  context.shadowBlur = 0;

  // Reflect the moving light into a quiet, almost-black water surface.
  const horizon = h * 0.72;
  const water = context.createLinearGradient(0, horizon, 0, h);
  water.addColorStop(0, "rgba(22, 31, 68, .68)");
  water.addColorStop(1, "rgba(2, 6, 14, 1)");
  context.fillStyle = water;
  context.fillRect(0, horizon, w, h - horizon);
  for (let line = 0; line < 42; line += 1) {
    const y = horizon + line * 9 + Math.sin(t + line * 0.34) * 3;
    const center = w * 0.52 + Math.sin(t + line * 0.12) * (18 + line * 2);
    const span = 20 + line * 7;
    const alpha = Math.max(0, 0.22 - line * 0.004);
    context.beginPath();
    context.moveTo(center - span, y);
    context.quadraticCurveTo(center, y + Math.sin(t + line) * 4, center + span, y);
    context.strokeStyle = line % 3 === 0
      ? `rgba(151, 125, 255, ${alpha})`
      : `rgba(74, 203, 226, ${alpha})`;
    context.lineWidth = line % 4 === 0 ? 2 : 1;
    context.stroke();
  }

  const reflection = context.createRadialGradient(w * 0.52, horizon + 10, 2, w * 0.52, horizon + 25, w * 0.55);
  reflection.addColorStop(0, "rgba(98, 116, 255, .18)");
  reflection.addColorStop(1, "rgba(20, 35, 70, 0)");
  context.fillStyle = reflection;
  context.fillRect(0, horizon, w, h - horizon);
}

export function LiveWallpaperPreview() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const [recording, setRecording] = useState(false);
  const [message, setMessage] = useState("");
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [downloadName, setDownloadName] = useState("violet-tide-live-wallpaper.webm");

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    let frame = 0;
    const started = performance.now();
    const animate = (now: number) => {
      const seconds = ((now - started) / 1000) % LOOP_SECONDS;
      drawWallpaper(context, seconds / LOOP_SECONDS);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  const downloadVideo = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof MediaRecorder === "undefined" || !("captureStream" in canvas)) {
      setMessage("Video export is not supported in this browser. Try the latest Chrome on Android or desktop.");
      return;
    }

    const mimeType = [
      "video/mp4;codecs=avc1.42E01E",
      "video/mp4",
      "video/webm;codecs=vp9",
      "video/webm;codecs=vp8",
      "video/webm",
    ].find((type) => MediaRecorder.isTypeSupported(type));

    if (!mimeType) {
      setMessage("This browser cannot export a compatible video. Please try Chrome or another modern browser.");
      return;
    }

    try {
      const stream = canvas.captureStream(24);
      const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 4_000_000 });
      const chunks: BlobPart[] = [];
      recorderRef.current = recorder;
      setRecording(true);
      setMessage("Creating your 8-second looping wallpaper…");

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.push(event.data);
      };
      recorder.onerror = () => {
        stream.getTracks().forEach((track) => track.stop());
        setRecording(false);
        setMessage("The video could not be created. Please try again.");
      };
      recorder.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        const isMp4 = recorder.mimeType.includes("mp4");
        const extension = isMp4 ? "mp4" : "webm";
        const blob = new Blob(chunks, { type: recorder.mimeType || mimeType });
        const objectUrl = URL.createObjectURL(blob);
        setDownloadUrl((previous) => {
          if (previous) URL.revokeObjectURL(previous);
          return objectUrl;
        });
        setDownloadName(`violet-tide-live-wallpaper.${extension}`);
        setRecording(false);
        setMessage(`Your ${extension.toUpperCase()} wallpaper is ready. Tap Save video, then choose it in a video-wallpaper app on Android.`);
      };

      recorder.start(250);
      timeoutRef.current = window.setTimeout(() => {
        if (recorder.state !== "inactive") recorder.stop();
      }, LOOP_SECONDS * 1000);
    } catch {
      setRecording(false);
      setMessage("Could not start video recording in this browser. Please try Chrome.");
    }
  }, []);

  useEffect(() => () => {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    if (recorderRef.current && recorderRef.current.state !== "inactive") recorderRef.current.stop();
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
  }, [downloadUrl]);

  return (
    <div className="liveWallpaperPlayer">
      <div className="livePhoneFrame liveCanvasFrame">
        <canvas ref={canvasRef} width={WIDTH} height={HEIGHT} aria-label="Animated Violet Tide cosmic live wallpaper preview" />
        <div className="livePhoneOverlay"><span>10:08</span><small>THE VIOLET TIDE</small></div>
      </div>
      {downloadUrl ? (
        <a className="liveDownloadButton" href={downloadUrl} download={downloadName}>
          <span aria-hidden="true">↓</span> Save video to device
        </a>
      ) : (
        <button type="button" className="liveDownloadButton" onClick={downloadVideo} disabled={recording}>
          <span aria-hidden="true">{recording ? "◌" : "↓"}</span>
          {recording ? "Creating wallpaper…" : "Create live wallpaper download"}
        </button>
      )}
      <p className="liveDownloadMeta">8-second seamless loop · 720 × 1280 · MP4/WebM where supported. On Android, set the saved video with a video-live-wallpaper app.</p>
      {message ? <p className="liveDownloadStatus" role="status">{message}</p> : null}
    </div>
  );
}
