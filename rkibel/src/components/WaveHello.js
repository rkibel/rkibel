"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const WASM_URL = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm";
const MODEL_URL = "https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task";
const SAMPLE_WINDOW_MS = 1300;
const INFERENCE_INTERVAL_MS = 90;
const FRONT_CAMERA_LABEL = /\b(front|user|selfie|facetime|webcam|integrated|built[ -]?in|internal)\b/i;
const REAR_CAMERA_LABEL = /\b(back|rear|environment|world|ultra[ -]?wide|telephoto)\b/i;

function stopMediaStream(stream) {
  stream?.getTracks().forEach((track) => track.stop());
}

function isMobileLikeDevice() {
  if (typeof navigator.userAgentData?.mobile === "boolean") {
    return navigator.userAgentData.mobile;
  }

  const mobileUserAgent = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  const desktopModeIPad = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  return mobileUserAgent || desktopModeIPad;
}

function videoConstraints(cameraConstraint) {
  return {
    audio: false,
    video: {
      ...cameraConstraint,
      width: { ideal: 640 },
      height: { ideal: 480 },
      frameRate: { ideal: 24, max: 30 },
    },
  };
}

async function listVideoDevices() {
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    return devices.filter((device) => device.kind === "videoinput");
  } catch {
    return [];
  }
}

async function selectVerifiedFrontCamera(stream) {
  const track = stream.getVideoTracks()[0];
  if (!track) return null;

  const settings = track.getSettings();
  const facingMode = settings.facingMode;
  const currentLabel = track.label || "";
  const devices = await listVideoDevices();
  const labeledFrontCamera = devices.find((device) => FRONT_CAMERA_LABEL.test(device.label));

  if (facingMode === "user") return stream;

  if (!facingMode && FRONT_CAMERA_LABEL.test(currentLabel)) return stream;

  if (labeledFrontCamera && labeledFrontCamera.deviceId !== settings.deviceId) {
    stopMediaStream(stream);
    try {
      return await navigator.mediaDevices.getUserMedia(videoConstraints({
        deviceId: { exact: labeledFrontCamera.deviceId },
      }));
    } catch {
      return null;
    }
  }

  const explicitlyNotFrontFacing = ["environment", "left", "right"].includes(facingMode)
    || REAR_CAMERA_LABEL.test(currentLabel);
  if (explicitlyNotFrontFacing) return null;

  const hasOnlyRearLabeledCameras = devices.length > 0
    && devices.every((device) => REAR_CAMERA_LABEL.test(device.label));
  if (hasOnlyRearLabeledCameras) return null;

  // Desktop webcams frequently omit facingMode. Treat an otherwise ambiguous
  // desktop camera as user-facing, but stay conservative on phones and tablets.
  return isMobileLikeDevice() ? null : stream;
}

async function getFrontCameraStream() {
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia(videoConstraints({
      facingMode: { exact: "user" },
    }));
  } catch (error) {
    const canTryDesktopFallback = error?.name === "OverconstrainedError"
      || error?.name === "NotFoundError"
      || error?.name === "DevicesNotFoundError";
    if (!canTryDesktopFallback) throw error;

    stream = await navigator.mediaDevices.getUserMedia(videoConstraints({
      facingMode: { ideal: "user" },
    }));
  }

  const verifiedStream = await selectVerifiedFrontCamera(stream);
  if (!verifiedStream) stopMediaStream(stream);
  return verifiedStream;
}

function isMediaPipeInfo(args) {
  return args.map((arg) => String(arg)).join(" ").startsWith("INFO:");
}

async function loadVisionRuntime() {
  const { FilesetResolver, GestureRecognizer } = await import("@mediapipe/tasks-vision");
  const vision = await FilesetResolver.forVisionTasks(WASM_URL);
  return { GestureRecognizer, vision };
}

async function createGestureRecognizer(GestureRecognizer, vision, options) {
  const previousModule = globalThis.Module;
  const originalConsoleError = console.error;

  // MediaPipe sends successful WASM initialization notices through stderr.
  // Give its runtime a filtered logger before it binds `printErr`, while still
  // forwarding genuine errors to the console and Next's development overlay.
  globalThis.Module = {
    ...(previousModule ?? {}),
    printErr: (...args) => {
      if (isMediaPipeInfo(args)) return;
      originalConsoleError.apply(console, args);
    },
  };

  try {
    return await GestureRecognizer.createFromOptions(vision, options);
  } finally {
    if (previousModule === undefined) delete globalThis.Module;
    else globalThis.Module = previousModule;
  }
}

function isWave(samples) {
  if (samples.length < 6) return false;

  const xs = samples.map((sample) => sample.x);
  const range = Math.max(...xs) - Math.min(...xs);
  let travel = 0;
  let directionChanges = 0;
  let previousDirection = 0;

  for (let index = 1; index < samples.length; index += 1) {
    const delta = samples[index].x - samples[index - 1].x;
    travel += Math.abs(delta);
    if (Math.abs(delta) < 0.018) continue;

    const direction = Math.sign(delta);
    if (previousDirection && direction !== previousDirection) directionChanges += 1;
    previousDirection = direction;
  }

  const duration = samples.at(-1).time - samples[0].time;
  return duration > 450 && range > 0.12 && travel > 0.3 && directionChanges >= 2;
}

export default function WaveHello() {
  const [status, setStatus] = useState("starting");
  const [cameraAvailable, setCameraAvailable] = useState(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const recognizerRef = useRef(null);
  const animationRef = useRef(null);
  const detectRef = useRef(null);
  const lastInferenceRef = useRef(0);
  const lastVideoTimeRef = useRef(-1);
  const samplesRef = useRef([]);
  const sessionRef = useRef(0);
  const cameraPreferenceRef = useRef(true);

  const stop = useCallback((nextStatus = "idle") => {
    sessionRef.current += 1;
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
    animationRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    try {
      recognizerRef.current?.close();
    } catch {
      // The stream still needs to be released if MediaPipe has already torn down.
    }
    recognizerRef.current = null;
    samplesRef.current = [];
    if (videoRef.current) videoRef.current.srcObject = null;
    setStatus(nextStatus);
  }, []);

  useEffect(() => () => stop("idle"), [stop]);

  const scheduleDetection = useCallback(() => {
    animationRef.current = requestAnimationFrame(() => detectRef.current?.());
  }, []);

  const detect = useCallback(() => {
    const video = videoRef.current;
    const recognizer = recognizerRef.current;
    if (!video || !recognizer || video.readyState < 2) {
      scheduleDetection();
      return;
    }

    const now = performance.now();
    if (
      now - lastInferenceRef.current >= INFERENCE_INTERVAL_MS &&
      video.currentTime !== lastVideoTimeRef.current
    ) {
      lastInferenceRef.current = now;
      lastVideoTimeRef.current = video.currentTime;

      let result;
      try {
        result = recognizer.recognizeForVideo(video, now);
      } catch {
        stop("error");
        return;
      }
      const gesture = result.gestures?.[0]?.[0];
      const landmarks = result.landmarks?.[0];

      if (gesture?.categoryName === "Open_Palm" && gesture.score > 0.55 && landmarks) {
        const palmPoints = [0, 5, 9, 13, 17].map((index) => landmarks[index]);
        const palmX = palmPoints.reduce((sum, point) => sum + point.x, 0) / palmPoints.length;
        const recentSamples = samplesRef.current
          .filter((sample) => now - sample.time <= SAMPLE_WINDOW_MS)
          .concat({ x: palmX, time: now });
        samplesRef.current = recentSamples;

        if (isWave(recentSamples)) {
          const bounds = video.getBoundingClientRect();
          const origin = {
            x: bounds.left + bounds.width / 2,
            y: bounds.top + bounds.height / 2,
          };
          stop("idle");
          window.dispatchEvent(new CustomEvent("open-contact", { detail: origin }));
          return;
        }
      } else if (samplesRef.current.length && now - samplesRef.current.at(-1).time > 300) {
        samplesRef.current = [];
      }
    }

    scheduleDetection();
  }, [scheduleDetection, stop]);

  useEffect(() => {
    detectRef.current = detect;
    return () => {
      detectRef.current = null;
    };
  }, [detect]);

  const start = useCallback(async () => {
    const session = sessionRef.current + 1;
    sessionRef.current = session;

    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraAvailable(false);
      setStatus("unavailable");
      return;
    }

    setStatus("starting");

    try {
      const stream = await getFrontCameraStream();
      if (!stream) {
        if (session !== sessionRef.current) return;
        stop("unavailable");
        setCameraAvailable(false);
        return;
      }
      if (session !== sessionRef.current) {
        stopMediaStream(stream);
        return;
      }
      streamRef.current = stream;
      setCameraAvailable(true);

      await new Promise((resolve) => requestAnimationFrame(resolve));
      if (!videoRef.current) throw new Error("Camera preview did not mount.");
      videoRef.current.srcObject = stream;
      await videoRef.current.play();

      const { GestureRecognizer, vision } = await loadVisionRuntime();
      const options = {
        baseOptions: { modelAssetPath: MODEL_URL, delegate: "GPU" },
        runningMode: "VIDEO",
        numHands: 1,
        minHandDetectionConfidence: 0.55,
        minHandPresenceConfidence: 0.55,
        minTrackingConfidence: 0.5,
      };

      let recognizer;
      try {
        recognizer = await createGestureRecognizer(GestureRecognizer, vision, options);
      } catch {
        recognizer = await createGestureRecognizer(GestureRecognizer, vision, {
          ...options,
          baseOptions: { modelAssetPath: MODEL_URL, delegate: "CPU" },
        });
      }

      if (session !== sessionRef.current) {
        recognizer.close();
        stopMediaStream(stream);
        return;
      }
      recognizerRef.current = recognizer;

      setStatus("active");
      lastInferenceRef.current = 0;
      lastVideoTimeRef.current = -1;
      scheduleDetection();
    } catch (error) {
      if (session !== sessionRef.current) return;
      const noCamera = error?.name === "NotFoundError" || error?.name === "DevicesNotFoundError";
      if (noCamera) {
        stop("unavailable");
        setCameraAvailable(false);
        return;
      }
      stop("error");
      const devices = await listVideoDevices();
      if (sessionRef.current === session + 1) {
        setCameraAvailable(devices.length > 0);
      }
    }
  }, [scheduleDetection, stop]);

  useEffect(() => {
    const onModalState = (event) => {
      if (event.detail?.open) stop("idle");
      else if (cameraPreferenceRef.current) start();
    };
    window.addEventListener("contact-modal-state", onModalState);
    return () => window.removeEventListener("contact-modal-state", onModalState);
  }, [start, stop]);

  useEffect(() => {
    const timer = window.setTimeout(start, 350);
    return () => window.clearTimeout(timer);
  }, [start]);

  const isRunning = status === "starting" || status === "active";

  const toggleCamera = () => {
    if (isRunning) {
      cameraPreferenceRef.current = false;
      stop("idle");
      return;
    }

    cameraPreferenceRef.current = true;
    start();
  };

  return (
    <>
      <div className="mt-8 flex min-h-[5.5rem] flex-col items-start gap-3">
        {cameraAvailable && (
          <>
            <button
              type="button"
              role="switch"
              aria-checked={isRunning}
              aria-label={`Turn camera ${isRunning ? "off" : "on"}`}
              onClick={toggleCamera}
              className="inline-flex items-center gap-3.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-3 text-slate-300 transition hover:border-cyan-300/45 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <span className="relative block h-5 w-7 rounded-[0.3rem] border-[1.5px] border-current" aria-hidden="true">
                <span className="absolute -top-[0.3rem] left-1 h-[0.3rem] w-2.5 rounded-t-sm border-x-[1.5px] border-t-[1.5px] border-current" />
                <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-current" />
                <span className="absolute right-1 top-1 h-1 w-1 rounded-full bg-current" />
              </span>
              <span className={`relative h-7 w-12 shrink-0 rounded-full transition-colors duration-200 ${isRunning ? "bg-cyan-300" : "bg-slate-600"}`} aria-hidden="true">
                <span className={`absolute left-1 top-1 h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${isRunning ? "translate-x-5" : "translate-x-0"}`} />
              </span>
            </button>
            <p className={`m-0 text-sm font-medium ${status === "active" ? "text-cyan-200" : "text-slate-300"}`} role="status">
              {status === "active" && <span aria-hidden="true">👋 </span>}
              {status === "active"
                ? "Wave to say hello!"
                : status === "starting"
                  ? "Turning camera on…"
                  : "Enable camera for more features!"}
            </p>
          </>
        )}
      </div>

      {isRunning && (
        <video
          ref={videoRef}
          muted
          playsInline
          autoPlay
          aria-hidden="true"
          className="pointer-events-none fixed -left-10 -top-10 h-px w-px opacity-0"
        />
      )}
    </>
  );
}
