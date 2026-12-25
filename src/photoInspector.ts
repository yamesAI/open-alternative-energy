// SPDX-License-Identifier: MIT
// Privacy-first On-Device Photo Inspector:
//   1) Instant 0-MB Canvas quality & color-balance pre-check (sharpness, brightness, wire/leaf cues)
//   2) Optional in-browser Hugging Face Transformers.js (WebGPU / WASM) zero-shot screening
//      using Xenova/clip-vit-base-patch32 loaded lazily on user opt-in — photos NEVER leave the device.

export type InspectMode = 'wiring' | 'plant';

export interface LocalPhotoChecks {
  width: number;
  height: number;
  brightness: number;       // 0..255
  brightnessStatus: 'good' | 'dark' | 'bright';
  sharpnessScore: number;   // Laplacian variance proxy
  sharpnessStatus: 'sharp' | 'soft';
  cueSummary: string;
  dataUrl: string;          // Resized <= 640px preview/inference data URL
}

export interface ZeroShotScore {
  label: string;
  score: number;
}

const MODE_LABELS: Record<InspectMode, string[]> = {
  wiring: [
    'neat insulated electronics wiring with clean connectors',
    'messy tangled loose or exposed bare electrical wires',
    'battery pack, power switch, and inline fuse holder',
    'microcontroller circuit board, sensors, and small screen',
    'unclear dark or non-electronics photo',
  ],
  plant: [
    'healthy vibrant green garden plant leaves',
    'yellowing or nutrient-deficient plant leaves',
    'wilted dry stressed plants or cracked dry bare soil',
    'spotted or pest-damaged plant leaves',
    'rich dark organic compost or woodchip mulched soil',
  ],
};

// Analyze sharpness, exposure, and color cues instantaneously in-browser (0 MB download)
export async function analyzePhotoLocally(
  imgEl: HTMLImageElement,
  mode: InspectMode
): Promise<LocalPhotoChecks> {
  const maxDim = 640;
  const scale = Math.min(1, maxDim / Math.max(imgEl.naturalWidth || 1, imgEl.naturalHeight || 1));
  const w = Math.max(32, Math.round((imgEl.naturalWidth || 320) * scale));
  const h = Math.max(32, Math.round((imgEl.naturalHeight || 240) * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Canvas 2D context unavailable.');
  ctx.drawImage(imgEl, 0, 0, w, h);

  const { data } = ctx.getImageData(0, 0, w, h);
  const totalPx = w * h;
  const luma = new Float32Array(totalPx);

  let sumLuma = 0;
  let redPx = 0;
  let darkPx = 0;
  let greenPx = 0;
  let yellowBrownPx = 0;

  for (let i = 0, p = 0; i < data.length; i += 4, p++) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const y = 0.299 * r + 0.587 * g + 0.114 * b;
    luma[p] = y;
    sumLuma += y;

    if (r > 140 && r > g * 1.45 && r > b * 1.45) redPx++;
    if (r < 45 && g < 45 && b < 45) darkPx++;
    if (g > 85 && g > r * 1.18 && g > b * 1.18) greenPx++;
    if (r > 120 && g > 100 && b < 85 && r >= g * 0.9) yellowBrownPx++;
  }

  const brightness = sumLuma / totalPx;
  const brightnessStatus: LocalPhotoChecks['brightnessStatus'] =
    brightness < 55 ? 'dark' : brightness > 225 ? 'bright' : 'good';

  // Fast 3x3 Laplacian variance on interior sample stride for blur detection
  let lapSum = 0;
  let lapSq = 0;
  let lapCount = 0;
  for (let y = 2; y < h - 2; y += 2) {
    const row = y * w;
    for (let x = 2; x < w - 2; x += 2) {
      const c = row + x;
      const lap = -4 * luma[c] + luma[c - 1] + luma[c + 1] + luma[c - w] + luma[c + w];
      lapSum += lap;
      lapSq += lap * lap;
      lapCount++;
    }
  }
  const meanLap = lapSum / Math.max(1, lapCount);
  const sharpnessScore = Math.max(0, lapSq / Math.max(1, lapCount) - meanLap * meanLap);
  const sharpnessStatus: LocalPhotoChecks['sharpnessStatus'] =
    sharpnessScore >= 90 ? 'sharp' : 'soft';

  const redPct = (redPx / totalPx) * 100;
  const darkPct = (darkPx / totalPx) * 100;
  const greenPct = (greenPx / totalPx) * 100;
  const yellowPct = (yellowBrownPx / totalPx) * 100;

  let cueSummary = '';
  if (mode === 'wiring') {
    cueSummary =
      redPct >= 0.4 && darkPct >= 2.0
        ? `RED (+) and dark/BLACK (−) wire tones are clearly visible (${redPct.toFixed(1)}% red, ${darkPct.toFixed(1)}% dark).`
        : redPct < 0.4
          ? `Little RED (+) wire color detected (${redPct.toFixed(1)}%) — make sure your RED positive battery lead & fuse are visible in frame.`
          : `Good overall contrast; double-check every terminal marking (+ / −) is readable before powering on.`;
  } else {
    cueSummary =
      greenPct >= 8
        ? `Healthy green foliage detected (${greenPct.toFixed(1)}% green, ${yellowPct.toFixed(1)}% yellow/brown tones).`
        : yellowPct >= 10
          ? `High yellow/brown tone ratio (${yellowPct.toFixed(1)}%) — check soil moisture probe and mulch depth!`
          : `Low foliage coverage detected — take a closer daylight shot of leaves or root-zone soil.`;
  }

  return {
    width: imgEl.naturalWidth || w,
    height: imgEl.naturalHeight || h,
    brightness,
    brightnessStatus,
    sharpnessScore,
    sharpnessStatus,
    cueSummary,
    dataUrl: canvas.toDataURL('image/jpeg', 0.88),
  };
}

// Lazy singleton for @huggingface/transformers zero-shot CLIP vision model
type ClipClassifier = (image: string, labels: string[]) => Promise<ZeroShotScore[]>;
let cachedClassifier: ClipClassifier | null = null;
let activeBackend = 'WASM';

export interface AiProgressEvent {
  status: string;
  file?: string;
  progress?: number;
}

export function hasWebGpuSupport(): boolean {
  return typeof navigator !== 'undefined' && 'gpu' in navigator;
}

export function getActiveAiBackend(): string {
  return activeBackend;
}

export async function runLocalHuggingFaceVision(
  imageDataUrl: string,
  mode: InspectMode,
  onProgress?: (ev: AiProgressEvent) => void
): Promise<ZeroShotScore[]> {
  if (!cachedClassifier) {
    onProgress?.({ status: 'Loading Hugging Face Transformers.js runtime…' });
    const cdnUrl = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3/dist/transformers.min.js';
    const tf = (await import(/* @vite-ignore */ cdnUrl)) as {
      env: { allowLocalModels: boolean };
      pipeline: (
        task: string,
        model: string,
        opts: Record<string, unknown>
      ) => Promise<ClipClassifier>;
    };
    tf.env.allowLocalModels = false;

    const tryDevice = hasWebGpuSupport() ? 'webgpu' : 'wasm';
    try {
      activeBackend = tryDevice.toUpperCase();
      cachedClassifier = await tf.pipeline(
        'zero-shot-image-classification',
        'Xenova/clip-vit-base-patch32',
        {
          device: tryDevice,
          dtype: 'q8',
          progress_callback: (p: AiProgressEvent) => onProgress?.(p),
        }
      );
    } catch {
      // Graceful fallback to WASM if WebGPU adapter is unavailable or blocked
      activeBackend = 'WASM';
      onProgress?.({ status: 'Switching to universal WebAssembly (WASM) backend…' });
      cachedClassifier = await tf.pipeline(
        'zero-shot-image-classification',
        'Xenova/clip-vit-base-patch32',
        {
          device: 'wasm',
          dtype: 'q8',
          progress_callback: (p: AiProgressEvent) => onProgress?.(p),
        }
      );
    }
  }

  onProgress?.({ status: `Running private on-device CLIP screening (${activeBackend})…` });
  const results = await cachedClassifier(imageDataUrl, MODE_LABELS[mode]);
  return [...results].sort((a, b) => b.score - a.score);
}
